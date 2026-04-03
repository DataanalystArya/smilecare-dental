import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import About from "../components/dental/About";

const teamMembers = [
  {
    name: "Dr. Sarah Mitchell",
    role: "Lead Dentist & Founder",
    initials: "SM",
    bio: "DDS, University of Illinois. 15+ years transforming smiles with a gentle, patient-first approach.",
  },
  {
    name: "Dr. James Rivera",
    role: "Orthodontist",
    initials: "JR",
    bio: "Specializing in Invisalign and traditional braces. Certified Invisalign provider with 10+ years of experience.",
  },
  {
    name: "Nurse Linda Park",
    role: "Dental Hygienist",
    initials: "LP",
    bio: "RDH with a passion for preventive care. Patients love her gentle touch and thorough cleanings.",
  },
];

export default function AboutPage() {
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
              About Us
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
              Meet Our Team
            </h1>
            <p className="text-white/80 text-lg max-w-xl mx-auto">
              A passionate team of dental professionals dedicated to your smile
              and your comfort.
            </p>
          </motion.div>
        </div>
      </div>

      <About />

      {/* Team section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-teal-muted text-teal text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4">
              Our Staff
            </div>
            <h2 className="font-display text-3xl font-bold text-foreground mb-4">
              The People Behind Your Smile
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Our experienced team is here to make every visit comfortable,
              efficient, and effective.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-background rounded-2xl border border-border p-8 flex flex-col items-center text-center gap-4 overflow-hidden relative hover:shadow-card-rich transition-all duration-300"
                style={{ boxShadow: "0 2px 16px 0 rgba(31,95,102,0.06)" }}
                data-ocid={`about.team.item.${i + 1}`}
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center text-white font-display font-bold text-2xl shadow-md"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.43 0.07 194) 0%, oklch(0.62 0.08 210) 100%)",
                  }}
                >
                  {member.initials}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-teal text-xs font-bold uppercase tracking-wider mt-1">
                    {member.role}
                  </p>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {member.bio}
                </p>
                <div
                  className="absolute bottom-0 left-0 right-0 h-1"
                  style={{
                    background:
                      "linear-gradient(90deg, oklch(0.43 0.07 194) 0%, oklch(0.62 0.08 210) 100%)",
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-teal-muted text-teal text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4">
                Our Values
              </div>
              <h2 className="font-display text-3xl font-bold text-foreground mb-6">
                Why Families Choose SmileCare
              </h2>
              <div className="flex flex-col gap-5">
                {[
                  {
                    title: "Patient-First Care",
                    desc: "We listen before we treat. Your comfort and concerns always come first.",
                  },
                  {
                    title: "Modern Technology",
                    desc: "Digital X-rays, same-day crowns, and advanced sterilization for the safest, fastest care.",
                  },
                  {
                    title: "Transparent Pricing",
                    desc: "No hidden fees. We'll explain all costs and insurance coverage before any treatment begins.",
                  },
                  {
                    title: "Community Roots",
                    desc: "Proudly serving Springfield families since 2009. We know our patients by name.",
                  },
                ].map((val) => (
                  <div key={val.title} className="flex gap-4 items-start">
                    <div
                      className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5"
                      style={{ background: "oklch(0.92 0.03 194)" }}
                    >
                      <div className="w-2.5 h-2.5 rounded-full bg-teal" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-1">
                        {val.title}
                      </h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {val.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="grid grid-cols-2 gap-5"
            >
              {[
                { value: "2,500+", label: "Happy Patients" },
                { value: "15+", label: "Years in Practice" },
                { value: "98%", label: "Satisfaction Rate" },
                { value: "5\u2605", label: "Average Rating" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white rounded-2xl border border-border p-6 text-center hover:shadow-card transition-shadow duration-300"
                  style={{ boxShadow: "0 2px 12px 0 rgba(31,95,102,0.06)" }}
                >
                  <div className="font-display font-bold text-3xl text-teal mb-1">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground text-sm font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
            Come Meet Us In Person
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-lg mx-auto">
            We&apos;d love to welcome you to our practice. Book your first
            appointment today.
          </p>
          <Link
            to="/appointments"
            className="inline-flex items-center justify-center bg-white text-teal hover:bg-white/90 border border-white/20 uppercase text-xs tracking-widest font-bold px-10 py-4 rounded-full transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 duration-200"
            data-ocid="about.cta.book_appointment.button"
          >
            Book an Appointment
          </Link>
        </div>
      </section>
    </>
  );
}
