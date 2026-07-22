"use client";

import { motion } from "framer-motion";
import {
  Search,
  ClipboardCheck,
  GraduationCap,
  BarChart3,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Understand Business Needs",
    description:
      "We collaborate with your team to understand organizational goals, skill gaps, and learning objectives.",
    icon: Search,
  },
  {
    number: "02",
    title: "Design Learning Journey",
    description:
      "Our experts curate personalized learning paths with university-backed programs and practical content.",
    icon: ClipboardCheck,
  },
  {
    number: "03",
    title: "Train & Upskill Teams",
    description:
      "Employees engage in interactive learning experiences, projects, assessments, and mentorship.",
    icon: GraduationCap,
  },
  {
    number: "04",
    title: "Measure Business Impact",
    description:
      "Track progress with real-time analytics, completion rates, and measurable business outcomes.",
    icon: BarChart3,
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="py-24 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Our Process
          </span>

          <h2 className="mt-6 text-4xl lg:text-5xl font-bold text-slate-900">
            How We Help Enterprises Succeed
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            From understanding your business goals to measuring long-term
            learning impact, we support every stage of your workforce
            transformation.
          </p>
        </motion.div>

        {/* Timeline */}

        <div className="relative mt-20">

          {/* Horizontal Line (Desktop) */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-1 bg-blue-100 rounded-full" />

          <div className="grid gap-10 lg:grid-cols-4">

            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: index * 0.12,
                  }}
                  viewport={{ once: true }}
                  whileHover={{
                    y: -8,
                  }}
                  className="relative"
                >
                  {/* Number Circle */}

                  <div className="relative z-10 mx-auto w-20 h-20 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-xl">

                    <Icon size={34} />

                  </div>

                  {/* Card */}

                  <div className="mt-8 rounded-3xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-2xl transition-all duration-300">

                    <span className="text-sm font-bold text-blue-600">
                      STEP {step.number}
                    </span>

                    <h3 className="mt-3 text-2xl font-bold text-slate-900">
                      {step.title}
                    </h3>

                    <p className="mt-4 text-slate-600 leading-7">
                      {step.description}
                    </p>

                  </div>

                </motion.div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}