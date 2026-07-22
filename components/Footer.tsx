"use client";

import Link from "next/link";
import {
  Globe,
  Mail,
  Phone,
  MapPin,
  ArrowUp,
} from "lucide-react";

const quickLinks = [
  { label: "Solutions", href: "#solutions" },
  { label: "Features", href: "#features" },
  { label: "Process", href: "#process" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* CTA */}
      <div className="max-w-7xl mx-auto px-6 pt-20">
        <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 p-10 text-center text-white shadow-2xl">
          <h2 className="text-4xl font-bold">
            Ready to Upskill Your Workforce?
          </h2>

          <p className="mt-5 max-w-2xl mx-auto text-blue-100 leading-8">
            Empower your teams with industry-leading learning programs,
            personalized learning paths, and measurable business outcomes.
          </p>

          <Link
            href="#contact"
            className="inline-block mt-8 rounded-xl bg-white px-8 py-4 font-semibold text-blue-600 hover:bg-slate-100 transition"
          >
            Book a Demo
          </Link>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-12 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <h2 className="text-3xl font-bold text-white">
            Accredian
          </h2>

          <p className="font-medium text-blue-400">
            Enterprise
          </p>

          <p className="mt-6 leading-7">
            Empowering organizations through scalable learning experiences,
            workforce upskilling, and enterprise transformation.
          </p>

          <div className="flex gap-4 mt-8">
            <a
              href="https://www.linkedin.com/in/shivani-singh-1a071128a/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition"
            >
              <Globe size={18} />
            </a>

            <a
              href="https://github.com/Shivani47-des"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition"
            >
              <Globe size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-5">
            Quick Links
          </h3>

          <div className="space-y-3">
            {quickLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="block hover:text-blue-400 transition"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-5">
            Contact
          </h3>

          <div className="space-y-4">
            <div className="flex gap-3">
              <Mail
                size={18}
                className="mt-1 text-blue-400"
              />
              <span>enterprise@example.com</span>
            </div>

            <div className="flex gap-3">
              <Phone
                size={18}
                className="mt-1 text-blue-400"
              />
              <span>+91 98765 43210</span>
            </div>

            <div className="flex gap-3">
              <MapPin
                size={18}
                className="mt-1 text-blue-400"
              />
              <span>India</span>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-5">
            Stay Updated
          </h3>

          <p className="leading-7">
            Get the latest enterprise learning insights and product updates.
          </p>

          <div className="mt-6 flex">
            <input
              type="email"
              placeholder="Email Address"
              className="flex-1 rounded-l-xl border border-slate-700 bg-slate-800 px-4 py-3 outline-none"
            />

            <button className="rounded-r-xl bg-blue-600 px-5 hover:bg-blue-700 transition">
              Join
            </button>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm">
            © 2026 Accredian Enterprise. Built for assessment purposes.
          </p>

          <button
            onClick={scrollToTop}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 transition hover:bg-blue-700"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
}