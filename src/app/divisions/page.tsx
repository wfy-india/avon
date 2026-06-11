"use client";

import React from "react";
import Link from "next/link";
import { Pill, Activity, ShieldCheck, Award, Baby, Heart, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const DIVISIONS = [
  {
    id: "general",
    title: "General Medicine",
    desc: "Comprehensive therapeutic solutions for daily healthcare requirements, including high-efficacy antibiotics, analgesics, and anti-inflammatory formulations.",
    icon: Pill,
    color: "text-emerald-600 bg-emerald-50",
    hoverColor: "group-hover:text-emerald-700",
    focus: ["Antibiotics", "Analgesics", "Anti-pyretic", "Multi-vitamins"],
  },
  {
    id: "pediatric",
    title: "Pediatric Care",
    desc: "Gentle and precise clinical formulations designed specifically for infants, toddlers, and growing children, ensuring maximum safety and taste compatibility.",
    icon: Baby,
    color: "text-[#3EB489] bg-[#3EB489]/10",
    hoverColor: "group-hover:text-[#35a07a]",
    focus: ["Cough & Cold Syrups", "Suspensions", "Immunity Drops", "Nutritional Tonics"],
  },
  {
    id: "gynecology",
    title: "Gynecology & Maternal Health",
    desc: "Specially formulated healthcare solutions supporting women’s wellness through pregnancy, pre-natal care, postnatal recovery, and general hormonal balance.",
    icon: Heart,
    color: "text-pink-600 bg-pink-50",
    hoverColor: "group-hover:text-pink-700",
    focus: ["Prenatal Supplements", "Iron & Calcium Syrups", "Hormonal Balance", "Maternal Care"],
  },
  {
    id: "cardiac",
    title: "Cardiac & Diabetic Care",
    desc: "Advanced therapeutic formulations targeted at chronic cardiovascular disease, cholesterol management, blood pressure regulation, and type-2 diabetes.",
    icon: Activity,
    color: "text-red-600 bg-red-50",
    hoverColor: "group-hover:text-red-700",
    focus: ["Statin Formulations", "Blood Sugar Regulation", "Cardio-protective Care", "Hypertension Control"],
  },
  {
    id: "dermatology",
    title: "Dermatology & Skin Science",
    desc: "Clinical-grade topical creams, ointments, and oral tablets formulated to cure skin infections, alleviate allergies, and restore epidermal health.",
    icon: ShieldCheck,
    color: "text-emerald-600 bg-emerald-50",
    hoverColor: "group-hover:text-emerald-700",
    focus: ["Antifungal Creams", "Anti-allergy Tablets", "Healing Ointments", "Protective Skin Solutions"],
  },
  {
    id: "orthopedic",
    title: "Orthopedic & Joint Care",
    desc: "Targeted joint lubrication, bone density enhancers, and topical anti-inflammatory gels to promote mobility and manage chronic arthritis or muscle aches.",
    icon: Award,
    color: "text-amber-600 bg-amber-50",
    hoverColor: "group-hover:text-amber-700",
    focus: ["Calcium Supplements", "Topical Pain Relief", "Joint Lubricants", "Anti-inflammatory Gels"],
  },
];

export default function DivisionsPage() {
  return (
    <div className="w-full min-h-screen bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight"
          >
            Our Specialized <span className="text-[#3EB489]">Divisions</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-4 text-lg text-slate-600"
          >
            We manage our supply lines across six dedicated segments, ensuring that healthcare providers receive certified, specialized therapeutic formulations with absolute stock consistency.
          </motion.p>
        </div>

        {/* Divisions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DIVISIONS.map((div, index) => {
            const IconComponent = div.icon;
            return (
              <motion.div
                key={div.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative flex flex-col justify-between p-8 bg-white rounded-3xl border border-emerald-100/80 shadow-md hover:shadow-xl hover:border-[#3EB489]/30 transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  {/* Icon Block */}
                  <div className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${div.color} mb-6 transition-transform duration-300 group-hover:scale-110`}>
                    <IconComponent className="h-7 w-7" />
                  </div>

                  {/* Title */}
                  <h3 className={`text-xl font-bold text-slate-800 transition-colors duration-200 ${div.hoverColor}`}>
                    {div.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-4 text-sm text-slate-500 leading-relaxed">
                    {div.desc}
                  </p>

                  {/* Focus points tag-list */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {div.focus.map((f, i) => (
                      <span 
                        key={i} 
                        className="text-[11px] font-bold tracking-wide uppercase px-2.5 py-1 rounded-full bg-emerald-50 text-[#3EB489]"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action CTA */}
                <div className="mt-8 pt-6 border-t border-emerald-50/80">
                  <Link
                    href={`/products?division=${div.id}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#3EB489] hover:gap-3 transition-all"
                  >
                    <span>View Products in Division</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
