import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import About from "../components/dental/About";

const teamMembers = [
  {
    name: "Dr. Sarah Mitchell",
    role: "Lead Dentist & Founder",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80&auto=format&fit=crop",
    bio: "DDS, University of Illinois. 15+ years transforming smiles with a gentle, patient-first approach.",
  },
  {
    name: "Dr. James Rivera",
    role: "Orthodontist",
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=80&auto=format&fit=crop",
    bio: "Specializing in Invisalign and traditional braces. Certified Invisalign provider with 10+ years of experience.",
  },
  {
    name: "Nurse Linda Park",
    role: "Dental Hygienist",
    image:
      "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=400&q=80&auto=format&fit=crop",
    bio: "RDH with a passion for preventive care. Patients love her gentle touch and thorough cleanings.",
  },
];

export default function AboutPage() {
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
          {/* Base warm gradient */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: "radial-gradient(circle at 50% 100%, rgba(255,159,10,0.08) 0%, rgba(255,214,10,0.03) 50%, transparent 100%)",
              opacity: glowOpacity,
            }}
          />
          
          {/* Organic Floating Pattern */}
          <motion.div 
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: "radial-gradient(circle at 10px 10px, #ff9f0a 1px, transparent 0)",
              backgroundSize: "32px 32px",
              y: headerY,
            }}
          />

          {/* Warm floating orbs */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.1, 0.2, 0.1],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-orange-400/10 rounded-full blur-[120px]"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-yellow-400/10 rounded-full blur-[100px]"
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
                className="text-xs font-bold uppercase tracking-[0.3em] mb-6 flex items-center gap-3 text-orange-600"
              >
                <span className="w-12 h-[1px] bg-orange-500/30" />
                OUR LEGACY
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
                The
                <br />
                <span className="bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent">
                  SmileCare Story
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
                Dedicated professionals combining clinical excellence 
                with a warm, personal touch for your entire family.
              </motion.p>
            </motion.div>

            {/* 3D Visual Container */}
            <motion.div
              className="relative aspect-square lg:aspect-auto h-[400px] lg:h-[600px] flex items-center justify-center pt-8 lg:pt-0"
              initial={{ opacity: 0, scale: 0.8, rotateX: -10 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Ambient warm glow */}
              <motion.div
                className="absolute inset-0 bg-orange-400/5 rounded-full blur-[100px]"
                animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
              />
              
              {/* 3D Visual with organic floating animation */}
              <motion.div
                className="relative z-10 w-full h-full"
                animate={{ 
                  y: [-20, 20, -20],
                  rotate: [-2, 2, -2]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              >
                <img
                  src="/assets/3d/about_3d.png"
                  alt="3D Heritage Visual"
                  className="w-full h-full object-contain filter drop-shadow-[0_45px_70px_rgba(255,159,10,0.2)]"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      <About />

      {/* Team section */}
      <section className="py-32 relative bg-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div
              className="text-xs font-bold uppercase tracking-widest mb-4 px-4 py-1.5 bg-blue-50 text-blue-600 inline-block rounded-full"
            >
              Our Foundation
            </div>
            <h2
              className="text-4xl lg:text-5xl font-bold tracking-tight mb-6"
              style={{ color: "#1d1d1f" }}
            >
              The Experts Behind Your Smile
            </h2>
            <p
              className="text-lg max-w-2xl mx-auto opacity-70"
              style={{ color: "#1d1d1f" }}
            >
              Each member of our team is highly trained and committed to 
              making your dental experience as pleasant as possible.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-10"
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
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.name}
                variants={{
                  hidden: { opacity: 0, y: 40, scale: 0.95 },
                  visible: { 
                    opacity: 1, 
                    y: 0, 
                    scale: 1,
                    transition: { duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }
                  },
                }}
                className="apple-card p-0 overflow-hidden group hover:shadow-apple-2xl transition-all duration-700 rounded-[2.5rem] bg-white border border-black/[0.03]"
                data-ocid={`about.team.item.${i + 1}`}
              >
                <div className="aspect-[4/5] overflow-hidden relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-60" />
                </div>
                <div className="p-8 text-center relative">
                  <h3
                    className="font-bold text-2xl mb-1 group-hover:text-blue-600 transition-colors"
                    style={{ color: "#1d1d1f" }}
                  >
                    {member.name}
                  </h3>
                  <p
                    className="text-xs font-bold uppercase tracking-[0.2em] mb-4"
                    style={{ color: "#0071e3" }}
                  >
                    {member.role}
                  </p>
                  <p className="text-base leading-relaxed opacity-60 font-medium" style={{ color: "#1d1d1f" }}>
                    {member.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Values section */}
      <section className="py-32 relative overflow-hidden" style={{ background: "#f5f5f7" }}>
        <div className="absolute top-1/2 left-0 w-[800px] h-[800px] bg-blue-100/30 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              <div
                className="text-xs font-bold uppercase tracking-[0.3em] mb-6 flex items-center gap-3"
                style={{ color: "#0071e3" }}
              >
                <motion.span 
                  initial={{ width: 0 }}
                  whileInView={{ width: 32 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-[1px] bg-blue-500" 
                />
                Our Philosophy
              </div>
              <h2
                className="text-4xl lg:text-5xl font-bold tracking-tight mb-10 leading-tight"
                style={{ color: "#1d1d1f" }}
              >
                Why Springfield Families<br />Trust Us Since 2009
              </h2>
              <div className="flex flex-col gap-10">
                {[
                  {
                    title: "Patient-First Care",
                    desc: "We listen before we treat. Your comfort and concerns always come first in every decision.",
                  },
                  {
                    title: "Modern Clinical Tech",
                    desc: "Digital X-rays, same-day crowns, and advanced sterilization for safer, faster results.",
                  },
                  {
                    title: "Transparent Communication",
                    desc: "Plain language explanations and upfront pricing maps so there are never any surprises.",
                  },
                  {
                    title: "Lifelong Relationships",
                    desc: "We take pride in treating multiple generations of Springfield families over the years.",
                  },
                ].map((val, idx) => (
                  <motion.div 
                    key={val.title} 
                    className="flex gap-6 items-start"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 + idx * 0.15 }}
                  >
                    <div
                      className="w-14 h-14 rounded-[1.25rem] bg-white shadow-apple-sm flex-shrink-0 flex items-center justify-center transition-transform hover:rotate-12"
                    >
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ background: "#0071e3" }}
                      />
                    </div>
                    <div>
                      <h4
                        className="font-bold text-xl mb-2"
                        style={{ color: "#1d1d1f" }}
                      >
                        {val.title}
                      </h4>
                      <p
                        className="text-base leading-relaxed opacity-60 font-medium"
                        style={{ color: "#1d1d1f" }}
                      >
                        {val.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <div className="grid grid-cols-2 gap-6 lg:gap-8">
              {[
                { value: "3.5k+", label: "Successful Visits" },
                { value: "15+", label: "Years Exp." },
                { value: "99%", label: "Satisfaction" },
                { value: "12+", label: "Staff Experts" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  whileHover={{ y: -8, scale: 1.02 }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.1 + i * 0.1, type: "spring", stiffness: 100 }}
                  className="apple-card p-10 text-center bg-white rounded-[2rem] shadow-apple-sm hover:shadow-apple-xl transition-all duration-500 border border-black/[0.02]"
                >
                  <div
                    className="font-bold text-4xl lg:text-5xl mb-2 tracking-tighter"
                    style={{ color: "#0071e3" }}
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-xs font-bold uppercase tracking-widest opacity-40"
                    style={{ color: "#1d1d1f" }}
                  >
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 relative overflow-hidden" style={{ background: "#1d1d1f" }}>
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl sm:text-6xl font-bold tracking-tight text-white mb-8">
              Experience the Diffrence
            </h2>
            <p className="text-xl mb-12 max-w-2xl mx-auto font-medium" style={{ color: "#86868b" }}>
              Join the thousands of happy patients who trust us with their 
              oral health and aesthetic goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                to="/appointments"
                className="apple-btn apple-btn-primary text-base px-12 py-5 hover:-translate-y-1 shadow-2xl hover:shadow-blue-500/20 transition-all active:scale-[0.98]"
                data-ocid="about.cta.book_appointment.button"
              >
                Schedule First Visit
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
