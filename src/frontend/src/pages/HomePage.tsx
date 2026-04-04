import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import Hero from "../components/dental/Hero";
import Services from "../components/dental/Services";
import About from "../components/dental/About";
import Testimonials from "../components/dental/Testimonials";

export default function HomePage() {
  const ctaRef = useRef<HTMLElement>(null);
  const { scrollYProgress: ctaProgress } = useScroll({
    target: ctaRef,
    offset: ["start end", "end start"],
  });
  const ctaY = useTransform(ctaProgress, [0, 1], ["8%", "-8%"]);

  return (
    <>
      <Hero />

      {/* Sticky info ribbon — reveals after hero */}
      <section className="relative z-20 -mt-1">
        <div
          className="py-6"
          style={{
            background: "linear-gradient(135deg, #0071e3 0%, #00a1e4 100%)",
          }}
        >
          <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-white font-medium text-lg text-center sm:text-left"
            >
              New patients receive a complimentary exam & cleaning.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Link
                to="/appointments"
                className="inline-flex items-center justify-center font-medium text-sm rounded-full px-6 py-2.5 bg-white text-[#0071e3] hover:bg-white/90 transition-all duration-200"
                data-ocid="home.ribbon.schedule.button"
              >
                Schedule Now
                <ArrowRight size={14} className="ml-1.5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <Services />
      <About />
      <Testimonials />

      {/* CTA Banner with parallax */}
      <section
        ref={ctaRef}
        className="py-32 relative overflow-hidden"
        style={{ background: "#000000" }}
      >
        {/* Parallax background */}
        <motion.div
          className="absolute inset-0"
          style={{ y: ctaY }}
        >
          <div
            className="absolute inset-0 w-full h-[120%]"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1629909615184-74f495363b67?q=80&w=2000&auto=format&fit=crop')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "rgba(0,0,0,0.7)" }}
          />
        </motion.div>

        {/* Ambient glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(0,113,227,0.15) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />

        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-4 text-white/40"
            >
              Trusted by 2,500+ Families
            </p>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-6">
              Ready for a
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Healthier Smile?
              </span>
            </h2>
            <p
              className="text-xl mb-12 max-w-lg mx-auto text-white/50"
            >
              Schedule your visit today — new patients always welcome.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/appointments"
                className="inline-flex items-center justify-center font-medium text-base rounded-full px-10 py-4 bg-white text-black hover:bg-white/90 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                data-ocid="home.book_appointment.button"
              >
                Book an Appointment
                <ArrowRight size={16} className="ml-2" />
              </Link>
              <p className="text-xs text-white/25">
                No waiting — confirm in 24 hours
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
