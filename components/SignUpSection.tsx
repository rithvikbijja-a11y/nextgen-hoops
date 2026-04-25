"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FormData {
  parentName: string;
  playerName: string;
  age: string;
  skillLevel: "beginner" | "intermediate" | "";
  phone: string;
  email: string;
}

const initialForm: FormData = {
  parentName: "",
  playerName: "",
  age: "",
  skillLevel: "",
  phone: "",
  email: "",
};

export default function SignUpSection() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed to send");
      setSubmitted(true);
      setForm(initialForm);
    } catch {
      setError("Something went wrong. Please try again or email us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="signup"
      className="py-24 bg-[#0a0a0a] relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-orange-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Get Started
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-5">
            Sign Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
              Athlete Up
            </span>
          </h2>
          <p className="text-white/50 text-lg">
            Spots fill up fast — reserve a spot for your player today.
          </p>
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#111111] border border-orange-500/30 rounded-2xl p-10 text-center"
          >
            <div className="text-5xl mb-4">🏀</div>
            <h3 className="text-2xl font-bold text-white mb-3">
              You&apos;re on the list!
            </h3>
            <p className="text-white/60 mb-6">
              Thanks for signing up. We&apos;ll reach out shortly with session
              details.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="text-orange-400 hover:text-orange-300 text-sm font-medium underline underline-offset-2 transition-colors"
            >
              Register another player
            </button>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="bg-[#111111] border border-white/5 rounded-2xl p-7 sm:p-9 space-y-5"
          >
            {/* Row 1 */}
            <div className="grid sm:grid-cols-2 gap-5">
              <Field
                label="Parent / Guardian Name"
                name="parentName"
                placeholder="Jane Smith"
                value={form.parentName}
                onChange={handleChange}
                required
              />
              <Field
                label="Player Name"
                name="playerName"
                placeholder="Alex Smith"
                value={form.playerName}
                onChange={handleChange}
                required
              />
            </div>

            {/* Row 2 */}
            <div className="grid sm:grid-cols-2 gap-5">
              <Field
                label="Player Age"
                name="age"
                type="number"
                placeholder="e.g. 10"
                value={form.age}
                onChange={handleChange}
                required
                min="6"
                max="14"
              />
              {/* Skill Level */}
              <div className="flex flex-col gap-1.5">
                <label className="text-white/60 text-sm font-medium">
                  Skill Level{" "}
                  <span className="text-orange-500">*</span>
                </label>
                <select
                  name="skillLevel"
                  value={form.skillLevel}
                  onChange={handleChange}
                  required
                  className="bg-[#1a1a1a] border border-white/10 text-white text-sm rounded-xl px-4 py-3 outline-none focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/30 transition-colors appearance-none cursor-pointer"
                >
                  <option value="" disabled>
                    Select level
                  </option>
                  <option value="beginner">Beginner (Ages 6–10)</option>
                  <option value="intermediate">Intermediate (Ages 11–14)</option>
                </select>
              </div>
            </div>

            {/* Row 3 */}
            <div className="grid sm:grid-cols-2 gap-5">
              <Field
                label="Phone Number"
                name="phone"
                type="tel"
                placeholder="(555) 000-0000"
                value={form.phone}
                onChange={handleChange}
                required
              />
              <Field
                label="Email Address"
                name="email"
                type="email"
                placeholder="you@email.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm text-center bg-red-500/10 border border-red-500/20 rounded-xl py-3 px-4">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-400 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl text-base transition-all duration-200 hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-0.5 mt-2"
            >
              {loading ? "Sending..." : "Sign Up — It's Free →"}
            </button>

            <p className="text-white/30 text-xs text-center">
              No payment required. We&apos;ll contact you to confirm your spot.
            </p>
          </motion.form>
        )}
      </div>
    </section>
  );
}

interface FieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  min?: string;
  max?: string;
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  required,
  min,
  max,
}: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-white/60 text-sm font-medium">
        {label} {required && <span className="text-orange-500">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        min={min}
        max={max}
        className={cn(
          "bg-[#1a1a1a] border border-white/10 text-white text-sm rounded-xl px-4 py-3",
          "placeholder:text-white/25 outline-none",
          "focus:border-orange-500/50 focus:ring-1 focus:ring-orange-500/30 transition-colors"
        )}
      />
    </div>
  );
}
