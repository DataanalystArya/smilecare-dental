import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[72vh] flex items-center overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.43 0.07 194) 0%, oklch(0.56 0.08 205) 55%, oklch(0.72 0.06 215) 100%)",
      }}
    >
      {/* Subtle dot pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Radial glow behind heading */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: "0",
          top: "10%",
          width: "55%",
          height: "80%",
          background:
            "radial-gradient(ellipse at 30% 40%, oklch(0.75 0.08 194 / 0.22) 0%, transparent 65%)",
          zIndex: 1,
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0 items-center py-16 lg:py-0 relative z-10">
        {/* Left: Text */}
        <div className="flex flex-col gap-6 py-8 lg:py-20 lg:pr-10">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 bg-white/15 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full mb-5 border border-white/20">
              <span className="w-1.5 h-1.5 rounded-full bg-white inline-block" />
              Trusted Family Dentistry
            </div>
            <h1 className="font-display text-5xl sm:text-6xl xl:text-7xl font-bold text-white leading-tight">
              Your Smile Is{" "}
              <span className="relative inline-block">
                <span className="italic">Our Priority</span>
                {/* Wavy SVG underline */}
                <svg
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                  className="absolute -bottom-1 left-0 w-full"
                  style={{ height: "10px" }}
                  aria-hidden="true"
                >
                  <path
                    d="M0,6 C25,0 50,12 75,6 C100,0 125,12 150,6 C175,0 190,9 200,6"
                    fill="none"
                    stroke="oklch(0.64 0.14 52)"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="text-white/80 text-lg leading-relaxed max-w-lg"
          >
            Professional dental care for the whole family. We combine
            cutting-edge technology with a gentle, compassionate approach so
            every visit feels comfortable and stress-free.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <Button
              asChild
              className="bg-orange hover:bg-orange-dark text-white uppercase text-xs tracking-widest font-semibold px-7 py-5 shadow-lg"
              style={{ background: "oklch(0.64 0.14 52)" }}
              data-ocid="hero.schedule_visit.button"
            >
              <Link to="/appointments">Schedule a Visit</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-white/40 text-white bg-white/10 hover:bg-white/20 hover:text-white uppercase text-xs tracking-widest font-semibold px-7 py-5 backdrop-blur-sm"
              data-ocid="hero.explore_services.button"
            >
              <Link to="/services">Explore Services</Link>
            </Button>
          </motion.div>

          {/* Stat pill badges */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            {[
              { value: "2,500+", label: "Happy Patients" },
              { value: "15+", label: "Years Experience" },
              { value: "4.9\u2605", label: "Patient Rating" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="inline-flex items-center gap-2.5 bg-white/15 border border-white/20 backdrop-blur-sm rounded-full px-4 py-2"
              >
                <span className="font-display font-bold text-white text-base">
                  {stat.value}
                </span>
                <span className="text-white/70 text-xs">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right: Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative hidden lg:block h-[70vh] min-h-[440px]"
        >
          <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.25)]">
            <img
              src="/assets/generated/hero-dentist.dim_900x600.jpg"
              alt="Modern dental clinic interior"
              className="w-full h-full object-cover"
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-teal/20 to-transparent" />
          </div>
          {/* Floating badge */}
          <div className="absolute -left-8 top-1/3 bg-white rounded-2xl shadow-[0_8px_40px_rgba(31,95,102,0.18)] px-4 py-3 flex items-center gap-3">
            <div className="w-10 h-10 bg-teal-muted rounded-full flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-5 h-5 text-teal"
                role="img"
                aria-label="Verified certification badge"
              >
                <path
                  d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <div className="font-semibold text-sm text-foreground">
                Certified Dentists
              </div>
              <div className="text-xs text-muted-foreground">
                ADA Accredited Practice
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Curved bottom edge */}
      <div className="absolute bottom-0 left-0 right-0 z-10 overflow-hidden leading-none">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          className="block w-full h-14"
          aria-hidden="true"
        >
          <path
            d="M0,56 L0,28 Q360,0 720,28 Q1080,56 1440,28 L1440,56 Z"
            fill="oklch(0.97 0.007 214)"
          />
        </svg>
      </div>
    </section>
  );
}
