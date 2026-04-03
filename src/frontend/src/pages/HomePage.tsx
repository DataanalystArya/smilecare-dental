import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import Hero from "../components/dental/Hero";
import Testimonials from "../components/dental/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Testimonials />
      {/* CTA Banner */}
      <section className="py-20 relative overflow-hidden">
        {/* Layered gradient background */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.38 0.08 194) 0%, oklch(0.50 0.09 205) 50%, oklch(0.60 0.07 215) 100%)",
          }}
        />
        {/* Subtle dot pattern */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Large decorative arc */}
        <div
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full pointer-events-none"
          aria-hidden="true"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        />
        <div
          className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full pointer-events-none"
          aria-hidden="true"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <motion.div
            className="flex flex-col md:flex-row items-center justify-between gap-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <p className="text-white/60 text-xs font-bold uppercase tracking-[0.2em] mb-2">
                Trusted by 2,500+ Families
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3">
                Ready for a Healthier Smile?
              </h2>
              <p className="text-white/75 text-lg">
                Schedule your visit today &mdash; new patients always welcome.
              </p>
            </div>
            <div className="flex flex-col items-center gap-3 flex-shrink-0">
              <Link
                to="/appointments"
                className="inline-flex items-center justify-center bg-white text-teal hover:bg-white/90 border border-white/20 uppercase text-xs tracking-widest font-bold px-10 py-4 rounded-full transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 duration-200"
                data-ocid="home.book_appointment.button"
              >
                Book an Appointment
              </Link>
              <p className="text-white/50 text-xs">
                No waiting — confirm in 24 hours
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
