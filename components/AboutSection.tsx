"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const coaches = [
  {
    name: "Rithvik Bijja",
    role: "Head Coach & Co-Founder",
    grade: "High School Student Athlete",
    bio: "Played basketball at South Forsyth High School for 2 years and brings many years of basketball experience to every session. Rithvik is passionate about mentoring young athletes and helping them build the fundamentals that shaped his own game.",
    specialties: ["Ball Handling", "Court Vision", "Team Play"],
    photo: "/rithvik.jpg",
    accentColor: "from-orange-500 to-orange-600",
  },
  {
    name: "Shubham Zala",
    role: "Assistant Coach & Co-Founder",
    grade: "High School Student Athlete",
    bio: "A dedicated player who believes in the power of discipline and hard work. Shubham focuses on building the mental toughness and defensive instincts that turn good players into great ones.",
    specialties: ["Shooting Form", "Defense", "Mental Toughness"],
    photo: null,
    accentColor: "from-orange-600 to-amber-600",
  },
];

const values = [
  {
    icon: "🎯",
    title: "Fundamentals First",
    desc: "Every great player starts with the basics. We make sure every athlete builds a strong foundation before advancing.",
  },
  {
    icon: "💪",
    title: "Discipline & Work Ethic",
    desc: "We teach more than basketball — we instill the habits and mindset that lead to success on and off the court.",
  },
  {
    icon: "⭐",
    title: "Confidence Building",
    desc: "We create a positive, encouraging environment where every athlete feels valued and empowered to grow.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Section accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-orange-500/30" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-orange-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Meet the Coaches
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-5">
            Coaches Who{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
              Care
            </span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Two high school athletes who believe mentorship and the love of the
            game go hand in hand.
          </p>
        </motion.div>

        {/* Coach Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {coaches.map((coach, i) => (
            <motion.div
              key={coach.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group relative bg-[#111111] border border-white/5 rounded-2xl p-7 overflow-hidden hover:border-orange-500/20 transition-all duration-300"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-orange-500/0 group-hover:from-orange-500/5 group-hover:to-transparent transition-all duration-500 rounded-2xl" />

              <div className="relative z-10">
                {/* Avatar */}
                {coach.photo ? (
                  <div className="w-16 h-16 rounded-2xl overflow-hidden mb-5 shadow-lg ring-2 ring-orange-500/30">
                    <Image
                      src={coach.photo}
                      alt={coach.name}
                      width={64}
                      height={64}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${coach.accentColor} flex items-center justify-center text-2xl mb-5 shadow-lg`}
                  >
                    ⛹️
                  </div>
                )}

                {/* Info */}
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-white mb-1">
                    {coach.name}
                  </h3>
                  <p className="text-orange-400 text-sm font-medium">
                    {coach.role}
                  </p>
                  <p className="text-white/40 text-xs mt-0.5">{coach.grade}</p>
                </div>

                <p className="text-white/60 text-sm leading-relaxed mb-5">
                  {coach.bio}
                </p>

                {/* Specialties */}
                <div className="flex flex-wrap gap-2">
                  {coach.specialties.map((s) => (
                    <span
                      key={s}
                      className="bg-orange-500/10 border border-orange-500/20 text-orange-300 text-xs font-medium px-3 py-1 rounded-full"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid sm:grid-cols-3 gap-6"
        >
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="bg-[#111111] border border-white/5 rounded-2xl p-6 text-center hover:border-orange-500/20 transition-all duration-300"
            >
              <div className="text-3xl mb-3">{v.icon}</div>
              <h4 className="text-white font-semibold mb-2">{v.title}</h4>
              <p className="text-white/50 text-sm leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
