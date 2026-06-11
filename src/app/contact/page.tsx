"use client";

import React from "react";
import { PhoneCall, Mail, MapPin, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const whatsappLink = `https://wa.me/919121760899?text=${encodeURIComponent(
    "Hello AVON REMEDIES PRIVATE LIMITED,\nI have a bulk requirement or special inquiry. Please contact me."
  )}`;
  const mailLink = `mailto:avonremedies2022@gmail.com?subject=${encodeURIComponent(
    "Product Enquiry - AVON REMEDIES"
  )}&body=${encodeURIComponent(
    "Hello AVON REMEDIES PRIVATE LIMITED,\n\nI have a bulk requirement or special inquiry. Please contact me.\n\nName:\nPhone:\nMessage:"
  )}`;

  return (
    <div className="w-full min-h-screen bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block bg-[#3EB489]/10 text-[#3EB489] font-bold text-xs uppercase tracking-widest px-4 py-1.5 rounded-full mb-4"
          >
            Get In Touch
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight"
          >
            Contact <span className="text-[#3EB489]">AVON REMEDIES</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-lg text-slate-600"
          >
            We are here to help you coordinate your pharmaceutical bulk requirements, verify local stock availability, and configure safe delivery logistics.
          </motion.p>
        </div>

        {/* Contact Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="p-8 bg-white rounded-3xl border border-emerald-100/80 shadow-md"
            >
              {/* Bold Headline */}
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-tight">
                Want to order in large or couldn't find your need?
              </h2>
              <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                Connect directly with our support desk. We specialize in procurement sourcing and customized manufacturing runs for specific bulk pharmaceutical orders.
              </p>

              {/* Action Buttons */}
              <div className="mt-8 space-y-4">
                <a
                  href="tel:9121760899"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-50/20 hover:bg-[#3EB489]/5 border border-emerald-100/40 transition-colors group"
                  aria-label="Call AVON REMEDIES"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#3EB489]/10 text-[#3EB489] transition-colors group-hover:bg-[#3EB489] group-hover:text-white">
                    <PhoneCall className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 uppercase tracking-wider font-bold">Contact Us On</div>
                    <div className="text-sm sm:text-base font-extrabold text-slate-800">9121760899</div>
                  </div>
                </a>

                <a
                  href={mailLink}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-50/20 hover:bg-[#3EB489]/5 border border-emerald-100/40 transition-colors group"
                  aria-label="Email AVON REMEDIES"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#3EB489]/10 text-[#3EB489] transition-colors group-hover:bg-[#3EB489] group-hover:text-white">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 uppercase tracking-wider font-bold">Send Mail To</div>
                    <div className="text-sm sm:text-base font-extrabold text-slate-800">avonremedies2022@gmail.com</div>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-50/20 border border-emerald-100/40">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#3EB489]/10 text-[#3EB489]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 uppercase tracking-wider font-bold">Location Hub</div>
                    <div className="text-sm font-semibold text-slate-700">
                      Sai Nilayam, Nagole, Hyderabad, Telangana 500068
                    </div>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Action */}
              <div className="mt-8 pt-6 border-t border-emerald-50/80">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#3EB489] hover:bg-[#35a07a] py-3.5 text-sm font-semibold text-white shadow-md transition-colors"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Map Embed Column */}
          <div className="lg:col-span-7 w-full h-full">
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="w-full rounded-3xl overflow-hidden shadow-lg border border-emerald-100/80 bg-white p-3 h-[470px]"
            >
              <a href = "https://maps.app.goo.gl/nkvSgY46fHPaoXAR8">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.8122814528488!2d78.56468297509454!3d17.37276358351195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb9f32c12c2119%3A0xa708367306894b5b!2sSai%20Nilayam%2C%2014%2C%20Vijaya%20Gardens%20Colony%2C%20Shivani%20Nagar%20Colony%2C%20Vijaya%20Gardens%2C%20Nagole%2C%20Hyderabad%2C%20Telangana%20500068!5e0!3m2!1sen!2sin!4v1781091840996!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0, borderRadius: "1.25rem" }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
              </a>
            </motion.div>
          </div>

        </div>

      </div>
    </div>
  );
}
