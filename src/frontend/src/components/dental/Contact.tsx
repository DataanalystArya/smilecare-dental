import { Link } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { type Variants, motion } from "motion/react";

const contactItems = [
  {
    icon: MapPin,
    label: "Our Location",
    value: "123 Main St, Springfield, IL 62701",
    href: "https://maps.google.com/?q=123+Main+St+Springfield+IL+62701",
    isExternal: true,
    iconColor: "bg-teal-muted text-teal",
    cardGradient:
      "linear-gradient(135deg, oklch(0.94 0.025 194) 0%, oklch(0.97 0.012 194) 100%)",
    topBorder: "oklch(0.43 0.07 194)",
    side: "left",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "(555) 123-4567",
    href: "tel:+15551234567",
    isExternal: false,
    iconColor: "bg-orange/10 text-orange",
    cardGradient:
      "linear-gradient(135deg, oklch(0.97 0.04 52) 0%, oklch(0.99 0.01 52) 100%)",
    topBorder: "oklch(0.64 0.14 52)",
    side: "left",
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "hello@smilecare.dental",
    href: "mailto:hello@smilecare.dental",
    isExternal: false,
    iconColor: "bg-sky-50 text-sky-600",
    cardGradient:
      "linear-gradient(135deg, oklch(0.96 0.03 240) 0%, oklch(0.99 0.01 240) 100%)",
    topBorder: "oklch(0.6 0.12 240)",
    side: "right",
  },
  {
    icon: Clock,
    label: "Opening Hours",
    value: "Mon\u2013Fri: 8am\u20136pm  |  Sat: 9am\u20133pm",
    href: null,
    isExternal: false,
    iconColor: "bg-violet-50 text-violet-600",
    cardGradient:
      "linear-gradient(135deg, oklch(0.96 0.03 290) 0%, oklch(0.99 0.01 290) 100%)",
    topBorder: "oklch(0.6 0.12 290)",
    side: "right",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const getVariants = (side: string): Variants => ({
  hidden: { 
    opacity: 0, 
    x: side === "left" ? -40 : 40,
    y: 20 
  },
  visible: { 
    opacity: 1, 
    x: 0, 
    y: 0,
    transition: { 
      duration: 0.8, 
      ease: [0.25, 0.46, 0.45, 0.94] 
    } 
  },
});

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 bg-teal-muted text-teal text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-4">
            Find Us
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Contact Us
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            We&apos;re here to answer your questions and help you schedule your
            next visit.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {contactItems.map((item) => {
            const Icon = item.icon;
            const cardStyle = {
              background: item.cardGradient,
              borderTop: `4px solid ${item.topBorder}`,
              boxShadow: "0 10px 40px -15px rgba(0,0,0,0.1)",
            };

            const content = (
              <>
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm ${item.iconColor}`}
                >
                  <Icon size={20} />
                </motion.div>
                <div className="mt-2">
                  <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest mb-2 opacity-60">
                    {item.label}
                  </div>
                  <div className="text-base font-semibold text-foreground group-hover:text-teal transition-colors leading-snug">
                    {item.value}
                  </div>
                </div>
              </>
            );

            if (!item.href) {
              return (
                <motion.div
                  key={item.label}
                  variants={getVariants(item.side)}
                  className="rounded-2xl p-8 flex flex-col gap-4 border border-border/40 backdrop-blur-sm"
                  style={cardStyle}
                  data-ocid={`contact.${item.label.toLowerCase().replace(/ /g, "_")}.card`}
                >
                  {content}
                </motion.div>
              );
            }

            return (
              <motion.a
                key={item.label}
                variants={getVariants(item.side)}
                href={item.href}
                target={item.isExternal ? "_blank" : undefined}
                rel={item.isExternal ? "noopener noreferrer" : undefined}
                className="rounded-2xl p-8 flex flex-col gap-4 border border-border/40 backdrop-blur-sm hover:shadow-apple-xl transition-all duration-500 group overflow-hidden relative"
                style={cardStyle}
                data-ocid={`contact.${item.label.toLowerCase().replace(/ /g, "_")}.link`}
              >
                {/* Subtle hover shine effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                {content}
              </motion.a>
            );
          })}
        </motion.div>

        {/* CTA to appointments */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-muted-foreground mb-6 text-xl font-medium">
            Ready to book your next visit?
          </p>
          <Link
            to="/appointments"
            className="apple-btn apple-btn-primary hover:-translate-y-1 shadow-apple hover:shadow-apple-lg transition-all px-10 py-4"
            data-ocid="contact.book_appointment.button"
          >
            Book an Appointment Now
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
