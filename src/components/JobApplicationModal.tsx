"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Upload, CheckCircle2, Loader2, AlertCircle } from "lucide-react";

interface JobApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobTitle: string;
  jobId?: string | number;
}

export default function JobApplicationModal({
  isOpen,
  onClose,
  jobTitle,
  jobId,
}: JobApplicationModalProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [currentSalary, setCurrentSalary] = useState("");
  const [expectedSalary, setExpectedSalary] = useState("");
  const [subject, setSubject] = useState(`Application for ${jobTitle}`);
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [coverLetter, setCoverLetter] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        alert("File size exceeds 5MB limit.");
        return;
      }
      setSelectedFile(file);
      setErrorMessage(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!selectedFile) {
      setErrorMessage("Please upload your PDF resume.");
      return;
    }

    setIsSubmitting(true);

    // No backend: simulate submission locally.
    await new Promise((r) => setTimeout(r, 800));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 3000);
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-md flex items-center justify-center p-4 md:p-6 pt-20 md:pt-28 pb-6 overflow-y-auto"
          onClick={onClose}
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 15 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-2xl bg-white text-black rounded-2xl md:rounded-3xl p-6 md:p-10 shadow-2xl my-auto relative border border-gray-100 max-h-[82vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              disabled={isSubmitting}
              className="absolute top-5 right-5 md:top-6 md:right-6 text-gray-400 hover:text-black transition-colors p-2 rounded-full hover:bg-gray-100 cursor-pointer disabled:opacity-50"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            {isSubmitted ? (
              <div className="py-12 flex flex-col items-center justify-center text-center gap-4">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center border border-emerald-200">
                  <CheckCircle2 size={36} />
                </div>
                <h3 className="text-2xl font-black tracking-tight text-black">Application Submitted!</h3>
                <p className="text-gray-600 max-w-md text-sm leading-relaxed">
                  Thank you for applying for <span className="text-black font-bold">{jobTitle}</span>. Our HR team will review your application and contact you soon.
                </p>
              </div>
            ) : (
              <div>
                {/* Modal Title Header */}
                <div className="mb-6 border-b border-gray-100 pb-5">
                  <h2 className="text-2xl md:text-3xl font-black tracking-tight text-black uppercase mb-1">
                    Submit Application
                  </h2>
                  <p className="text-gray-500 text-xs md:text-sm font-medium">
                    Applying for: <span className="text-black font-bold">{jobTitle}</span>
                  </p>
                </div>

                {errorMessage && (
                  <div className="mb-5 p-3.5 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2.5 text-red-600 text-xs md:text-sm font-semibold">
                    <AlertCircle size={18} className="shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
                  {/* First Name & Last Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                        First Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Enter your first name"
                        className="w-full bg-gray-50 border border-gray-200 focus:border-black focus:bg-white rounded-xl py-3 px-4 text-sm text-black placeholder-gray-400 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                        Last Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Enter your last name"
                        className="w-full bg-gray-50 border border-gray-200 focus:border-black focus:bg-white rounded-xl py-3 px-4 text-sm text-black placeholder-gray-400 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-gray-50 border border-gray-200 focus:border-black focus:bg-white rounded-xl py-3 px-4 text-sm text-black placeholder-gray-400 outline-none transition-all"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+880 1XXX-XXXXXX"
                      className="w-full bg-gray-50 border border-gray-200 focus:border-black focus:bg-white rounded-xl py-3 px-4 text-sm text-black placeholder-gray-400 outline-none transition-all"
                    />
                  </div>

                  {/* Current Salary & Expected Salary */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                        Current Salary (BDT)
                      </label>
                      <input
                        type="text"
                        value={currentSalary}
                        onChange={(e) => setCurrentSalary(e.target.value)}
                        placeholder="e.g. 50000"
                        className="w-full bg-gray-50 border border-gray-200 focus:border-black focus:bg-white rounded-xl py-3 px-4 text-sm text-black placeholder-gray-400 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                        Expected Salary (BDT)
                      </label>
                      <input
                        type="text"
                        value={expectedSalary}
                        onChange={(e) => setExpectedSalary(e.target.value)}
                        placeholder="e.g. 80000"
                        className="w-full bg-gray-50 border border-gray-200 focus:border-black focus:bg-white rounded-xl py-3 px-4 text-sm text-black placeholder-gray-400 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Application subject"
                      className="w-full bg-gray-50 border border-gray-200 focus:border-black focus:bg-white rounded-xl py-3 px-4 text-sm text-black placeholder-gray-400 outline-none transition-all"
                    />
                  </div>

                  {/* Portfolio URL */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Portfolio URL (Optional)
                    </label>
                    <input
                      type="text"
                      value={portfolioUrl}
                      onChange={(e) => setPortfolioUrl(e.target.value)}
                      placeholder="https://yourportfolio.com"
                      className="w-full bg-gray-50 border border-gray-200 focus:border-black focus:bg-white rounded-xl py-3 px-4 text-sm text-black placeholder-gray-400 outline-none transition-all"
                    />
                  </div>

                  {/* Resume Upload Box */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Resume (PDF) <span className="text-red-500">*</span>
                    </label>
                    <label className="border-2 border-dashed border-gray-300 hover:border-black bg-gray-50 hover:bg-gray-100 rounded-2xl p-5 flex flex-col items-center justify-center cursor-pointer transition-all text-center group">
                      <Upload size={24} className="text-gray-400 group-hover:text-black mb-2 transition-colors" />
                      <span className="text-sm font-semibold text-gray-800">
                        {selectedFile ? selectedFile.name : "Click to browse PDF file"}
                      </span>
                      <span className="text-xs text-gray-400 mt-1">Maximum file size: 5MB</span>
                      <input
                        type="file"
                        accept=".pdf"
                        required
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Cover Letter */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Cover Letter <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      minLength={50}
                      rows={4}
                      value={coverLetter}
                      onChange={(e) => setCoverLetter(e.target.value)}
                      placeholder="Write your cover letter here (minimum 50 characters)"
                      className="w-full bg-gray-50 border border-gray-200 focus:border-black focus:bg-white rounded-xl p-4 text-sm text-black placeholder-gray-400 outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-black hover:bg-black/90 text-white font-bold py-4 rounded-xl shadow-md transition-all text-sm uppercase tracking-wider mt-2 cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        <span>Submitting Application...</span>
                      </>
                    ) : (
                      <span>Submit Application</span>
                    )}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
