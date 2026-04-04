import { Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const specialties = [
  "Cosmetic & Restorative Dentistry",
  "Pediatric & Family Dentistry",
  "Orthodontics & Invisalign",
  "Dental Implants & Oral Surgery",
  "Emergency Dental Care",
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  // More subtle scroll-linked movement for a premium feel
  const contentOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section 
      ref={sectionRef} 
      id="about" 
      className="py-28 relative overflow-hidden" 
      style={{ background: "#ffffff" }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image - Slides in from Left */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ 
              duration: 1.2, 
              ease: [0.25, 0.46, 0.45, 0.94] 
            }}
            className="relative"
            style={{ y: imageY }}
          >
            <div className="rounded-3xl overflow-hidden shadow-apple-xl ring-1 ring-black/5">
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop"
                alt="Dr. Sarah Mitchell"
                className="w-full aspect-[4/5] object-cover transition-transform duration-1000 hover:scale-[1.04]"
              />
            </div>

            {/* Experience badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.8, 
                delay: 0.6,
                type: "spring",
                stiffness: 100 
              }}
              className="absolute -bottom-6 -right-4 lg:-right-8 z-10"
            >
              <div
                className="backdrop-blur-xl bg-white/90 border border-white/40 rounded-2xl px-6 py-4 text-center shadow-apple-lg"
              >
                <div
                  className="font-bold text-4xl leading-none"
                  style={{ color: "#0071e3" }}
                >
                  15+
                </div>
                <div
                  className="text-xs font-semibold uppercase tracking-wider mt-1"
                  style={{ color: "#86868b" }}
                >
                  Years of
                  <br />
                  Experience
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text - Slides in from Right */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ 
              duration: 1.2, 
              ease: [0.25, 0.46, 0.45, 0.94],
              delay: 0.2
            }}
            className="flex flex-col gap-8"
          >
            <div>
              <div
                className="text-xs font-semibold uppercase tracking-widest mb-4 flex items-center gap-2"
                style={{ color: "#0071e3" }}
              >
                <motion.span 
                  initial={{ width: 0 }}
                  whileInView={{ width: 24 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="h-[1px] bg-[#0071e3]"
                />
                About the Doctor
              </div>
              <h2
                className="text-4xl lg:text-5xl font-bold tracking-tight mb-6"
                style={{ color: "#1d1d1f" }}
              >
                Meet Dr. Sarah Mitchell
              </h2>
              <div className="space-y-4">
                <p
                  className="text-lg leading-relaxed"
                  style={{ color: "#86868b" }}
                >
                  Dr. Sarah Mitchell has been dedicated to transforming smiles and
                  improving lives for over 15 years. A graduate of the University
                  of Illinois College of Dentistry, she completed advanced
                  training in cosmetic and restorative dentistry at the
                  prestigious Pankey Institute.
                </p>
                <p
                  className="text-lg leading-relaxed"
                  style={{ color: "#86868b" }}
                >
                  Dr. Mitchell's gentle, patient-centered approach has made her a
                  trusted name in Springfield. She believes every patient deserves
                  a healthy, beautiful smile.
                </p>
              </div>
            </div>

            <div>
              <h4
                className="font-semibold text-sm uppercase tracking-wider mb-5 flex items-center gap-2"
                style={{ color: "#1d1d1f" }}
              >
                Areas of Expertise
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {specialties.map((item, i) => (
                  <motion.li
                    key={item}
                    className="flex items-center gap-3 p-1"
                    initial={{ opacity: 0, scale: 0.95, x: 20 }}
                    whileInView={{ opacity: 1, scale: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.5, 
                      delay: 0.5 + i * 0.1,
                      ease: "easeOut"
                    }}
                  >
                    <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2
                        size={14}
                        style={{ color: "#0071e3" }}
                      />
                    </div>
                    <span
                      className="text-[15px] font-medium"
                      style={{ color: "#1d1d1f" }}
                    >
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <Link
                to="/appointments"
                className="apple-btn apple-btn-primary hover:-translate-y-1 shadow-apple hover:shadow-apple-lg transition-all text-center"
                data-ocid="about.book_appointment.button"
              >
                Book Appointment
              </Link>
              <a
                href="tel:+15551234567"
                className="apple-btn apple-btn-secondary hover:-translate-y-1 transition-all text-center"
                data-ocid="about.call_us.button"
              >
                Call Us Today
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
