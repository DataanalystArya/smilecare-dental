import { motion } from "motion/react";
import BookingForm from "../components/dental/BookingForm";

export default function AppointmentsPage() {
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
              Schedule a Visit
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
              Book an Appointment
            </h1>
            <p className="text-white/80 text-lg max-w-xl mx-auto">
              Choose a convenient time and we&apos;ll confirm your appointment
              within 24 hours. New patients always welcome.
            </p>
          </motion.div>
        </div>
      </div>

      <BookingForm />

      {/* Insurance & info */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Insurance Accepted",
                desc: "We accept most major dental insurance plans including Delta Dental, Cigna, Aetna, and MetLife.",
                accent: "oklch(0.43 0.07 194)",
              },
              {
                title: "Flexible Financing",
                desc: "No insurance? No problem. We offer flexible in-house payment plans and accept CareCredit.",
                accent: "oklch(0.64 0.14 52)",
              },
              {
                title: "New Patient Special",
                desc: "New patients receive a complimentary cleaning and exam on their first visit. Ask about our welcome offer!",
                accent: "oklch(0.43 0.07 194)",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group bg-white rounded-2xl border border-border p-7 hover:shadow-card-rich transition-all duration-300 relative overflow-hidden"
                style={{ boxShadow: "0 2px 16px 0 rgba(31,95,102,0.06)" }}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                  style={{ background: item.accent }}
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, ${item.accent}08 0%, transparent 70%)`,
                  }}
                />
                <h3 className="font-display font-semibold text-lg text-foreground mb-2 relative z-10 mt-2">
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
    </>
  );
}
