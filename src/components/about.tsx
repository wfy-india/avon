"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Truck, Award, Globe } from "lucide-react";

export default function About() {
  const features = [
    {
      icon: ShieldCheck,
      title: "Quality Assurance",
      description: "Ensuring every pharmaceutical product meets high-quality standards.",
    },
    {
      icon: Truck,
      title: "Reliable Distribution",
      description: "Fast and efficient delivery network across multiple regions.",
    },
    {
      icon: Award,
      title: "Trusted Partner",
      description: "Committed to serving pharmacies, hospitals, and distributors.",
    },
    {
      icon: Globe,
      title: "Wide Network",
      description: "Extensive supply chain ensuring product availability.",
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center">
          <span className="text-sm font-bold uppercase tracking-[0.3em] text-teal-600">
            About Us
          </span>

          <h2 className="mt-4 text-4xl md:text-5xl font-black text-slate-900">
            AVON REMEDIES PRIVATE LIMITED
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg text-slate-600 leading-relaxed">
            AVON REMEDIES PRIVATE LIMITED is a trusted pharmaceutical wholesale and distribution company dedicated to delivering quality healthcare products, reliable logistics, and exceptional customer service.
          </p>
        </div>

        {/* Content */}
        <div className="mt-20 grid gap-12 lg:grid-cols-2 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img
              src="/main/aboutbg.png"
              alt="AVON Remedies"
              className="rounded-3xl shadow-xl object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-black text-slate-900">
              Delivering Healthcare With Trust &amp; Quality
            </h3>

            <p className="mt-6 text-slate-600 leading-relaxed">
              We specialize in supplying a wide range of pharmaceutical products, including tablets, capsules, syrups, injections, and healthcare solutions. Our goal is to bridge the gap between manufacturers and healthcare providers through dependable distribution services.
            </p>

            <p className="mt-4 text-slate-600 leading-relaxed">
              With a growing portfolio of 200+ products and a commitment to customer satisfaction, AVON REMEDIES PRIVATE LIMITED continues to build long-term partnerships across India.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-teal-50 p-5">
                <h4 className="text-3xl font-black text-teal-600">200+</h4>
                <p className="text-slate-600">Products</p>
              </div>

              <div className="rounded-2xl bg-teal-50 p-5">
                <h4 className="text-3xl font-black text-teal-600">500+</h4>
                <p className="text-slate-600">Business Partners</p>
              </div>

              <div className="rounded-2xl bg-teal-50 p-5">
                <h4 className="text-3xl font-black text-teal-600">50+</h4>
                <p className="text-slate-600">Cities Served</p>
              </div>

              <div className="rounded-2xl bg-teal-50 p-5">
                <h4 className="text-3xl font-black text-teal-600">1000+</h4>
                <p className="text-slate-600">Monthly Orders</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Features */}
        <div className="mt-24 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-3xl border border-slate-100 p-8 shadow-sm hover:shadow-xl transition-all"
              >
                <Icon className="h-12 w-12 text-teal-600" />
                <h3 className="mt-4 text-xl font-bold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-3 text-slate-600">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
