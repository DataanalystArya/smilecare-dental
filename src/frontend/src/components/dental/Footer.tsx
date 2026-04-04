import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { type Variants, motion } from "motion/react";

const currentYear = new Date().getFullYear();

const footerLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "About", to: "/about" },
  { label: "Appointments", to: "/appointments" },
  { label: "Contact", to: "/contact" },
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

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.2,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

export default function Footer() {
  return (
    <footer style={{ background: "#f5f5f7" }}>
      {/* Divider */}
      <div className="max-w-6xl mx-auto px-6">
        <div style={{ borderTop: "1px solid rgba(0,0,0,0.06)" }} />
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-12 pb-8">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Brand */}
          <motion.div className="flex flex-col gap-4" variants={itemVariants}>
            <div className="flex items-center gap-2.5">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center"
                style={{ background: "#0071e3" }}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4"
                  role="img"
                  aria-label="SmileCare tooth logo"
                >
                  <path
                    d="M12 2C9 2 6 4 6 7C6 9.5 7 11 8 12.5C9 14 9 17 9 19C9 20.1 9.9 21 11 21C11.6 21 12 20.5 12 20V14H12V20C12 20.5 12.4 21 13 21C14.1 21 15 20.1 15 19C15 17 15 14 16 12.5C17 11 18 9.5 18 7C18 4 15 2 12 2Z"
                    fill="white"
                  />
                </svg>
              </div>
              <span
                className="font-semibold text-lg tracking-tight"
                style={{ color: "#1d1d1f" }}
              >
                SmileCare
              </span>
            </div>
            <p
              className="text-sm leading-relaxed max-w-xs"
              style={{ color: "#86868b" }}
            >
              Compassionate, expert dental care for the whole family — because
              every smile deserves to shine.
            </p>
            <a
              href="tel:+15551234567"
              className="apple-btn apple-btn-secondary text-sm w-fit px-4 py-2"
              data-ocid="footer.call_now.button"
            >
              <Phone size={14} className="mr-2" />
              Call Us Now
            </a>
          </motion.div>

          {/* Navigation */}
          <motion.div variants={itemVariants}>
            <h4
              className="font-semibold text-xs uppercase tracking-wider mb-4"
              style={{ color: "#1d1d1f" }}
            >
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2.5">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm transition-colors"
                    style={{ color: "#86868b" }}
                    data-ocid={`footer.${link.label.toLowerCase().replace(/ /g, "_")}.link`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact info */}
          <motion.div variants={itemVariants}>
            <h4
              className="font-semibold text-xs uppercase tracking-wider mb-4"
              style={{ color: "#1d1d1f" }}
            >
              Get In Touch
            </h4>
            <div className="flex flex-col gap-3">
              <div className="text-sm" style={{ color: "#86868b" }}>
                123 Main St, Springfield, IL 62701
              </div>
              <a
                href="tel:+15551234567"
                className="text-sm transition-colors hover:text-blue-600"
                style={{ color: "#86868b" }}
                data-ocid="footer.phone.link"
              >
                (555) 123-4567
              </a>
              <a
                href="mailto:hello@smilecare.dental"
                className="text-sm transition-colors hover:text-blue-600"
                style={{ color: "#86868b" }}
                data-ocid="footer.email.link"
              >
                hello@smilecare.dental
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1 }}
          className="pt-6 flex items-center justify-center"
          style={{ borderTop: "1px solid rgba(0,0,0,0.06)" }}
        >
          <p className="text-xs" style={{ color: "#86868b" }}>
            &copy; {currentYear} SmileCare Dental. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
