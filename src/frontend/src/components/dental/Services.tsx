import { Link } from "@tanstack/react-router";
import { ArrowRight, Smile, Sparkles, Star } from "lucide-react";
import { type Variants, motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const ToothIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-5 h-5"
    role="img"
    aria-label="Tooth icon"
  >
    <path d="M12 2C9 2 6 4 6 7C6 9.5 7 11 8 12.5C9 14 9 17 9 19C9 20.1 9.9 21 11 21C11.6 21 12 20.5 12 20V14H12V20C12 20.5 12.4 21 13 21C14.1 21 15 20.1 15 19C15 17 15 14 16 12.5C17 11 18 9.5 18 7C18 4 15 2 12 2Z" />
  </svg>
);

const services = [
  {
    id: 1,
    icon: Star,
    title: "Teeth Whitening",
    description:
      "Achieve a brilliantly bright smile with our professional-grade whitening treatments. Safe, effective, and long-lasting results.",
    color: "#FF9F0A",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 2,
    icon: ToothIcon,
    title: "Dental Implants",
    description:
      "Replace missing teeth with natural-looking, durable implants. State-of-the-art procedures that restore function and confidence.",
    color: "#0071e3",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 3,
    icon: Sparkles,
    title: "Routine Cleanings",
    description:
      "Preventive care is the foundation of great oral health. Thorough cleanings and checkups to keep your smile healthy.",
    color: "#30D158",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 4,
    icon: Smile,
    title: "Braces & Invisalign",
    description:
      "Straighten your teeth discreetly with Invisalign clear aligners or traditional braces. Custom plans for teens and adults.",
    color: "#AF52DE",
    image: "https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?q=80&w=1200&auto=format&fit=crop",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);

  return (
    <section ref={sectionRef} id="services" className="py-28 relative overflow-hidden" style={{ background: "#f5f5f7" }}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div
            className="text-xs font-semibold uppercase tracking-widest mb-4 inline-flex items-center gap-2"
            style={{ color: "#0071e3" }}
          >
            <span className="w-8 h-[1px] bg-[#0071e3]" />
            What We Offer
            <span className="w-8 h-[1px] bg-[#0071e3]" />
          </div>
          <h2
            className="text-4xl lg:text-5xl font-bold tracking-tight mb-4"
            style={{ color: "#1d1d1f" }}
          >
            Our Primary Services
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto opacity-70"
            style={{ color: "#1d1d1f" }}
          >
            Comprehensive dental care tailored to your specific needs. From 
            preventive maintenance to full cosmetic transformations.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-8"
          style={{ y }}
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                variants={cardVariants}
                data-ocid={`services.item.${service.id}`}
                className="group relative rounded-3xl overflow-hidden bg-white border border-black/[0.04] transition-all duration-500 hover:shadow-apple-2xl hover:border-blue-500/10"
              >
                {/* Image with zoom on hover */}
                <div 
                  className="h-56 overflow-hidden relative"
                  style={{ background: service.color + "10" }}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.parentElement!.style.background = `linear-gradient(135deg, ${service.color}20, ${service.color}40)`;
                    }}
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent"
                  />
                </div>

                <div className="p-8 pt-0 relative">
                  <motion.div
                    initial={{ scale: 0, rotate: -20 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                      type: "spring", 
                      stiffness: 260, 
                      damping: 20, 
                      delay: 0.4 + service.id * 0.1 
                    }}
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 -mt-7 relative z-10 border-4 border-white shadow-apple-md"
                    style={{
                      background: service.color,
                    }}
                  >
                    <div className="text-white">
                      <Icon size={24} />
                    </div>
                  </motion.div>
                  <h3
                    className="font-bold text-2xl mb-3"
                    style={{ color: "#1d1d1f" }}
                  >
                    {service.title}
                  </h3>
                  <p
                    className="text-base leading-relaxed mb-6 opacity-60"
                    style={{ color: "#1d1d1f" }}
                  >
                    {service.description}
                  </p>
                  <Link
                    to="/appointments"
                    className="inline-flex items-center gap-2 text-sm font-semibold transition-all group-hover:gap-3 px-0 py-2 rounded-full"
                    style={{ color: "#0071e3" }}
                    data-ocid={`services.learn_more.${service.id}.link`}
                  >
                    Book Consultation <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
