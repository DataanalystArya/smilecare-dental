import { motion } from "motion/react";
import Contact from "../components/dental/Contact";

export default function ContactPage() {
  return (
    <>
      {/* Page header */}
      <div
        className="py-20 page-header-pattern relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.43 0.07 194) 0%, oklch(0.56 0.08 205) 100%)",
        }}
      >
        {/* Geometric decorative circles */}
        <div
          className="absolute -top-20 -right-20 w-64 h-64 rounded-full pointer-events-none"
          aria-hidden="true"
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        />
        <div
          className="absolute -bottom-12 -right-6 w-40 h-40 rounded-full pointer-events-none"
          aria-hidden="true"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/15 text-white text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4 border border-white/20">
              Get In Touch
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
              Contact Us
            </h1>
            <p className="text-white/80 text-lg max-w-xl mx-auto">
              Have a question? We&apos;d love to hear from you. Reach out
              through any of the channels below.
            </p>
          </motion.div>
        </div>
      </div>

      <Contact />

      {/* Map embed section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-teal-muted text-teal text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4">
              Our Location
            </div>
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              Find Us
            </h2>
            <p className="text-muted-foreground text-lg">
              123 Main Street, Springfield, IL 62701
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl overflow-hidden border border-border h-80 relative"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.92 0.03 194) 0%, oklch(0.95 0.02 200) 100%)",
              boxShadow: "0 4px 32px 0 rgba(31,95,102,0.10)",
            }}
          >
            {/* Decorative map-style grid */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(oklch(0.43 0.07 194 / 0.08) 1px, transparent 1px), linear-gradient(90deg, oklch(0.43 0.07 194 / 0.08) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center bg-white/90 backdrop-blur-sm rounded-2xl px-10 py-8 shadow-card border border-white/60">
                <div className="text-teal font-display font-bold text-2xl mb-2">
                  SmileCare Dental
                </div>
                <div className="text-muted-foreground text-sm mb-5">
                  123 Main Street, Springfield, IL 62701
                </div>
                <a
                  href="https://maps.google.com/?q=123+Main+St+Springfield+IL+62701"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-teal hover:bg-teal-dark text-white uppercase text-xs tracking-widest font-bold px-7 py-3 rounded-full transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 duration-200"
                  data-ocid="contact.get_directions.button"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
