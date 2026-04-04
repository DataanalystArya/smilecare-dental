import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Shield, Clock, Star } from "lucide-react";
import { useRef } from "react";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "#000000" }}
    >
      {/* Parallax Background Image */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: bgY }}
      >
        <div
          className="absolute inset-0 w-full h-[130%]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=2000&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        {/* Dark overlay for text contrast */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.7) 100%)",
          }}
        />
      </motion.div>

      {/* Soft ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] pointer-events-none z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,113,227,0.08) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <motion.div
        className="max-w-6xl mx-auto px-6 w-full relative z-10 pt-32 pb-20"
        style={{ y: textY, opacity, scale }}
      >
        {/* Centered Content */}
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md text-white/90 text-xs font-semibold tracking-wide px-4 py-2 rounded-full mb-8 border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block animate-pulse" />
              Now Accepting New Patients
            </div>

            <h1
              className="text-5xl sm:text-7xl lg:text-[88px] font-bold leading-[1.02] tracking-tight mb-6 text-white"
            >
              Dentistry.
              <br />
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Redefined.
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: 0.2,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="text-xl lg:text-2xl leading-relaxed max-w-2xl mx-auto mb-12 text-white/60"
          >
            Experience world-class dental care with cutting-edge technology and
            a patient-first approach. Your smile deserves nothing less.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.4,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
          >
            <Link
              to="/appointments"
              className="inline-flex items-center justify-center font-medium text-base rounded-full px-8 py-4 bg-white text-black hover:bg-white/90 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              data-ocid="hero.schedule_visit.button"
            >
              Book Appointment
              <ArrowRight size={16} className="ml-2" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center font-medium text-base rounded-full px-8 py-4 bg-white/10 backdrop-blur-sm text-white border border-white/15 hover:bg-white/20 transition-all duration-200"
              data-ocid="hero.explore_services.button"
            >
              Explore Services
            </Link>
          </motion.div>

          {/* Feature Cards Row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.6,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto"
          >
            {[
              {
                icon: Shield,
                title: "2,500+",
                subtitle: "Happy Patients",
              },
              {
                icon: Clock,
                title: "15+",
                subtitle: "Years Experience",
              },
              {
                icon: Star,
                title: "4.9★",
                subtitle: "Patient Rating",
              },
            ].map((item, i) => (
              <motion.div
                key={item.subtitle}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.7 + i * 0.1,
                }}
                className="backdrop-blur-xl bg-white/8 border border-white/10 rounded-2xl px-6 py-5 flex items-center gap-4 hover:bg-white/12 transition-colors duration-300"
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/10 flex-shrink-0">
                  <item.icon size={18} className="text-white/70" />
                </div>
                <div className="text-left">
                  <div className="font-bold text-lg leading-none text-white">
                    {item.title}
                  </div>
                  <div className="text-xs font-medium mt-0.5 text-white/50">
                    {item.subtitle}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2">
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-white/50"
            animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
