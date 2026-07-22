"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Users,
  GraduationCap,
  TrendingUp,
} from "lucide-react";

const stats = [
  {
    icon: Building2,
    value: "500+",
    label: "Enterprise Clients",
    description: "Trusted by organizations across multiple industries.",
  },
  {
    icon: Users,
    value: "50K+",
    label: "Professionals Trained",
    description: "Employees upskilled through tailored learning programs.",
  },
  {
    icon: GraduationCap,
    value: "1000+",
    label: "Expert Mentors",
    description: "Industry leaders and university partners delivering courses.",
  },
  {
    icon: TrendingUp,
    value: "95%",
    label: "Completion Rate",
    description: "Consistently high learner engagement and outcomes.",
  },
];

export default function Stats() {
  return (
    <section className="py-20 bg-slate-50" id="stats">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-blue-600 font-semibold uppercase tracking-[0.25em]">
            Our Impact
          </p>

          <h2 className="mt-4 text-4xl font-bold text-slate-900">
            Delivering Results That Matter
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-slate-600 leading-7">
            We partner with organizations to build future-ready teams through
            scalable learning experiences and measurable business outcomes.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.15,
                  duration: 0.5,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                }}
                className="rounded-3xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center">
                  <Icon className="text-blue-600" size={28} />
                </div>

                <h3 className="mt-6 text-4xl font-extrabold text-blue-600">
                  {item.value}
                </h3>

                <h4 className="mt-3 text-lg font-semibold text-slate-900">
                  {item.label}
                </h4>

                <p className="mt-3 text-slate-600 leading-7 text-sm">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}