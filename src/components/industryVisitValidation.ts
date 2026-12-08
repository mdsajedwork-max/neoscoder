import type { VisitRules } from "@/data/careerData";

// Pure validation for the industry-visit request form (no React), so it can be checked on its own.

export type RequesterType = "faculty" | "student" | "club";

export interface VisitForm {
  // Step 1: institution
  university: string;
  department: string;
  program: string;
  city: string;
  requesterType: RequesterType | "";
  // Step 2: group & visit
  students: string;
  faculty: string;
  areas: string[];
  purpose: string;
  preferredDate: string; // yyyy-mm-dd
  altDate1: string;
  altDate2: string;
  time: "" | "morning" | "afternoon";
  specialRequests: string;
  // Step 3: contact & consent
  name: string;
  designation: string;
  email: string;
  phone: string;
  supervisorName: string;
  supervisorEmail: string;
  letter: File | null;
  agreeRules: boolean;
  consent: boolean;
}

export const emptyVisitForm: VisitForm = {
  university: "", department: "", program: "", city: "", requesterType: "",
  students: "", faculty: "", areas: [], purpose: "", preferredDate: "", altDate1: "", altDate2: "", time: "", specialRequests: "",
  name: "", designation: "", email: "", phone: "", supervisorName: "", supervisorEmail: "", letter: null, agreeRules: false, consent: false,
};

export const MAX_LETTER_BYTES = 5 * 1024 * 1024;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Local calendar date as yyyy-mm-dd (not UTC: Bangladesh is UTC+6).
export function isoDate(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
export function earliestVisitDate(today: Date, rules: VisitRules): string {
  const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + rules.minNoticeDays);
  return isoDate(d);
}
export const minFacultyFor = (students: number, rules: VisitRules) => Math.max(1, Math.ceil(students / rules.studentsPerFaculty));

function checkDate(value: string, today: Date, rules: VisitRules): string | null {
  if (value < earliestVisitDate(today, rules)) return `Please choose a date at least ${rules.minNoticeDays} days from today.`;
  const [y, m, d] = value.split("-").map(Number);
  if (!rules.visitDays.includes(new Date(y, m - 1, d).getDay())) return `Visits run ${rules.visitDaysLabel} only.`;
  return null;
}

/** Errors for one step, keyed by field name. Empty object = step is valid. */
export function validateStep(step: number, f: VisitForm, rules: VisitRules, today: Date): Record<string, string> {
  const e: Record<string, string> = {};
  const req = (key: keyof VisitForm, label: string) => {
    if (!String(f[key] ?? "").trim()) e[key] = `${label} is required.`;
  };

  if (step === 0) {
    req("university", "University");
    req("department", "Department");
    req("program", "Program / level");
    if (!f.requesterType) e.requesterType = "Please choose who is requesting.";
  }

  if (step === 1) {
    const students = Number(f.students);
    const faculty = Number(f.faculty);
    if (!f.students) e.students = "Number of students is required.";
    else if (!Number.isInteger(students) || students < rules.minStudents || students > rules.maxStudents)
      e.students = `Groups of ${rules.minStudents}–${rules.maxStudents} students.`;
    if (!f.faculty) e.faculty = "Number of faculty is required.";
    else if (!Number.isInteger(faculty) || faculty < 1) e.faculty = "At least 1 faculty member must accompany the group.";
    else if (!e.students && faculty < minFacultyFor(students, rules))
      e.faculty = `At least ${minFacultyFor(students, rules)} faculty needed for ${students} students (1 per ${rules.studentsPerFaculty}).`;
    if (f.areas.length === 0) e.areas = "Choose at least one area to visit.";
    req("purpose", "Purpose of the visit");
    if (!f.preferredDate) e.preferredDate = "Preferred date is required.";
    else {
      const msg = checkDate(f.preferredDate, today, rules);
      if (msg) e.preferredDate = msg;
    }
    for (const key of ["altDate1", "altDate2"] as const) {
      if (f[key]) {
        const msg = checkDate(f[key], today, rules);
        if (msg) e[key] = msg;
      }
    }
  }

  if (step === 2) {
    req("name", "Full name");
    req("designation", "Designation");
    if (!f.email.trim()) e.email = "Email is required.";
    else if (!EMAIL.test(f.email.trim())) e.email = "Please enter a valid email.";
    req("phone", "Phone / WhatsApp");
    if (f.requesterType && f.requesterType !== "faculty") {
      req("supervisorName", "Supervising faculty name");
      if (!f.supervisorEmail.trim()) e.supervisorEmail = "Supervising faculty email is required.";
      else if (!EMAIL.test(f.supervisorEmail.trim())) e.supervisorEmail = "Please enter a valid email.";
    }
    if (f.letter) {
      const isPdf = f.letter.type === "application/pdf" || f.letter.name.toLowerCase().endsWith(".pdf");
      if (!isPdf) e.letter = "The letter must be a PDF.";
      else if (f.letter.size > MAX_LETTER_BYTES) e.letter = "The letter must be 5 MB or smaller.";
    }
    if (!f.agreeRules) e.agreeRules = "Please agree to the visit rules.";
    if (!f.consent) e.consent = "Please agree to be contacted about this request.";
  }

  return e;
}
