"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Loader2, Upload, X } from "lucide-react";
import type { VisitArea, VisitRules } from "@/data/careerData";
import {
  VisitForm,
  emptyVisitForm,
  earliestVisitDate,
  minFacultyFor,
  validateStep,
} from "@/components/industryVisitValidation";

interface Props {
  open: boolean;
  onClose: () => void;
  areas: VisitArea[];
  rules: VisitRules;
}

const STEPS = ["Institution", "Group & visit", "Contact & consent"];
const REQUESTERS = [
  { value: "faculty", label: "Faculty member" },
  { value: "student", label: "Student representative" },
  { value: "club", label: "Club / Society" },
] as const;

const input =
  "w-full bg-[#f9fafb] border border-gray-200 focus:border-black focus:bg-white py-3 px-4 text-sm text-black placeholder-gray-400 outline-none transition-all aria-[invalid=true]:border-red-500";
const labelCls = "block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5";

function Field({
  id,
  label,
  required,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {hint && !error && <p className="text-gray-400 text-xs mt-1.5">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="text-red-500 text-xs mt-1.5">
          {error}
        </p>
      )}
    </div>
  );
}

// Industry-visit request: 3 steps, validated against the rules in careerData. No backend: submitting
// only shows a confirmation (nothing is sent or stored). Delivery can plug in at `submit` later.
export default function IndustryVisitRequestModal({ open, onClose, areas, rules }: Props) {
  const uid = useId();
  const fid = (name: string) => `${uid}-${name}`;
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<VisitForm>(emptyVisitForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const set = <K extends keyof VisitForm>(key: K, value: VisitForm[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => {
      if (!e[key as string]) return e;
      const next = { ...e };
      delete next[key as string];
      return next;
    });
  };

  // Scroll lock + Escape while open.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (ev: KeyboardEvent) => ev.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  // Focus the first field of each step (and the panel on the success screen).
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => {
      const el = panelRef.current?.querySelector<HTMLElement>("[data-step-body] input, [data-step-body] select, [data-step-body] textarea, [data-success]");
      el?.focus();
    }, 50);
    return () => clearTimeout(t);
  }, [open, step, done]);

  const close = () => {
    onClose();
    // Reset after the exit animation so a fresh request starts clean.
    setTimeout(() => {
      setStep(0);
      setForm(emptyVisitForm);
      setErrors({});
      setDone(false);
    }, 300);
  };

  const check = (): boolean => {
    const e = validateStep(step, form, rules, new Date());
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      document.getElementById(fid(first))?.focus();
      return false;
    }
    return true;
  };

  const next = () => check() && setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
  };
  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!check()) return;
    setSubmitting(true);
    // No backend yet: simulate submission locally. Send `form` here once delivery exists.
    await new Promise((r) => setTimeout(r, 700));
    setSubmitting(false);
    setDone(true);
  };

  const err = (name: string) => errors[name];
  const aria = (name: string) => ({
    id: fid(name),
    "aria-invalid": err(name) ? true : undefined,
    "aria-describedby": err(name) ? `${fid(name)}-error` : undefined,
  });
  const minDate = earliestVisitDate(new Date(), rules);
  const needsSupervisor = form.requesterType !== "" && form.requesterType !== "faculty";
  const areaTitles = areas.filter((a) => form.areas.includes(a.id)).map((a) => a.title);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-md flex items-center justify-center p-4 md:p-6 pt-20 md:pt-28 pb-6 overflow-y-auto"
          onClick={close}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={fid("title")}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white text-black p-6 md:p-10 shadow-2xl my-auto relative border border-gray-100 max-h-[82vh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 border border-transparent hover:border-gray-200 hover:bg-gray-50 flex items-center justify-center text-gray-500 hover:text-black transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>

            <h2 id={fid("title")} className="text-2xl md:text-3xl font-black uppercase tracking-tight pr-10">
              Request an industry visit
            </h2>

            {done ? (
              <div data-success tabIndex={-1} className="mt-8 flex flex-col gap-5 outline-none" role="status">
                <div className="flex items-center gap-3">
                  <CheckCircle2 size={28} className="text-black" />
                  <p className="text-lg font-bold">Thank you, your request is ready.</p>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Our team will review it and reply within {rules.responseDays} working days at{" "}
                  <span className="font-bold text-black">{form.email}</span>.
                </p>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 border-y border-gray-200 py-5 text-sm">
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-gray-400">Institution</dt>
                    <dd className="font-semibold">{form.university} · {form.department}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-gray-400">Group</dt>
                    <dd className="font-semibold">
                      {form.students} students, {form.faculty} faculty
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-gray-400">Areas</dt>
                    <dd className="font-semibold">{areaTitles.join(", ")}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-gray-400">Preferred date</dt>
                    <dd className="font-semibold">{form.preferredDate}</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  onClick={close}
                  className="w-fit bg-black hover:bg-black/80 text-white font-semibold text-sm px-6 py-3 transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="mt-6 flex flex-col gap-6">
                {/* Step indicator */}
                <ol className="grid grid-cols-3 gap-2" aria-label="Steps">
                  {STEPS.map((s, i) => (
                    <li key={s} aria-current={i === step ? "step" : undefined} className="flex flex-col gap-2">
                      <span className={`h-1 ${i <= step ? "bg-black" : "bg-gray-200"} transition-colors`} />
                      <span className={`text-[11px] font-extrabold uppercase tracking-wider ${i === step ? "text-black" : "text-gray-400"}`}>
                        {i + 1}. {s}
                      </span>
                    </li>
                  ))}
                </ol>

                <div data-step-body className="flex flex-col gap-5">
                  {step === 0 && (
                    <>
                      <Field id={fid("university")} label="University / college" required error={err("university")}>
                        <input className={input} value={form.university} onChange={(e) => set("university", e.target.value)} {...aria("university")} />
                      </Field>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <Field id={fid("department")} label="Department" required error={err("department")}>
                          <input className={input} value={form.department} onChange={(e) => set("department", e.target.value)} {...aria("department")} />
                        </Field>
                        <Field id={fid("program")} label="Program / level" required error={err("program")}>
                          <input className={input} placeholder="e.g. BSc, MBA" value={form.program} onChange={(e) => set("program", e.target.value)} {...aria("program")} />
                        </Field>
                      </div>
                      <Field id={fid("city")} label="City">
                        <input className={input} value={form.city} onChange={(e) => set("city", e.target.value)} id={fid("city")} />
                      </Field>
                      <fieldset>
                        <legend className={labelCls}>
                          Who is requesting? <span className="text-red-500">*</span>
                        </legend>
                        <div className="flex flex-wrap gap-2" id={fid("requesterType")} tabIndex={-1}>
                          {REQUESTERS.map((r) => (
                            <label
                              key={r.value}
                              className={`cursor-pointer px-4 py-2.5 text-xs font-bold uppercase tracking-wider border transition-colors ${form.requesterType === r.value ? "bg-black text-white border-black" : "bg-white text-gray-700 border-gray-200 hover:border-black"}`}
                            >
                              <input
                                type="radio"
                                name="requesterType"
                                value={r.value}
                                checked={form.requesterType === r.value}
                                onChange={() => set("requesterType", r.value)}
                                className="sr-only"
                              />
                              {r.label}
                            </label>
                          ))}
                        </div>
                        {err("requesterType") && <p className="text-red-500 text-xs mt-1.5">{err("requesterType")}</p>}
                      </fieldset>
                    </>
                  )}

                  {step === 1 && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <Field
                          id={fid("students")}
                          label="Number of students"
                          required
                          error={err("students")}
                          hint={`${rules.minStudents}–${rules.maxStudents} students`}
                        >
                          <input type="number" inputMode="numeric" min={rules.minStudents} max={rules.maxStudents} className={input} value={form.students} onChange={(e) => set("students", e.target.value)} {...aria("students")} />
                        </Field>
                        <Field
                          id={fid("faculty")}
                          label="Accompanying faculty"
                          required
                          error={err("faculty")}
                          hint={form.students ? `At least ${minFacultyFor(Number(form.students) || 0, rules)} needed` : `1 per ${rules.studentsPerFaculty} students`}
                        >
                          <input type="number" inputMode="numeric" min={1} className={input} value={form.faculty} onChange={(e) => set("faculty", e.target.value)} {...aria("faculty")} />
                        </Field>
                      </div>
                      <fieldset>
                        <legend className={labelCls}>
                          What would you like to see? <span className="text-red-500">*</span>
                        </legend>
                        <div className="flex flex-wrap gap-2" id={fid("areas")} tabIndex={-1}>
                          {areas.map((a) => {
                            const on = form.areas.includes(a.id);
                            return (
                              <label
                                key={a.id}
                                className={`cursor-pointer px-4 py-2.5 text-xs font-bold uppercase tracking-wider border transition-colors ${on ? "bg-black text-white border-black" : "bg-white text-gray-700 border-gray-200 hover:border-black"}`}
                              >
                                <input
                                  type="checkbox"
                                  checked={on}
                                  onChange={() => set("areas", on ? form.areas.filter((x) => x !== a.id) : [...form.areas, a.id])}
                                  className="sr-only"
                                />
                                {a.title}
                              </label>
                            );
                          })}
                        </div>
                        {err("areas") && <p className="text-red-500 text-xs mt-1.5">{err("areas")}</p>}
                      </fieldset>
                      <Field id={fid("purpose")} label="Purpose / learning objective" required error={err("purpose")}>
                        <textarea rows={3} className={input} value={form.purpose} onChange={(e) => set("purpose", e.target.value)} {...aria("purpose")} />
                      </Field>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                        <Field id={fid("preferredDate")} label="Preferred date" required error={err("preferredDate")}>
                          <input type="date" min={minDate} className={input} value={form.preferredDate} onChange={(e) => set("preferredDate", e.target.value)} {...aria("preferredDate")} />
                        </Field>
                        <Field id={fid("altDate1")} label="Alternative date" error={err("altDate1")}>
                          <input type="date" min={minDate} className={input} value={form.altDate1} onChange={(e) => set("altDate1", e.target.value)} {...aria("altDate1")} />
                        </Field>
                        <Field id={fid("altDate2")} label="Alternative date" error={err("altDate2")}>
                          <input type="date" min={minDate} className={input} value={form.altDate2} onChange={(e) => set("altDate2", e.target.value)} {...aria("altDate2")} />
                        </Field>
                      </div>
                      <p className="text-gray-400 text-xs -mt-2">
                        At least {rules.minNoticeDays} days ahead · {rules.visitDaysLabel}, {rules.hours}
                      </p>
                      <fieldset>
                        <legend className={labelCls}>Preferred time</legend>
                        <div className="flex flex-wrap gap-2">
                          {(["morning", "afternoon"] as const).map((t) => (
                            <label
                              key={t}
                              className={`cursor-pointer px-4 py-2.5 text-xs font-bold uppercase tracking-wider border capitalize transition-colors ${form.time === t ? "bg-black text-white border-black" : "bg-white text-gray-700 border-gray-200 hover:border-black"}`}
                            >
                              <input type="radio" name="time" value={t} checked={form.time === t} onChange={() => set("time", t)} className="sr-only" />
                              {t}
                            </label>
                          ))}
                        </div>
                      </fieldset>
                      <Field id={fid("specialRequests")} label="Special requests or accessibility needs">
                        <textarea rows={2} className={input} value={form.specialRequests} onChange={(e) => set("specialRequests", e.target.value)} id={fid("specialRequests")} />
                      </Field>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <Field id={fid("name")} label="Full name" required error={err("name")}>
                          <input className={input} autoComplete="name" value={form.name} onChange={(e) => set("name", e.target.value)} {...aria("name")} />
                        </Field>
                        <Field id={fid("designation")} label="Designation" required error={err("designation")}>
                          <input className={input} placeholder="e.g. Assistant Professor" value={form.designation} onChange={(e) => set("designation", e.target.value)} {...aria("designation")} />
                        </Field>
                        <Field id={fid("email")} label="Email" required error={err("email")} hint="Your institution email if you have one">
                          <input type="email" autoComplete="email" className={input} value={form.email} onChange={(e) => set("email", e.target.value)} {...aria("email")} />
                        </Field>
                        <Field id={fid("phone")} label="Phone / WhatsApp" required error={err("phone")}>
                          <input type="tel" autoComplete="tel" className={input} value={form.phone} onChange={(e) => set("phone", e.target.value)} {...aria("phone")} />
                        </Field>
                      </div>
                      {needsSupervisor && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-gray-200 pt-5">
                          <Field id={fid("supervisorName")} label="Supervising faculty name" required error={err("supervisorName")}>
                            <input className={input} value={form.supervisorName} onChange={(e) => set("supervisorName", e.target.value)} {...aria("supervisorName")} />
                          </Field>
                          <Field id={fid("supervisorEmail")} label="Supervising faculty email" required error={err("supervisorEmail")}>
                            <input type="email" className={input} value={form.supervisorEmail} onChange={(e) => set("supervisorEmail", e.target.value)} {...aria("supervisorEmail")} />
                          </Field>
                        </div>
                      )}
                      <Field id={fid("letter")} label="Official request letter (PDF, optional)" error={err("letter")} hint="Up to 5 MB">
                        <label className="flex items-center gap-3 cursor-pointer border border-dashed border-gray-300 hover:border-black bg-[#f9fafb] px-4 py-3 text-sm text-gray-600 transition-colors">
                          <Upload size={16} />
                          <span className="truncate">{form.letter ? form.letter.name : "Choose a PDF"}</span>
                          <input
                            type="file"
                            accept=".pdf,application/pdf"
                            className="sr-only"
                            onChange={(e) => set("letter", e.target.files?.[0] ?? null)}
                            {...aria("letter")}
                          />
                        </label>
                      </Field>
                      <div className="flex flex-col gap-3 border-t border-gray-200 pt-5">
                        {(
                          [
                            ["agreeRules", `I agree to the visit rules: ${rules.minStudents}–${rules.maxStudents} students, 1 faculty per ${rules.studentsPerFaculty}, ID cards, safety gear and no photos in restricted areas.`],
                            ["consent", "I agree to be contacted about this request."],
                          ] as const
                        ).map(([key, text]) => (
                          <div key={key}>
                            <label className="flex items-start gap-3 text-sm text-gray-700 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={form[key]}
                                onChange={(e) => set(key, e.target.checked)}
                                className="mt-0.5 w-4 h-4 accent-black"
                                {...aria(key)}
                              />
                              <span>{text}</span>
                            </label>
                            {err(key) && (
                              <p id={`${fid(key)}-error`} className="text-red-500 text-xs mt-1.5 ml-7">
                                {err(key)}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between gap-4 border-t border-gray-200 pt-5">
                  {step > 0 ? (
                    <button type="button" onClick={back} className="inline-flex items-center gap-2 text-sm font-bold text-gray-600 hover:text-black transition-colors cursor-pointer">
                      <ArrowLeft size={16} /> Back
                    </button>
                  ) : (
                    <span />
                  )}
                  {step < STEPS.length - 1 ? (
                    <button type="button" onClick={next} className="bg-black hover:bg-black/80 text-white font-bold text-xs md:text-sm uppercase tracking-wider px-6 py-3 inline-flex items-center gap-2 transition-colors cursor-pointer">
                      Next <ArrowRight size={16} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={submitting}
                      className="bg-black hover:bg-black/80 disabled:opacity-60 text-white font-bold text-xs md:text-sm uppercase tracking-wider px-6 py-3 inline-flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      {submitting ? <Loader2 size={16} className="animate-spin" /> : null}
                      Submit request
                    </button>
                  )}
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
