import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import Services from "../components/dental/Services";

const additionalTreatments = [
  {
    title: "Root Canal Therapy",
    desc: "Gentle, effective treatment to save infected teeth and relieve pain — often completed in a single comfortable visit.",
  },
  {
    title: "Dental Crowns & Bridges",
    desc: "Restore damaged or missing teeth with natural-looking crowns and bridges custom-crafted for your smile.",
  },
  {
    title: "Veneers",
    desc: "Porcelain veneers that transform chipped, stained, or misshapen teeth into a picture-perfect smile.",
  },
  {
    title: "Night Guards",
    desc: "Custom-fitted night guards to protect your teeth from grinding and clenching while you sleep.",
  },
  {
    title: "Pediatric Dentistry",
    desc: "Friendly, gentle dental care for children of all ages, building healthy habits from the very first visit.",
  },
  {
    title: "Emergency Dental Care",
    desc: "Same-day appointments for dental emergencies. Don't wait — call us and we'll see you as soon as possible.",
  },
];

export default function ServicesPage() {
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
          {/* Base gradient */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(circle at 50% 100%, rgba(0,113,227,0.08) 0%, rgba(48,209,88,0.03) 50%, transparent 100%)",
              opacity: glowOpacity,
            }}
          />
          
          {/* Medical Grid Pattern */}
          <motion.div 
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage: `linear-gradient(#0071e3 1px, transparent 1px), linear-gradient(90deg, #0071e3 1px, transparent 1px)`,
              backgroundSize: "40px 40px",
              y: headerY,
            }}
          />

          {/* Floating light orbs */}
          <motion.div
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-[100px]"
          />
          <motion.div
            animate={{
              x: [0, -100, 0],
              y: [0, 50, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-emerald-400/5 rounded-full blur-[120px]"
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
                className="text-xs font-bold uppercase tracking-[0.3em] mb-6 flex items-center gap-3 text-blue-600"
              >
                <span className="w-12 h-[1px] bg-blue-500/30" />
                OUR EXPERTISE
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
                Dental
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                  Excellence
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
                Excellence in dentistry, tailored to your unique smile. 
                From routine care to advanced transformations.
              </motion.p>
            </motion.div>

            {/* 3D Visual Container */}
            <motion.div
              className="relative aspect-square lg:aspect-auto h-[400px] lg:h-[600px] flex items-center justify-center pt-8 lg:pt-0"
              initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Ambient light pulse */}
              <motion.div
                className="absolute inset-0 bg-blue-400/5 rounded-full blur-[100px]"
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />
              
              {/* 3D Visual with floating animation */}
              <motion.div
                className="relative z-10 w-full h-full"
                animate={{ y: [-15, 15, -15] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <img
                  src="/assets/3d/services_3d.png"
                  alt="3D Dental Scan Visual"
                  className="w-full h-full object-contain filter drop-shadow-[0_40px_60px_rgba(0,113,227,0.15)]"
                />
              </motion.div>
              
              {/* Scanning Light Line Effect */}
              <motion.div
                className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-transparent z-20 shadow-[0_0_20px_rgba(0,113,227,0.8)]"
                animate={{ y: [100, 500, 100] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      <Services />

      {/* Extended services list */}
      <section className="py-32 relative bg-white overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-50/50 rounded-full blur-3xl -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-50/50 rounded-full blur-3xl -ml-48 -mb-48" />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div
              className="text-xs font-bold uppercase tracking-widest mb-4 px-4 py-1.5 bg-blue-50 text-blue-600 inline-block rounded-full"
            >
              Full Spectrum Care
            </div>
            <h2
              className="text-4xl lg:text-5xl font-bold tracking-tight mb-6"
              style={{ color: "#1d1d1f" }}
            >
              Additional Specialized Treatments
            </h2>
            <p
              className="text-lg max-w-2xl mx-auto opacity-70"
              style={{ color: "#1d1d1f" }}
            >
              Beyond our primary services, we offer a full spectrum of dental
              care utilizing the latest clinical technology and techniques.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1,
                },
              },
            }}
          >
            {additionalTreatments.map((item) => (
              <motion.div
                key={item.title}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { 
                    opacity: 1, 
                    y: 0,
                    transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
                  },
                }}
                className="group p-10 rounded-[2rem] bg-white border border-black/[0.03] shadow-apple-sm hover:shadow-apple-xl transition-all duration-500 hover:-translate-y-2 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-0 bg-blue-500 transition-all duration-500 group-hover:h-full" />
                <h3
                  className="font-bold text-xl mb-4 transition-colors group-hover:text-blue-600"
                  style={{ color: "#1d1d1f" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-base leading-relaxed opacity-60 font-medium"
                  style={{ color: "#1d1d1f" }}
                >
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28" style={{ background: "#1d1d1f" }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 1,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-8">
              Start Your Journey to a<br />Beautiful Smile
            </h2>
            <p className="text-xl mb-12 max-w-2xl mx-auto font-medium" style={{ color: "#86868b" }}>
              Our expert team is ready to provide you with the world-class
              dental care you deserve. Book your consultation today.
            </p>
            <Link
              to="/appointments"
              className="apple-btn apple-btn-primary text-base px-12 py-5 hover:-translate-y-1 shadow-2xl hover:shadow-blue-500/20 transition-all active:scale-[0.98]"
              data-ocid="services.book_appointment.button"
            >
              Book an Appointment
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
