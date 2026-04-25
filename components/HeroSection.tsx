"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]"
    >
      {/* Animated background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-3xl" />
      </div>

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(249,115,22,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating basketball icons */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[
          { x: "10%", y: "20%", size: "2.5rem", delay: 0 },
          { x: "85%", y: "15%", size: "1.5rem", delay: 0.5 },
          { x: "5%", y: "70%", size: "1.8rem", delay: 1 },
          { x: "90%", y: "65%", size: "2rem", delay: 0.3 },
          { x: "50%", y: "85%", size: "1.2rem", delay: 0.8 },
        ].map((ball, i) => (
          <motion.div
            key={i}
            className="absolute text-orange-500/20 select-none"
            style={{ left: ball.x, top: ball.y, fontSize: ball.size }}
            animate={{ y: [0, -15, 0] }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: ball.delay,
              ease: "easeInOut",
            }}
          >
            🏀
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 text-orange-400 text-sm font-medium px-4 py-1.5 rounded-full mb-8"
        >
          <span className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-pulse" />
          Youth Basketball Training Program
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight tracking-tight mb-6"
        >
          Train the{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
            Next Generation
          </span>
          <br />
          of Athletes
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Basketball training for young athletes focused on fundamentals,
          discipline, and confidence — coached by passionate student athletes
          who love the game.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#signup"
            className="bg-orange-500 hover:bg-orange-400 text-white font-bold px-8 py-4 rounded-full text-base transition-all duration-200 hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-1 w-full sm:w-auto text-center"
          >
            Sign Up Now
          </a>
          <a
            href="#programs"
            className="border border-white/20 hover:border-orange-500/50 hover:bg-orange-500/5 text-white font-semibold px-8 py-4 rounded-full text-base transition-all duration-200 w-full sm:w-auto text-center"
          >
            View Programs →
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto"
        >
          {[
            { value: "50+", label: "Athletes Trained" },
            { value: "Ages 6–14", label: "All Skill Levels" },
            { value: "Weekends", label: "Local Courts" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-orange-400">
                {stat.value}
              </div>
              <div className="text-xs text-white/40 mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
    </section>
  );
}
