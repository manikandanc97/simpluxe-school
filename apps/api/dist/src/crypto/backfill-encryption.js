function emptyStats() {
    return {
        scanned: 0,
        rotated: 0,
        skippedCurrentVersion: 0,
    };
}
export async function rotateEncryptionKeys(prisma, encryption, options = {}) {
    const batchSize = Math.max(1, Math.min(options.batchSize ?? 100, 500));
    const dryRun = options.dryRun ?? false;
    const summary = {
        schools: emptyStats(),
        users: emptyStats(),
        schoolMemberships: emptyStats(),
        students: emptyStats(),
        studentEnrollments: emptyStats(),
    };
    let schoolCursor;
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
        if (rows.length === 0)
            break;
        schoolCursor = rows[rows.length - 1].id;
        for (const row of rows) {
            summary.schools.scanned += 1;
            const needs = encryption.needsReencryption(row.nameEncrypted) ||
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
    let userCursor;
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
        if (rows.length === 0)
            break;
        userCursor = rows[rows.length - 1].id;
        for (const row of rows) {
            summary.users.scanned += 1;
            const needs = encryption.needsReencryption(row.emailEncrypted) ||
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
    let studentCursor;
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
        if (rows.length === 0)
            break;
        studentCursor = rows[rows.length - 1].id;
        for (const row of rows) {
            summary.students.scanned += 1;
            const needs = encryption.needsReencryption(row.admissionNoEncrypted) ||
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
    let enrollCursor;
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
        if (rows.length === 0)
            break;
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
    let membershipCursor;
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
        if (rows.length === 0)
            break;
        membershipCursor = rows[rows.length - 1].id;
        for (const row of rows) {
            summary.schoolMemberships.scanned += 1;
            if (row.employeeIdEncrypted === null ||
                !encryption.needsReencryption(row.employeeIdEncrypted)) {
                summary.schoolMemberships.skippedCurrentVersion += 1;
                continue;
            }
            if (!dryRun) {
                await prisma.schoolMembership.update({
                    where: { id: row.id },
                    data: {
                        employeeIdEncrypted: encryption.rotateCiphertext(row.employeeIdEncrypted, {
                            tenantId: row.schoolId,
                            entity: 'school_membership',
                            recordId: row.id,
                            field: 'employeeId',
                        }),
                    },
                });
            }
            summary.schoolMemberships.rotated += 1;
        }
    }
    return summary;
}
//# sourceMappingURL=backfill-encryption.js.map