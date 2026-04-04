import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import BookingForm from "../components/dental/BookingForm";

export default function AppointmentsPage() {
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
          {/* Base mint gradient */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(circle at 50% 100%, rgba(48,209,88,0.08) 0%, rgba(52,199,89,0.03) 50%, transparent 100%)",
              opacity: glowOpacity,
            }}
          />
          
          {/* Soft Wave Pattern */}
          <motion.div 
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: "repeating-linear-gradient(45deg, #34c759 0px, #34c759 1px, transparent 1px, transparent 10px)",
              y: headerY,
            }}
          />

          {/* Calming floating orbs */}
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute -top-20 -left-20 w-[600px] h-[600px] bg-emerald-400/10 rounded-full blur-[120px]"
          />
          <motion.div
            animate={{
              scale: [1.1, 1, 1.1],
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
              duration: 16,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute -bottom-20 -right-20 w-[500px] h-[500px] bg-green-400/10 rounded-full blur-[100px]"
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
                className="text-xs font-bold uppercase tracking-[0.3em] mb-6 flex items-center gap-3 text-emerald-600"
              >
                <span className="w-12 h-[1px] bg-emerald-500/30" />
                EASY BOOKING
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
                Schedule
                <br />
                <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
                  Your Visit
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
                Take the first step toward a healthier smile. Quick, 
                secure booking with flexible timing options.
              </motion.p>
            </motion.div>

            {/* 3D Visual Container */}
            <motion.div
              className="relative aspect-square lg:aspect-auto h-[400px] lg:h-[600px] flex items-center justify-center pt-8 lg:pt-0"
              initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Ambient emerald glow */}
              <motion.div
                className="absolute inset-0 bg-emerald-400/5 rounded-full blur-[100px]"
                animate={{ scale: [1, 1.25, 1], opacity: [0.2, 0.45, 0.2] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              />
              
              {/* 3D Visual with slow rotation and floating animation */}
              <motion.div
                className="relative z-10 w-full h-full"
                animate={{ 
                  y: [-12, 12, -12],
                  rotate: [-1, 1, -1]
                }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              >
                <img
                  src="/assets/3d/appointments_3d.png"
                  alt="3D Scheduling Visual"
                  className="w-full h-full object-contain filter drop-shadow-[0_40px_60px_rgba(16,185,129,0.15)]"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="pb-32 bg-white relative z-10 -mt-10 lg:-mt-20">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="apple-card p-0 overflow-hidden shadow-apple-2xl border border-black/[0.03] rounded-[3rem]"
          >
            <BookingForm />
          </motion.div>
        </div>
      </section>

      {/* Insurance & info */}
      <section className="py-32 relative overflow-hidden" style={{ background: "#f5f5f7" }}>
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "radial-gradient(#000 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6" style={{ color: "#1d1d1f" }}>
              Important Information
            </h2>
            <p className="text-lg max-w-2xl mx-auto opacity-60 font-medium" style={{ color: "#1d1d1f" }}>
              Everything you need to know before your visit to ensure a 
              seamless and stress-free experience.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15,
                },
              },
            }}
          >
            {[
              {
                title: "Insurance Accepted",
                desc: "We accept most major dental plans including Delta Dental, Cigna, and Aetna to maximize your coverage.",
                icon: "shield",
              },
              {
                title: "Flexible Financing",
                desc: "No insurance? We offer 0% interest in-house payment plans and accept CareCredit for your convenience.",
                icon: "credit-card",
              },
              {
                title: "New Patient Special",
                desc: "Ask about our welcome bundle: a comprehensive exam, cleaning, and X-rays for only $99.",
                icon: "gift",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                variants={{
                  hidden: { opacity: 0, y: 30, scale: 0.95 },
                  visible: { 
                    opacity: 1, 
                    y: 0, 
                    scale: 1,
                    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
                  },
                }}
                className="apple-card p-10 group hover:shadow-apple-xl transition-all duration-500 bg-white border border-black/[0.02] relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-110" />
                <h3
                  className="font-bold text-2xl mb-4 group-hover:text-blue-600 transition-colors relative z-10"
                  style={{ color: "#1d1d1f" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-base leading-relaxed opacity-60 font-medium relative z-10"
                  style={{ color: "#1d1d1f" }}
                >
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
