"use client";

import { motion } from "framer-motion";

const contactItems = [
  {
    icon: "✉️",
    label: "Email Us",
    value: "nextgenhoops@gmail.com",
    href: "mailto:nextgenhoops@gmail.com",
    description: "Reach out anytime — we respond within 24 hours.",
  },
  {
    icon: "📸",
    label: "Follow on Instagram",
    value: "@nextgenhoops",
    href: "https://instagram.com/nextgenhoops",
    description: "See highlights, drills, and training content.",
  },
  {
    icon: "📍",
    label: "Location",
    value: "Local Community Courts",
    href: null,
    description: "We'll send the exact location after you sign up.",
  },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-24 bg-[#0d0d0d] relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-orange-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Get in Touch
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-5">
            Questions?{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
              We&apos;re Here
            </span>
          </h2>
          <p className="text-white/50 text-lg max-w-lg mx-auto">
            Don&apos;t hesitate to reach out — we&apos;d love to talk basketball
            and answer any questions.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid sm:grid-cols-3 gap-5 mb-14">
          {contactItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              {item.href ? (
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group block bg-[#111111] border border-white/5 hover:border-orange-500/30 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1"
                >
                  <ContactCard item={item} />
                </a>
              ) : (
                <div className="bg-[#111111] border border-white/5 rounded-2xl p-6">
                  <ContactCard item={item} />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* CTA Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-r from-orange-500/10 via-orange-500/5 to-transparent border border-orange-500/20 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3 className="text-xl font-bold text-white mb-1">
              Ready to start?
            </h3>
            <p className="text-white/50 text-sm">
              Sessions are free and spots are limited.
            </p>
          </div>
          <a
            href="#signup"
            className="shrink-0 bg-orange-500 hover:bg-orange-400 text-white font-bold px-8 py-3 rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-orange-500/30 hover:-translate-y-0.5 text-sm"
          >
            Sign Up Now
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function ContactCard({ item }: { item: (typeof contactItems)[number] }) {
  return (
    <>
      <div className="text-2xl mb-4">{item.icon}</div>
      <p className="text-white/40 text-xs font-medium tracking-wide uppercase mb-1">
        {item.label}
      </p>
      <p className="text-white font-semibold text-sm mb-2">{item.value}</p>
      <p className="text-white/40 text-xs leading-relaxed">{item.description}</p>
    </>
  );
}
