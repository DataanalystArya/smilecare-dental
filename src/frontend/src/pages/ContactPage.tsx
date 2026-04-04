import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import Contact from "../components/dental/Contact";

export default function ContactPage() {
  const headerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: headerRef,
    offset: ["start start", "end start"],
  });

  const headerY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <>
      {/* Page header */}
      <section
        ref={headerRef}
        className="pt-40 pb-28 text-center relative overflow-hidden"
        style={{ background: "#ffffff" }}
      >
        {/* Animated Background Layers */}
        <div className="absolute inset-0 z-0">
          {/* Base indigo gradient */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(circle at 50% 100%, rgba(94,92,230,0.08) 0%, rgba(88,86,214,0.03) 50%, transparent 100%)",
              opacity: glowOpacity,
            }}
          />
          
          {/* Interconnected Dots Pattern */}
          <motion.div 
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: "radial-gradient(#5e5ce6 0.5px, transparent 0.5px)",
              backgroundSize: "24px 24px",
              y: headerY,
            }}
          />

          {/* Professional floating orbs */}
          <motion.div
            animate={{
              x: [0, -50, 0],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-indigo-400/10 rounded-full blur-[110px] -translate-y-1/2"
          />
          <motion.div
            animate={{
              x: [0, 50, 0],
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-slate-400/10 rounded-full blur-[90px] -translate-y-1/2"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center text-left">
            <motion.div
              style={{ y: headerY, opacity: headerOpacity }}
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0, x: -30 },
                visible: {
                  opacity: 1,
                  x: 0,
                  transition: {
                    staggerChildren: 0.1,
                    delayChildren: 0.3,
                  },
                },
              }}
            >
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: -20 },
                  visible: { 
                    opacity: 1, 
                    y: 0,
                    transition: { duration: 0.8, ease: "easeOut" }
                  }
                }}
                className="text-xs font-bold uppercase tracking-[0.3em] mb-6 flex items-center gap-3 text-indigo-600"
              >
                <span className="w-12 h-[1px] bg-indigo-500/30" />
                CONNECT
              </motion.div>
              
              <motion.h1
                variants={{
                  hidden: { opacity: 0, y: 30, scale: 0.95 },
                  visible: { 
                    opacity: 1, 
                    y: 0, 
                    scale: 1,
                    transition: { duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }
                  }
                }}
                className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-8 leading-[1.05]"
                style={{ color: "#1d1d1f" }}
              >
                Let&apos;s Start a
                <br />
                <span className="bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
                  Conversation
                </span>
              </motion.h1>
              
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { 
                    opacity: 1, 
                    y: 0,
                    transition: { duration: 1, ease: "easeOut" }
                  }
                }}
                className="text-xl sm:text-2xl leading-relaxed max-w-xl font-medium"
                style={{ color: "#86868b" }}
              >
                Have a question? We&apos;d love to hear from you. Reach out
                through any of the channels below.
              </motion.p>
            </motion.div>

            {/* 3D Visual Container */}
            <motion.div
              className="relative aspect-square lg:aspect-auto h-[400px] lg:h-[600px] flex items-center justify-center pt-8 lg:pt-0"
              initial={{ opacity: 0, scale: 0.8, rotateZ: -5 }}
              animate={{ opacity: 1, scale: 1, rotateZ: 0 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Ambient indigo glow */}
              <motion.div
                className="absolute inset-0 bg-indigo-400/5 rounded-full blur-[100px]"
                animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              />
              
              {/* 3D Visual with floating and pulsing animation */}
              <motion.div
                className="relative z-10 w-full h-full"
                animate={{ 
                  y: [-10, 10, -10],
                  scale: [1, 1.02, 1]
                }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <img
                  src="/assets/3d/contact_3d.png"
                  alt="3D Contact's Visual"
                  className="w-full h-full object-contain filter drop-shadow-[0_40px_60px_rgba(94,92,230,0.15)]"
                />
              </motion.div>
              
              {/* Floating bokeh particles (simulated) */}
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-4 h-4 bg-indigo-400/20 rounded-full blur-sm"
                  animate={{ 
                    x: [Math.random() * 200 - 100, Math.random() * 200 - 100],
                    y: [Math.random() * 200 - 100, Math.random() * 200 - 100],
                    opacity: [0.2, 0.5, 0.2]
                  }}
                  transition={{ duration: 5 + i, repeat: Infinity, ease: "linear" }}
                  style={{ 
                    left: `${30 + i * 20}%`,
                    top: `${40 + i * 15}%`
                  }}
                />
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <Contact />

      {/* Map embed section */}
      <section className="py-32 relative bg-white overflow-hidden">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div
              className="text-xs font-bold uppercase tracking-widest mb-4 px-4 py-1.5 bg-blue-50 text-blue-600 inline-block rounded-full"
            >
              Our Location
            </div>
            <h2
              className="text-4xl lg:text-5xl font-bold tracking-tight mb-4"
              style={{ color: "#1d1d1f" }}
            >
              Visit Our Clinic
            </h2>
            <p className="text-xl font-medium" style={{ color: "#86868b" }}>
              123 Main Street, Springfield, IL 62701
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 1,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="rounded-[3rem] overflow-hidden h-[450px] relative group shadow-apple-2xl border border-black/[0.03]"
            style={{
              background: "#f5f5f7",
            }}
          >
            {/* Decorative background grid */}
            <div
              className="absolute inset-0 pointer-events-none opacity-40"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)",
                backgroundSize: "60px 60px",
              }}
            />
            
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <motion.div 
                className="bg-white/80 backdrop-blur-2xl rounded-[2.5rem] px-12 py-12 text-center relative z-10 border border-white/50 shadow-apple-xl max-w-lg w-full"
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <div
                  className="font-bold text-3xl mb-3 tracking-tight"
                  style={{ color: "#1d1d1f" }}
                >
                  SmileCare Dental
                </div>
                <div
                  className="text-base mb-10 font-medium opacity-60"
                  style={{ color: "#1d1d1f" }}
                >
                  123 Main Street, Springfield, IL 62701
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="https://maps.google.com/?q=123+Main+St+Springfield+IL+62701"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="apple-btn apple-btn-primary px-8 py-4 shadow-xl hover:shadow-blue-500/20 active:scale-95 transition-all text-sm font-bold flex items-center justify-center gap-2"
                    data-ocid="contact.get_directions.button"
                  >
                    Open in Maps
                  </a>
                  <a
                    href="tel:+15551234567"
                    className="apple-btn apple-btn-secondary px-8 py-4 active:scale-95 transition-all text-sm font-bold flex items-center justify-center gap-2"
                  >
                    Call Us Now
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Ambient animated glow */}
            <motion.div 
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "radial-gradient(circle at 70% 30%, rgba(0,113,227,0.08) 0%, transparent 60%)"
              }}
            />
          </motion.div>
        </div>
      </section>
    </>
  );
}
