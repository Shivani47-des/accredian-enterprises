"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  BarChart3,
  Users,
  ShieldCheck,
  ArrowRight,
  BrainCircuit,
} from "lucide-react";

const solutions = [
  {
    title: "Corporate Upskilling",
    description:
      "Empower your workforce with structured learning programs curated by industry experts and top universities.",
    icon: GraduationCap,
  },
  {
    title: "Learning Analytics",
    description:
      "Track learner engagement, completion rates, and business outcomes with enterprise-grade dashboards.",
    icon: BarChart3,
  },
  {
    title: "Leadership Development",
    description:
      "Prepare future leaders with customized leadership journeys and mentorship programs.",
    icon: Users,
  },
  {
    title: "Compliance Training",
    description:
      "Deliver mandatory compliance programs with automated tracking and certification management.",
    icon: ShieldCheck,
  },
  {
    title: "AI-Powered Learning",
    description:
      "Personalized recommendations help every learner progress faster through adaptive learning paths.",
    icon: BrainCircuit,
  },
  {
    title: "Enterprise Support",
    description:
      "Dedicated onboarding, customer success, and technical support to ensure long-term success.",
    icon: ArrowRight,
  },
];

export default function Solutions() {
  return (
    <section
      id="solutions"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Enterprise Solutions
          </span>

          <h2 className="mt-6 text-4xl lg:text-5xl font-bold text-slate-900">
            Everything Your Organization Needs
          </h2>

          <p className="mt-6 text-lg text-slate-600 leading-8">
            A complete learning ecosystem that helps organizations
            upskill employees, improve engagement, and achieve measurable
            business outcomes.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {solutions.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -10,
                }}
                className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-2xl"
              >

                <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center group-hover:bg-blue-600 transition">

                  <Icon
                    size={30}
                    className="text-blue-600 group-hover:text-white transition"
                  />

                </div>

                <h3 className="mt-8 text-2xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-4 text-slate-600 leading-7">
                  {item.description}
                </p>

                <button
                  className="mt-8 flex items-center gap-2 font-semibold text-blue-600 group-hover:gap-4 transition-all"
                >
                  Learn More

                  <ArrowRight size={18} />

                </button>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}