"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import { motion } from "framer-motion";

const indianStates = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

export default function FloatingEnquiry() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    number: "",
    state: "",
    city: "",
    message: "",
  });

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleEnquirySubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const text = [
      "Hello AVON REMEDIES PRIVATE LIMITED,",
      "I have a user enquiry.",
      "",
      `Name: ${formData.name}`,
      `Number: ${formData.number}`,
      `State: ${formData.state}`,
      `City: ${formData.city}`,
      `Message: ${formData.message}`,
    ].join("\n");

    window.location.href = `https://wa.me/919121760899?text=${encodeURIComponent(text)}`;
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsEnquiryOpen(true)}
        className="fixed bottom-5 right-5 z-50 h-20 w-20 overflow-hidden rounded-full border-4 border-white bg-white shadow-2xl transition-transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#3EB489]/30 sm:h-24 sm:w-24"
        aria-label="Open user enquiry form"
      >
        <img
          src="/main/robo.jpg"
          alt=""
          className="h-full w-full object-cover"
        />
      </button>

      {isEnquiryOpen && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-950/50 px-4 py-5 backdrop-blur-sm sm:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-extrabold text-slate-900">
                User Enquiry Form
              </h2>
              <button
                type="button"
                onClick={() => setIsEnquiryOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900"
                aria-label="Close enquiry form"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleEnquirySubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="enquiry-name" className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Name
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#3EB489] focus:ring-4 focus:ring-[#3EB489]/10"
                />
              </div>

              <div>
                <label htmlFor="enquiry-number" className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Number
                </label>
                <input
                  id="enquiry-number"
                  type="tel"
                  required
                  value={formData.number}
                  onChange={(event) => updateField("number", event.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#3EB489] focus:ring-4 focus:ring-[#3EB489]/10"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="enquiry-state" className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    State
                  </label>
                  <select
                    id="enquiry-state"
                    required
                    value={formData.state}
                    onChange={(event) => updateField("state", event.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#3EB489] focus:ring-4 focus:ring-[#3EB489]/10"
                  >
                    <option value="">Select state</option>
                    {indianStates.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="enquiry-city" className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    City
                  </label>
                  <input
                    id="enquiry-city"
                    type="text"
                    required
                    value={formData.city}
                    placeholder="Enter city"
                    onChange={(event) => updateField("city", event.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#3EB489] focus:ring-4 focus:ring-[#3EB489]/10"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="enquiry-message" className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Message
                </label>
                <textarea
                  id="enquiry-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(event) => updateField("message", event.target.value)}
                  className="mt-1 w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-[#3EB489] focus:ring-4 focus:ring-[#3EB489]/10"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center rounded-xl bg-[#3EB489] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#3EB489]/20 transition-colors hover:bg-[#35a07a]"
              >
                Submit
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </>
  );
}
