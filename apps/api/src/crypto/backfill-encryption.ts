import type { PrismaClient } from '../../generated/prisma/client.js';
import type { EncryptionService } from './encryption.service.js';

export interface KeyRotationOptions {
  batchSize?: number;
  dryRun?: boolean;
}

export interface KeyRotationTableStats {
  scanned: number;
  rotated: number;
  skippedCurrentVersion: number;
}

export interface KeyRotationSummary {
  schools: KeyRotationTableStats;
  users: KeyRotationTableStats;
  schoolMemberships: KeyRotationTableStats;
  students: KeyRotationTableStats;
  studentEnrollments: KeyRotationTableStats;
}

function emptyStats(): KeyRotationTableStats {
  return {
    scanned: 0,
    rotated: 0,
    skippedCurrentVersion: 0,
  };
}

/**
 * Resumable, idempotent encryption key rotation utility for the Phase B schema.
 * Re-encrypts any ciphertext from older key versions to the active ENCRYPTION_KEY_VERSION.
 */
export async function rotateEncryptionKeys(
  prisma: PrismaClient,
  encryption: EncryptionService,
  options: KeyRotationOptions = {},
): Promise<KeyRotationSummary> {
  const batchSize = Math.max(1, Math.min(options.batchSize ?? 100, 500));
  const dryRun = options.dryRun ?? false;

  const summary: KeyRotationSummary = {
    schools: emptyStats(),
    users: emptyStats(),
    schoolMemberships: emptyStats(),
    students: emptyStats(),
    studentEnrollments: emptyStats(),
  };

  // 1. Rotate app.schools
  let schoolCursor: string | undefined;
  while (true) {
    const rows = await prisma.school.findMany({
      take: batchSize,
      ...(schoolCursor ? { skip: 1, cursor: { id: schoolCursor } } : {}),
      orderBy: { id: 'asc' },
      select: {
        id: true,
        nameEncrypted: true,
        codeEncrypted: true,
        cityEncrypted: true,
        emailEncrypted: true,
        phoneEncrypted: true,
        addressEncrypted: true,
      },
    });
    if (rows.length === 0) break;
    schoolCursor = rows[rows.length - 1].id;

    for (const row of rows) {
      summary.schools.scanned += 1;
      const needs =
        encryption.needsReencryption(row.nameEncrypted) ||
        encryption.needsReencryption(row.codeEncrypted) ||
        encryption.needsReencryption(row.cityEncrypted) ||
        (row.emailEncrypted !== null && encryption.needsReencryption(row.emailEncrypted)) ||
        (row.phoneEncrypted !== null && encryption.needsReencryption(row.phoneEncrypted)) ||
        (row.addressEncrypted !== null && encryption.needsReencryption(row.addressEncrypted));

      if (!needs) {
        summary.schools.skippedCurrentVersion += 1;
        continue;
      }

      if (!dryRun) {
        const aad = { tenantId: row.id, entity: 'school', recordId: row.id };
        await prisma.school.update({
          where: { id: row.id },
          data: {
            nameEncrypted: encryption.rotateCiphertext(row.nameEncrypted, { ...aad, field: 'name' }),
            codeEncrypted: encryption.rotateCiphertext(row.codeEncrypted, { ...aad, field: 'code' }),
            cityEncrypted: encryption.rotateCiphertext(row.cityEncrypted, { ...aad, field: 'city' }),
            ...(row.emailEncrypted !== null
              ? { emailEncrypted: encryption.rotateCiphertext(row.emailEncrypted, { ...aad, field: 'email' }) }
              : {}),
            ...(row.phoneEncrypted !== null
              ? { phoneEncrypted: encryption.rotateCiphertext(row.phoneEncrypted, { ...aad, field: 'phone' }) }
              : {}),
            ...(row.addressEncrypted !== null
              ? { addressEncrypted: encryption.rotateCiphertext(row.addressEncrypted, { ...aad, field: 'address' }) }
              : {}),
          },
        });
      }
      summary.schools.rotated += 1;
    }
  }

  // 2. Rotate app.users
  let userCursor: string | undefined;
  while (true) {
    const rows = await prisma.user.findMany({
      take: batchSize,
      ...(userCursor ? { skip: 1, cursor: { id: userCursor } } : {}),
      orderBy: { id: 'asc' },
      select: {
        id: true,
        emailEncrypted: true,
        fullNameEncrypted: true,
        phoneEncrypted: true,
      },
    });
    if (rows.length === 0) break;
    userCursor = rows[rows.length - 1].id;

    for (const row of rows) {
      summary.users.scanned += 1;
      const needs =
        encryption.needsReencryption(row.emailEncrypted) ||
        encryption.needsReencryption(row.fullNameEncrypted) ||
        (row.phoneEncrypted !== null && encryption.needsReencryption(row.phoneEncrypted));

      if (!needs) {
        summary.users.skippedCurrentVersion += 1;
        continue;
      }

      if (!dryRun) {
        const aad = { tenantId: 'platform', entity: 'user', recordId: row.id };
        await prisma.user.update({
          where: { id: row.id },
          data: {
            emailEncrypted: encryption.rotateCiphertext(row.emailEncrypted, { ...aad, field: 'email' }),
            fullNameEncrypted: encryption.rotateCiphertext(row.fullNameEncrypted, { ...aad, field: 'fullName' }),
            ...(row.phoneEncrypted !== null
              ? { phoneEncrypted: encryption.rotateCiphertext(row.phoneEncrypted, { ...aad, field: 'phone' }) }
              : {}),
          },
        });
      }
      summary.users.rotated += 1;
    }
  }

  // 3. Rotate app.students
  let studentCursor: string | undefined;
  while (true) {
    const rows = await prisma.student.findMany({
      take: batchSize,
      ...(studentCursor ? { skip: 1, cursor: { id: studentCursor } } : {}),
      orderBy: { id: 'asc' },
      select: {
        id: true,
        schoolId: true,
        admissionNoEncrypted: true,
        firstNameEncrypted: true,
        lastNameEncrypted: true,
        dateOfBirthEncrypted: true,
      },
    });
    if (rows.length === 0) break;
    studentCursor = rows[rows.length - 1].id;

    for (const row of rows) {
      summary.students.scanned += 1;
      const needs =
        encryption.needsReencryption(row.admissionNoEncrypted) ||
        encryption.needsReencryption(row.firstNameEncrypted) ||
        encryption.needsReencryption(row.lastNameEncrypted) ||
        (row.dateOfBirthEncrypted !== null && encryption.needsReencryption(row.dateOfBirthEncrypted));

      if (!needs) {
        summary.students.skippedCurrentVersion += 1;
        continue;
      }

      if (!dryRun) {
        const aad = { tenantId: row.schoolId, entity: 'student', recordId: row.id };
        await prisma.student.update({
          where: { id: row.id },
          data: {
            admissionNoEncrypted: encryption.rotateCiphertext(row.admissionNoEncrypted, { ...aad, field: 'admissionNo' }),
            firstNameEncrypted: encryption.rotateCiphertext(row.firstNameEncrypted, { ...aad, field: 'firstName' }),
            lastNameEncrypted: encryption.rotateCiphertext(row.lastNameEncrypted, { ...aad, field: 'lastName' }),
            ...(row.dateOfBirthEncrypted !== null
              ? { dateOfBirthEncrypted: encryption.rotateCiphertext(row.dateOfBirthEncrypted, { ...aad, field: 'dateOfBirth' }) }
              : {}),
          },
        });
      }
      summary.students.rotated += 1;
    }
  }

  // 4. Rotate app.student_enrollments
  let enrollCursor: string | undefined;
  while (true) {
    const rows = await prisma.studentEnrollment.findMany({
      take: batchSize,
      ...(enrollCursor ? { skip: 1, cursor: { id: enrollCursor } } : {}),
      orderBy: { id: 'asc' },
      select: {
        id: true,
        schoolId: true,
        rollNumberEncrypted: true,
      },
    });
    if (rows.length === 0) break;
    enrollCursor = rows[rows.length - 1].id;

    for (const row of rows) {
      summary.studentEnrollments.scanned += 1;
      if (row.rollNumberEncrypted === null || !encryption.needsReencryption(row.rollNumberEncrypted)) {
        summary.studentEnrollments.skippedCurrentVersion += 1;
        continue;
      }

      if (!dryRun) {
        await prisma.studentEnrollment.update({
          where: { id: row.id },
          data: {
            rollNumberEncrypted: encryption.rotateCiphertext(row.rollNumberEncrypted, {
              tenantId: row.schoolId,
              entity: 'student_enrollment',
              recordId: row.id,
              field: 'rollNumber',
            }),
          },
        });
      }
      summary.studentEnrollments.rotated += 1;
    }
  }

  // 5. Rotate app.school_memberships (teacher employee IDs)
  let membershipCursor: string | undefined;
  while (true) {
    const rows = await prisma.schoolMembership.findMany({
      take: batchSize,
      ...(membershipCursor ? { skip: 1, cursor: { id: membershipCursor } } : {}),
      orderBy: { id: 'asc' },
      select: {
        id: true,
        schoolId: true,
        employeeIdEncrypted: true,
      },
    });
    if (rows.length === 0) break;
    membershipCursor = rows[rows.length - 1].id;

    for (const row of rows) {
      summary.schoolMemberships.scanned += 1;
      if (
        row.employeeIdEncrypted === null ||
        !encryption.needsReencryption(row.employeeIdEncrypted)
      ) {
        summary.schoolMemberships.skippedCurrentVersion += 1;
        continue;
      }

      if (!dryRun) {
        await prisma.schoolMembership.update({
          where: { id: row.id },
          data: {
            employeeIdEncrypted: encryption.rotateCiphertext(
              row.employeeIdEncrypted,
              {
                tenantId: row.schoolId,
                entity: 'school_membership',
                recordId: row.id,
                field: 'employeeId',
              },
            ),
          },
        });
      }
      summary.schoolMemberships.rotated += 1;
    }
  }

  return summary;
}
