"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "HR Director",
    company: "TechNova Solutions",
    review:
      "Accredian helped us upskill our workforce efficiently. The structured learning paths and analytics dashboard significantly improved employee engagement.",
  },
  {
    name: "Priya Mehta",
    role: "Learning & Development Manager",
    company: "FinEdge Pvt. Ltd.",
    review:
      "The enterprise learning platform made it easy to monitor progress and personalize learning journeys. The impact on productivity has been outstanding.",
  },
  {
    name: "Amit Verma",
    role: "Chief Technology Officer",
    company: "NextGen Systems",
    review:
      "From onboarding to advanced leadership programs, Accredian has become an essential partner in developing our teams.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 bg-gradient-to-b from-white to-slate-50"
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
            Testimonials
          </span>

          <h2 className="mt-6 text-4xl lg:text-5xl font-bold text-slate-900">
            Trusted by Learning Leaders
          </h2>

          <p className="mt-6 text-lg text-slate-600 leading-8">
            Hear what organizations have to say about their experience with
            Accredian Enterprise.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.12 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="rounded-3xl bg-white border border-slate-200 p-8 shadow-sm hover:shadow-2xl transition-all duration-300"
            >
              {/* Quote */}
              <div className="flex justify-between items-center">
                <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xl">
                  {item.name.charAt(0)}
                </div>

                <Quote className="text-blue-200" size={34} />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mt-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Review */}
              <p className="mt-6 text-slate-600 leading-8 italic">
  {item.review}
</p>

              {/* Footer */}
              <div className="mt-8 border-t pt-6">
                <h3 className="font-bold text-lg text-slate-900">
                  {item.name}
                </h3>

                <p className="text-sm text-slate-500">
                  {item.role}
                </p>

                <p className="text-sm font-medium text-blue-600 mt-1">
                  {item.company}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}