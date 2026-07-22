"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Landmark,
  BriefcaseBusiness,
  Factory,
  Globe,
  Cpu,
} from "lucide-react";

const companies = [
  {
    name: "Microsoft",
    icon: Building2,
  },
  {
    name: "Amazon",
    icon: Globe,
  },
  {
    name: "Infosys",
    icon: BriefcaseBusiness,
  },
  {
    name: "TCS",
    icon: Landmark,
  },
  {
    name: "Adobe",
    icon: Cpu,
  },
  {
    name: "Accenture",
    icon: Factory,
  },
];

export default function TrustedCompanies() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="uppercase tracking-[0.25em] text-sm font-semibold text-blue-600">
            Trusted Worldwide
          </p>

          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            Trusted by Leading Organizations
          </h2>

          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Helping enterprises build future-ready workforces through
            customized learning programs and measurable business impact.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">

          {companies.map((company, index) => {
            const Icon = company.icon;

            return (
              <motion.div
                key={company.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.08,
                  duration: 0.4,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="flex flex-col items-center">

                  <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center">

                    <Icon
                      size={28}
                      className="text-blue-600"
                    />

                  </div>

                  <h3 className="mt-5 font-semibold text-slate-800">
                    {company.name}
                  </h3>

                </div>
              </motion.div>
            );
          })}

        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-14 rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-center text-white"
        >
          <h3 className="text-3xl font-bold">
            500+ Enterprise Clients
          </h3>

          <p className="mt-3 text-blue-100">
            Across Technology, Finance, Healthcare, Retail,
            Manufacturing and Consulting industries.
          </p>
        </motion.div>

      </div>
    </section>
  );
}