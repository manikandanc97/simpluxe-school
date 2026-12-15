"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DatePicker, formatIsoDateOnly } from "@/components/shared/date-picker";
import { fetchClasses } from "../lib/classes-api";
import type {
  AcademicYearOption,
  CreateStudentInput,
  StudentClassOption,
  StudentItem,
  StudentStatus,
  UpdateStudentInput,
} from "../lib/students-api";

interface StudentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  student: StudentItem | null;
  academicYears: AcademicYearOption[];
  defaultAcademicYearId: string | null;
  initialClasses: StudentClassOption[];
  onSubmit: (
    values: CreateStudentInput | UpdateStudentInput,
    studentId?: string,
  ) => Promise<void>;
}

const STUDENT_STATUS_OPTIONS: Array<{ value: StudentStatus; label: string }> = [
  { value: "ACTIVE", label: "Active" },
  { value: "INACTIVE", label: "Inactive" },
  { value: "TRANSFERRED", label: "Transferred" },
  { value: "ALUMNI", label: "Alumni" },
];

function StudentDialogForm({
  onOpenChange,
  student,
  academicYears,
  defaultAcademicYearId,
  initialClasses,
  onSubmit,
}: Omit<StudentDialogProps, "open">) {
  const isEditing = Boolean(student);

  const initialYearId =
    student?.currentEnrollment?.academicYearId ??
    defaultAcademicYearId ??
    academicYears.find((y) => y.isCurrent)?.id ??
    academicYears[0]?.id ??
    "";

  const [admissionNo, setAdmissionNo] = React.useState(
    student?.admissionNo ?? "",
  );
  const [firstName, setFirstName] = React.useState(student?.firstName ?? "");
  const [lastName, setLastName] = React.useState(student?.lastName ?? "");
  const [academicYearId, setAcademicYearId] = React.useState(initialYearId);
  const [classId, setClassId] = React.useState(
    student?.currentEnrollment?.classId ?? "",
  );
  const [sectionId, setSectionId] = React.useState(
    student?.currentEnrollment?.sectionId ?? "",
  );
  const [rollNumber, setRollNumber] = React.useState(
    student?.currentEnrollment?.rollNumber ?? "",
  );
  const [dateOfBirth, setDateOfBirth] = React.useState(
    student?.dateOfBirth ?? "",
  );
  const [status, setStatus] = React.useState<StudentStatus>(
    student?.status ?? "ACTIVE",
  );

  const [fetchedClassesState, setFetchedClassesState] = React.useState<{
    yearId: string;
    classes: StudentClassOption[];
  } | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const todayIso = React.useMemo(() => formatIsoDateOnly(new Date()), []);

  React.useEffect(() => {
    if (!academicYearId || academicYearId === defaultAcademicYearId) {
      return;
    }

    const controller = new AbortController();
    fetchClasses(academicYearId, controller.signal)
      .then((res) => {
        setFetchedClassesState({
          yearId: academicYearId,
          classes: res.items.map((cls) => ({
            id: cls.id,
            name: cls.name,
            displayOrder: cls.displayOrder,
            sections: cls.sections.map((s) => ({
              id: s.id,
              name: s.name,
              classId: s.classId,
              academicYearId: s.academicYearId,
              capacity: s.capacity,
              enrolledStudentCount: s.enrolledStudentCount,
            })),
          })),
        });
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
      });

    return () => controller.abort();
  }, [academicYearId, defaultAcademicYearId]);

  const loadingSections =
    Boolean(academicYearId) &&
    academicYearId !== defaultAcademicYearId &&
    fetchedClassesState?.yearId !== academicYearId;

  const classOptions = React.useMemo(
    () =>
      academicYearId === defaultAcademicYearId
        ? initialClasses
        : fetchedClassesState?.yearId === academicYearId
          ? fetchedClassesState.classes
          : [],
    [academicYearId, defaultAcademicYearId, initialClasses, fetchedClassesState],
  );

  const availableSections = React.useMemo(() => {
    const selectedClass = classOptions.find((cls) => cls.id === classId);
    if (!selectedClass) return [];
    return selectedClass.sections.filter(
      (sec) => sec.academicYearId === academicYearId,
    );
  }, [classOptions, classId, academicYearId]);

  const handleAcademicYearChange = (nextYearId: string | null) => {
    if (nextYearId === null) return;
    setAcademicYearId(nextYearId);
    setSectionId("");
  };

  const handleClassChange = (nextClassId: string | null) => {
    if (nextClassId === null) return;
    setClassId(nextClassId);
    setSectionId("");
  };

  const handleSectionChange = (nextSectionId: string | null) => {
    if (nextSectionId === null) return;
    setSectionId(nextSectionId);
  };

  const handleStatusChange = (nextStatus: string | null) => {
    if (nextStatus === null) return;
    setStatus(nextStatus as StudentStatus);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!admissionNo.trim()) {
      setError("Admission number is required.");
      return;
    }
    if (!firstName.trim() || !lastName.trim()) {
      setError("First name and last name are required.");
      return;
    }
    if (!academicYearId) {
      setError("Please select an academic year.");
      return;
    }
    if (!classId) {
      setError("Please select a class.");
      return;
    }
    if (!sectionId) {
      setError("Please select a section.");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload: CreateStudentInput = {
        admissionNo: admissionNo.trim(),
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        academicYearId,
        classId,
        sectionId,
        rollNumber: rollNumber.trim() || null,
        dateOfBirth: dateOfBirth.trim() || null,
        status,
      };
      await onSubmit(payload, student?.id);
      onOpenChange(false);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Could not save student details.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error ? (
        <div
          role="alert"
          className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive"
        >
          {error}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="student-admission-no">
            Admission number <span className="text-destructive">*</span>
          </Label>
          <Input
            id="student-admission-no"
            value={admissionNo}
            onChange={(e) => setAdmissionNo(e.target.value)}
            placeholder="e.g. ADM-2026-001"
            maxLength={64}
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="student-status">Status</Label>
          <Select value={status} onValueChange={handleStatusChange}>
            <SelectTrigger id="student-status">
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              {STUDENT_STATUS_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="student-first-name">
            First name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="student-first-name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="e.g. Aarav"
            maxLength={80}
            required
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="student-last-name">
            Last name <span className="text-destructive">*</span>
          </Label>
          <Input
            id="student-last-name"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="e.g. Sharma"
            maxLength={80}
            required
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="student-academic-year">
            Academic year <span className="text-destructive">*</span>
          </Label>
          <Select
            value={academicYearId}
            onValueChange={handleAcademicYearChange}
          >
            <SelectTrigger id="student-academic-year">
              <SelectValue placeholder="Select academic year" />
            </SelectTrigger>
            <SelectContent>
              {academicYears.map((year) => (
                <SelectItem key={year.id} value={year.id}>
                  {year.name}
                  {year.isCurrent ? " (Current)" : ""}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="student-class">
            Class <span className="text-destructive">*</span>
          </Label>
          <Select value={classId} onValueChange={handleClassChange}>
            <SelectTrigger id="student-class">
              <SelectValue placeholder="Select class" />
            </SelectTrigger>
            <SelectContent>
              {classOptions.map((cls) => (
                <SelectItem key={cls.id} value={cls.id}>
                  {cls.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="student-section">
            Section <span className="text-destructive">*</span>
          </Label>
          <Select
            value={sectionId}
            onValueChange={handleSectionChange}
            disabled={!classId || loadingSections}
          >
            <SelectTrigger id="student-section">
              <SelectValue
                placeholder={
                  loadingSections
                    ? "Loading sections..."
                    : classId
                      ? availableSections.length === 0
                        ? "No sections in this year"
                        : "Select section"
                      : "Select class first"
                }
              />
            </SelectTrigger>
            <SelectContent>
              {availableSections.map((sec) => {
                const isCurrentSection =
                  student?.currentEnrollment?.sectionId === sec.id &&
                  student?.currentEnrollment?.academicYearId === academicYearId;
                const isFull =
                  sec.capacity !== null &&
                  sec.enrolledStudentCount >= sec.capacity &&
                  !isCurrentSection;
                const capacityLabel =
                  sec.capacity !== null
                    ? `${sec.enrolledStudentCount}/${sec.capacity}`
                    : `${sec.enrolledStudentCount} enrolled`;
                return (
                  <SelectItem key={sec.id} value={sec.id} disabled={isFull}>
                    {sec.name} ({capacityLabel}
                    {isFull ? " · Full" : ""})
                  </SelectItem>
                );
              })}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="student-roll-no">Roll number (optional)</Label>
          <Input
            id="student-roll-no"
            value={rollNumber}
            onChange={(e) => setRollNumber(e.target.value)}
            placeholder="e.g. 14"
            maxLength={32}
          />
        </div>
      </div>

      <DatePicker
        id="student-dob"
        label="Date of birth (optional)"
        value={dateOfBirth}
        onChange={setDateOfBirth}
        maxDate={todayIso}
        placeholder="Select date of birth"
      />

      <DialogFooter>
        <Button
          type="button"
          variant="outline"
          onClick={() => onOpenChange(false)}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {isEditing ? "Saving..." : "Adding student..."}
            </>
          ) : isEditing ? (
            "Save changes"
          ) : (
            "Add student"
          )}
        </Button>
      </DialogFooter>
    </form>
  );
}

export function StudentDialog({
  open,
  onOpenChange,
  student,
  academicYears,
  defaultAcademicYearId,
  initialClasses,
  onSubmit,
}: StudentDialogProps) {
  const isEditing = Boolean(student);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[540px]">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit student" : "Add student"}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Update student profile details or transfer their active section enrollment."
              : "Register a student and enroll them into a class section for the selected academic year."}
          </DialogDescription>
        </DialogHeader>

        {open ? (
          <StudentDialogForm
            key={student?.id ?? "new"}
            onOpenChange={onOpenChange}
            student={student}
            academicYears={academicYears}
            defaultAcademicYearId={defaultAcademicYearId}
            initialClasses={initialClasses}
            onSubmit={onSubmit}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
