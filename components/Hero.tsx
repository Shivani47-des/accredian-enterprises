"use client";

import Button from "./Button";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Users, GraduationCap, Award } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-slate-50 pt-28 pb-20">

      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-200/30 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT */}

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Badge */}

          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-5 py-2 text-blue-700 font-medium shadow-sm">

            🚀 Trusted by 500+ Companies

          </div>

          {/* Heading */}

          <h1 className="mt-8 text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900">

            Transform Your Workforce Into{" "}

            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Future Leaders
            </span>

          </h1>

          {/* Paragraph */}

          <p className="mt-8 text-lg leading-8 text-slate-600 max-w-xl">

            Empower your employees with industry-recognized learning
            programs, measurable outcomes, and enterprise-grade analytics
            designed to accelerate organizational growth.

          </p>

          {/* Buttons */}

          <div className="mt-10 flex flex-col sm:flex-row gap-4">

            <Button>
              Talk to an Expert
            </Button>

            <button className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-3 font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-blue-600 hover:text-blue-600 hover:shadow-lg">

              Learn More

              <ArrowRight size={18} />

            </button>

          </div>

          {/* Stats */}

          <div className="mt-12 grid grid-cols-3 gap-6">

            <div>

              <h3 className="text-3xl font-bold text-blue-600">
                500+
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Enterprise Clients
              </p>

            </div>

            <div>

              <h3 className="text-3xl font-bold text-blue-600">
                50K+
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Professionals Trained
              </p>

            </div>

            <div>

              <h3 className="text-3xl font-bold text-blue-600">
                95%
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Success Rate
              </p>

            </div>

          </div>
        </motion.div>

        {/* RIGHT */}

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center"
        >

          {/* Main Image */}

          <div className="relative">

            <Image
              src="/images/hero.jpg"
              alt="Enterprise Learning"
              width={600}
              height={500}
              priority
              className="rounded-3xl shadow-2xl border border-white"
            />

            {/* Floating Card 1 */}

            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
              className="absolute -top-8 -left-8 rounded-2xl bg-white p-4 shadow-xl"
            >

              <div className="flex items-center gap-3">

                <Users className="text-blue-600" />

                <div>

                  <h4 className="font-bold">
                    12,500+
                  </h4>

                  <p className="text-xs text-gray-500">
                    Active Learners
                  </p>

                </div>

              </div>

            </motion.div>

            {/* Floating Card 2 */}

            <motion.div
              animate={{ y: [8, -8, 8] }}
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
              className="absolute -bottom-8 -right-8 rounded-2xl bg-white p-4 shadow-xl"
            >

              <div className="flex items-center gap-3">

                <Award className="text-green-600" />

                <div>

                  <h4 className="font-bold">
                    95%
                  </h4>

                  <p className="text-xs text-gray-500">
                    Completion Rate
                  </p>

                </div>

              </div>

            </motion.div>

            {/* Floating Card 3 */}

            <motion.div
              animate={{ x: [-5, 5, -5] }}
              transition={{
                repeat: Infinity,
                duration: 5,
              }}
              className="absolute top-1/2 -left-14 hidden lg:block rounded-2xl bg-white p-4 shadow-xl"
            >

              <div className="flex items-center gap-3">

                <GraduationCap className="text-indigo-600" />

                <div>

                  <h4 className="font-bold">
                    AI Powered
                  </h4>

                  <p className="text-xs text-gray-500">
                    Learning Paths
                  </p>

                </div>

              </div>

            </motion.div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}