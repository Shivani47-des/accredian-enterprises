"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What is Accredian Enterprise?",
    answer:
      "Accredian Enterprise is a workforce learning platform that helps organizations upskill employees through industry-aligned learning programs, analytics, and customized learning paths.",
  },
  {
    question: "Can learning programs be customized?",
    answer:
      "Yes. Programs can be tailored according to business goals, employee roles, and organizational skill requirements.",
  },
  {
    question: "How do you measure learning success?",
    answer:
      "Our analytics dashboard provides insights into learner engagement, completion rates, assessments, certifications, and overall business impact.",
  },
  {
    question: "Is the platform suitable for large enterprises?",
    answer:
      "Absolutely. The platform is designed to support organizations of all sizes with enterprise-grade security, scalability, and dedicated support.",
  },
  {
    question: "Do learners receive certificates?",
    answer:
      "Yes. Participants receive certificates after successfully completing eligible learning programs and assessments.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-24 bg-white"
    >
      <div className="max-w-4xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Frequently Asked Questions
          </span>

          <h2 className="mt-6 text-4xl lg:text-5xl font-bold text-slate-900">
            Got Questions?
          </h2>

          <p className="mt-5 text-lg text-slate-600 leading-8">
            Find answers to the most commonly asked questions about
            Accredian Enterprise learning solutions.
          </p>
        </motion.div>

        {/* Accordion */}

        <div className="mt-16 space-y-5">

          {faqs.map((faq, index) => {

            const isOpen = openIndex === index;

            return (

              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.08,
                }}
                viewport={{ once: true }}
                className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden"
              >

                <button
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  className="w-full flex justify-between items-center p-6 text-left hover:bg-slate-50 transition"
                >

                  <h3 className="font-semibold text-lg text-slate-900">
                    {faq.question}
                  </h3>

                  {isOpen ? (
                    <Minus className="text-blue-600" />
                  ) : (
                    <Plus className="text-blue-600" />
                  )}

                </button>

                <AnimatePresence>

                  {isOpen && (

                    <motion.div
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.3,
                      }}
                    >

                      <div className="px-6 pb-6 text-slate-600 leading-8">

                        {faq.answer}

                      </div>

                    </motion.div>

                  )}

                </AnimatePresence>

              </motion.div>

            );

          })}

        </div>

      </div>
    </section>
  );
}