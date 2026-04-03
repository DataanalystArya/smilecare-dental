import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import Services from "../components/dental/Services";

export default function ServicesPage() {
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
              What We Offer
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
              Our Dental Services
            </h1>
            <p className="text-white/80 text-lg max-w-xl mx-auto">
              Comprehensive care for every smile &mdash; from routine checkups
              to complete smile makeovers.
            </p>
          </motion.div>
        </div>
      </div>

      <Services />

      {/* Extended services list */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-teal-muted text-teal text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4">
              Full Spectrum Care
            </div>
            <h2 className="font-display text-3xl font-bold text-foreground mb-4">
              Additional Treatments
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Beyond our primary services, we offer a full spectrum of dental
              care to meet every need.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Root Canal Therapy",
                desc: "Gentle, effective treatment to save infected teeth and relieve pain — often completed in a single comfortable visit.",
                accent: "oklch(0.43 0.07 194)",
              },
              {
                title: "Dental Crowns & Bridges",
                desc: "Restore damaged or missing teeth with natural-looking crowns and bridges custom-crafted for your smile.",
                accent: "oklch(0.64 0.14 52)",
              },
              {
                title: "Veneers",
                desc: "Porcelain veneers that transform chipped, stained, or misshapen teeth into a picture-perfect smile.",
                accent: "oklch(0.43 0.07 194)",
              },
              {
                title: "Night Guards",
                desc: "Custom-fitted night guards to protect your teeth from grinding and clenching while you sleep.",
                accent: "oklch(0.64 0.14 52)",
              },
              {
                title: "Pediatric Dentistry",
                desc: "Friendly, gentle dental care for children of all ages, building healthy habits from the very first visit.",
                accent: "oklch(0.43 0.07 194)",
              },
              {
                title: "Emergency Dental Care",
                desc: "Same-day appointments for dental emergencies. Don't wait — call us and we'll see you as soon as possible.",
                accent: "oklch(0.64 0.14 52)",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group bg-white rounded-2xl border border-border p-7 hover:shadow-card-rich transition-all duration-300 relative overflow-hidden"
                style={{ boxShadow: "0 2px 16px 0 rgba(31,95,102,0.06)" }}
              >
                <div
                  className="absolute top-0 left-0 w-1 h-full rounded-l-2xl"
                  style={{ background: item.accent }}
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, ${item.accent}08 0%, transparent 70%)`,
                  }}
                />
                <h3 className="font-display font-semibold text-lg text-foreground mb-2 relative z-10">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed relative z-10">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.38 0.08 194) 0%, oklch(0.50 0.09 205) 50%, oklch(0.60 0.07 215) 100%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div
          className="absolute -top-24 -left-24 w-96 h-96 rounded-full pointer-events-none"
          aria-hidden="true"
          style={{ background: "rgba(255,255,255,0.04)" }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-lg mx-auto">
              Book your appointment today and let us create the smile
              you&apos;ve always wanted.
            </p>
            <Link
              to="/appointments"
              className="inline-flex items-center justify-center bg-white text-teal hover:bg-white/90 border border-white/20 uppercase text-xs tracking-widest font-bold px-10 py-4 rounded-full transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 duration-200"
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
