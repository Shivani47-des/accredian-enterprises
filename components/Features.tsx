"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  BarChart3,
  ShieldCheck,
  Users,
  BrainCircuit,
  Clock3,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    title: "Personalized Learning",
    description:
      "AI-driven recommendations help every employee follow a learning path tailored to their role and career goals.",
    icon: BrainCircuit,
    color: "from-blue-500 to-indigo-600",
  },
  {
    title: "Interactive Courses",
    description:
      "Engaging video lectures, quizzes, assignments, and real-world projects keep learners motivated.",
    icon: BookOpen,
    color: "from-cyan-500 to-sky-600",
  },
  {
    title: "Advanced Analytics",
    description:
      "Track progress, completion rates, learner engagement, and business impact with powerful dashboards.",
    icon: BarChart3,
    color: "from-green-500 to-emerald-600",
  },
  {
    title: "Enterprise Security",
    description:
      "Industry-standard security, role-based access, and compliance support keep your data protected.",
    icon: ShieldCheck,
    color: "from-violet-500 to-purple-600",
  },
  {
    title: "Collaborative Learning",
    description:
      "Encourage peer learning through discussion forums, mentoring, and team-based learning experiences.",
    icon: Users,
    color: "from-orange-500 to-red-500",
  },
  {
    title: "Flexible Scheduling",
    description:
      "Employees can learn anytime, anywhere with self-paced modules and instructor-led sessions.",
    icon: Clock3,
    color: "from-pink-500 to-rose-600",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="py-24 bg-gradient-to-b from-slate-50 to-white"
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
            Why Choose Accredian
          </span>

          <h2 className="mt-6 text-4xl lg:text-5xl font-bold text-slate-900">
            Powerful Features for Modern Enterprises
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Everything you need to train, monitor, and empower your workforce
            through a scalable enterprise learning platform.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.08,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                }}
                className="group relative overflow-hidden rounded-3xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-2xl transition-all duration-300"
              >
                {/* Gradient Background */}

                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${feature.color}`}
                />

                {/* Icon */}

                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center shadow-lg`}
                >
                  <Icon
                    size={30}
                    className="text-white"
                  />
                </div>

                {/* Content */}

                <h3 className="mt-8 text-2xl font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {feature.description}
                </p>

                <button className="mt-8 flex items-center gap-2 font-semibold text-blue-600 group-hover:gap-4 transition-all">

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