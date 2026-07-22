"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  Building2,
  Loader2,
  CheckCircle2,
} from "lucide-react";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setSuccess("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setSuccess("We&apos;ll contact you shortly.");

        setForm({
          name: "",
          email: "",
          company: "",
          message: "",
        });
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="contact"
      className="py-24 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">

        {/* LEFT */}

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Contact Us
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Let&apos;s Build a Future-Ready Workforce
          </h2>

          <p className="mt-6 text-lg text-slate-600 leading-8">
            Speak with our enterprise learning experts to discover how
            Accredian can help your organization upskill employees and
            accelerate business growth.
          </p>

          <div className="mt-10 space-y-6">

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                <Mail className="text-blue-600" />
              </div>

              <div>
                <p className="font-semibold">
                  Email
                </p>

                <p className="text-slate-600">
                  enterprise@accredian.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">

              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                <Phone className="text-blue-600" />
              </div>

              <div>
                <p className="font-semibold">
                  Phone
                </p>

                <p className="text-slate-600">
                  +91 98765 43210
                </p>
              </div>

            </div>

            <div className="flex items-center gap-4">

              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                <Building2 className="text-blue-600" />
              </div>

              <div>
                <p className="font-semibold">
                  Office
                </p>

                <p className="text-slate-600">
                  Bengaluru, India
                </p>
              </div>

            </div>

          </div>

        </motion.div>

        {/* FORM */}

        <motion.form
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8"
        >

          <div className="grid gap-5">

            <input
              required
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              className="rounded-xl border p-4 outline-none focus:border-blue-600"
            />

            <input
              required
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              className="rounded-xl border p-4 outline-none focus:border-blue-600"
            />

            <input
              required
              name="company"
              placeholder="Company Name"
              value={form.company}
              onChange={handleChange}
              className="rounded-xl border p-4 outline-none focus:border-blue-600"
            />

            <textarea
              required
              rows={5}
              name="message"
              placeholder="Tell us about your learning requirements..."
              value={form.message}
              onChange={handleChange}
              className="rounded-xl border p-4 outline-none resize-none focus:border-blue-600"
            />

            <button
              disabled={loading}
              className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 font-semibold hover:shadow-xl transition flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Sending...
                </>
              ) : (
                "Request Demo"
              )}
            </button>

            {success && (
              <div className="flex items-center gap-2 text-green-600 font-medium">
                <CheckCircle2 size={20} />
                {success}
              </div>
            )}
          </div>

        </motion.form>

      </div>
    </section>
  );
}