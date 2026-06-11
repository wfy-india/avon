"use client";

import React from "react";
import { PhoneCall, ShieldCheck, BadgePercent, Map, Award, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

export default function FranchisePage() {
  const whatsappLink = `https://wa.me/919121760899?text=${encodeURIComponent(
    "Hello AVON REMEDIES PRIVATE LIMITED,\nI am interested in your Franchise opportunity. Please share details."
  )}`;

  const benefits = [
    {
      title: "Low Capital Investment",
      desc: "Start with an affordable initial stock purchase. We require no heavy royalty fees or hidden startup costs.",
      icon: BadgePercent,
    },
    {
      title: "Monopoly Distribution Rights",
      desc: "Secure exclusive territorial distribution. No other partner can supply our products within your designated region.",
      icon: Map,
    },
    {
      title: "Product Training & Assistance",
      desc: "Get training on our product line, molecular combinations, and sales pitching techniques.",
      icon: BookOpen,
    },
  ];

  const steps = [
    { num: "01", title: "Submit Inquiry", desc: "Contact us via WhatsApp or email with your preferred distribution region." },
    { num: "02", title: "Document Verification", desc: "Share your Drug License (DL) and GST details with our franchise team." },
    { num: "03", title: "Product Selection", desc: "Browse our catalog and choose your initial inventory batch." },
    { num: "04", title: "Territorial Agreement", desc: "Sign the exclusive marketing agreement for your chosen region." },
    { num: "05", title: "Launch Operations", desc: "Receive your inventory and marketing materials to start distribution." },
  ];

  return (
    <div className="w-full min-h-screen bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* HERO SECTION */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block bg-[#3EB489]/10 text-[#3EB489] font-bold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-4"
          >
            PCD Pharma Franchise Opportunity
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight"
          >
            Partner With <span className="text-[#3EB489]">AVON REMEDIES</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-lg text-slate-600"
          >
            Grow your business with our exclusive PCD pharma franchise. Benefit from WHO-GMP quality assured medicines, full marketing support, and complete monopoly rights in your region.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 flex justify-center"
          >
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl bg-[#3EB489] hover:bg-[#35a07a] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-[#3EB489]/20 hover:scale-105 transition-all"
            >
              <PhoneCall className="h-4 w-4" />
              <span>Apply for Franchise</span>
            </a>
          </motion.div>
        </div>

        {/* BENEFITS SECTION */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Why Choose Our Franchise Model?
            </h2>
            <p className="mt-3 text-slate-500 text-sm sm:text-base">
              We provide an ecosystem designed to support your sales success and business growth from day one.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-8 bg-white rounded-3xl border border-emerald-100/80 shadow-md hover:shadow-xl hover:border-[#3EB489]/30 transition-all duration-300"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#3EB489]/10 text-[#3EB489] mb-6">
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">
                    {benefit.title}
                  </h3>
                  <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                    {benefit.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* FINAL BANNER */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#3EB489] to-emerald-500 text-white p-8 sm:p-12 shadow-2xl flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left mt-20">
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold">Have Questions About Franchise Rights?</h3>
            <p className="mt-2 text-sm text-emerald-50 max-w-xl">
              Get in touch with our team to verify if your desired region/district is still open for monopoly allocation.
            </p>
          </div>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-xl bg-white text-[#3EB489] hover:bg-emerald-50 font-bold px-6 py-4 text-sm transition-all shadow-md shrink-0"
          >
            <PhoneCall className="h-4 w-4" />
            <span>Apply Now</span>
          </a>
        </div>

      </div>
    </div>
  );
}
