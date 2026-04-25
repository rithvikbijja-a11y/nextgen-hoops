"use client";

import { motion } from "framer-motion";

const programs = [
  {
    id: "beginner",
    badge: "Ages 6–10",
    title: "Rookie League",
    level: "Beginner",
    icon: "⭐",
    description:
      "Perfect for young players just starting out. We focus on making basketball fun while teaching the core skills every player needs to build on.",
    skills: [
      "Dribbling basics",
      "Passing & catching",
      "Shooting form",
      "Teamwork",
      "Rules of the game",
    ],
    schedule: "Saturdays 9:00–10:30 AM",
    groupSize: "6–8 players",
    price: "Free",
    highlight: false,
  },
  {
    id: "intermediate",
    badge: "Ages 11–14",
    title: "Elite Development",
    level: "Intermediate",
    icon: "🔥",
    description:
      "For players ready to take their game to the next level. We break down advanced concepts and build the physical and mental tools needed to compete.",
    skills: [
      "Advanced ball handling",
      "Shooting off the dribble",
      "Pick & roll",
      "Defensive positioning",
      "Game IQ & film",
    ],
    schedule: "Saturdays 11:00 AM–1:00 PM",
    groupSize: "6–8 players",
    price: "Free",
    highlight: true,
  },
  {
    id: "small-group",
    badge: "All Ages",
    title: "Small Group Training",
    level: "Both Levels",
    icon: "🎯",
    description:
      "Focused small-group sessions of 3–4 athletes for more personalized coaching, direct feedback, and rapid skill improvement.",
    skills: [
      "Personalized drills",
      "Position-specific skills",
      "1-on-1 feedback",
      "Custom workout plans",
    ],
    schedule: "Sunday afternoons",
    groupSize: "3–4 players",
    price: "Free",
    highlight: false,
  },
];

const details = [
  { icon: "📍", label: "Location", value: "Local community courts" },
  { icon: "📅", label: "Schedule", value: "Every weekend" },
  { icon: "👟", label: "What to bring", value: "Basketball, water, sneakers" },
  { icon: "💰", label: "Cost", value: "Completely free" },
];

export default function ProgramsSection() {
  return (
    <section
      id="programs"
      className="py-24 bg-[#0d0d0d] relative overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-orange-600/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-orange-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Training Programs
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-5">
            Find Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
              Program
            </span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Weekend sessions at local courts for all skill levels — completely
            free.
          </p>
        </motion.div>

        {/* Program Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {programs.map((prog, i) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl p-7 flex flex-col overflow-hidden transition-all duration-300 group ${
                prog.highlight
                  ? "bg-gradient-to-b from-orange-500/10 to-[#111111] border border-orange-500/30 hover:border-orange-500/50"
                  : "bg-[#111111] border border-white/5 hover:border-orange-500/20"
              }`}
            >
              {prog.highlight && (
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent" />
              )}

              {prog.highlight && (
                <span className="absolute top-4 right-4 bg-orange-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  Popular
                </span>
              )}

              <div className="text-3xl mb-4">{prog.icon}</div>

              <div className="mb-1">
                <span className="text-orange-400 text-xs font-semibold tracking-wide uppercase">
                  {prog.badge}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{prog.title}</h3>
              <span className="text-white/30 text-xs mb-4">{prog.level}</span>

              <p className="text-white/55 text-sm leading-relaxed mb-6 flex-1">
                {prog.description}
              </p>

              {/* Skills */}
              <ul className="space-y-2 mb-6">
                {prog.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2 text-sm text-white/70"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                    {skill}
                  </li>
                ))}
              </ul>

              {/* Meta */}
              <div className="border-t border-white/5 pt-4 mt-auto space-y-2">
                <div className="flex items-center gap-2 text-xs text-white/40">
                  <span>🗓</span> {prog.schedule}
                </div>
                <div className="flex items-center gap-2 text-xs text-white/40">
                  <span>👥</span> {prog.groupSize}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Session Details strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[#111111] border border-white/5 rounded-2xl p-6 grid sm:grid-cols-4 gap-6"
        >
          {details.map((d) => (
            <div key={d.label} className="flex items-center gap-3">
              <span className="text-xl">{d.icon}</span>
              <div>
                <p className="text-white/40 text-xs">{d.label}</p>
                <p className="text-white text-sm font-medium">{d.value}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
