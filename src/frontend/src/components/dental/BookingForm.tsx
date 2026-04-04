import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2, Clock, Loader2 } from "lucide-react";
import { type Variants, motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { useActor } from "../../hooks/useActor";

const clinicHours = [
  { day: "Monday", hours: "8:00 AM \u2013 6:00 PM" },
  { day: "Tuesday", hours: "8:00 AM \u2013 6:00 PM" },
  { day: "Wednesday", hours: "8:00 AM \u2013 6:00 PM" },
  { day: "Thursday", hours: "8:00 AM \u2013 6:00 PM" },
  { day: "Friday", hours: "8:00 AM \u2013 6:00 PM" },
  { day: "Saturday", hours: "9:00 AM \u2013 3:00 PM" },
  { day: "Sunday", hours: "Closed" },
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  preferredDateTime: string;
  message: string;
}

const formVariant: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      staggerChildren: 0.08,
      when: "beforeChildren",
    },
  },
};

const itemVariant: Variants = {
  hidden: { opacity: 0, x: -10 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: { duration: 0.4 }
  },
};

export default function BookingForm() {
  const { actor } = useActor();
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    preferredDateTime: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!actor) {
      setError("Service unavailable. Please try again in a moment.");
      return;
    }
    setIsSubmitting(true);
    try {
      await actor.addAppointmentRequest({
        name: form.name,
        email: form.email,
        phone: form.phone,
        preferredDateTime: form.preferredDateTime,
        message: form.message,
      });
      setIsSuccess(true);
      setForm({
        name: "",
        email: "",
        phone: "",
        preferredDateTime: "",
        message: "",
      });
    } catch (_err) {
      setError("Something went wrong. Please try again or call us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const today = new Date().toISOString().slice(0, 16);

  return (
    <section id="booking" className="py-24 bg-[#006094]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-white/10 text-white/90 text-xs font-bold uppercase tracking-[0.2em] px-4 py-2 rounded-full mb-6 backdrop-blur-md border border-white/10">
            Secure Your Slot
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-white mb-6">
            Request an Appointment
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto font-medium">
            Fill out the form below and our dedicated team will contact you 
            to confirm your appointment within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Form */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-12 flex flex-col items-center justify-center gap-6 text-center h-full min-h-[450px]"
                  data-ocid="booking.success_state"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                    className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center shadow-lg"
                  >
                    <CheckCircle2 size={40} className="text-white" />
                  </motion.div>
                  <div>
                    <h3 className="font-display text-3xl font-bold text-white mb-3">
                      Request Received!
                    </h3>
                    <p className="text-white/60 text-lg max-w-sm mx-auto">
                      Thank you! We&apos;ve received your request and will call you
                      shortly to confirm your appointment.
                    </p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    onClick={() => setIsSuccess(false)}
                    className="mt-4 px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full text-sm font-semibold transition-colors border border-white/10"
                    data-ocid="booking.new_request.button"
                  >
                    Submit another request
                  </motion.button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  variants={formVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  onSubmit={handleSubmit}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 sm:p-10 flex flex-col gap-6 shadow-2xl"
                  data-ocid="booking.form"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <motion.div variants={itemVariant} className="flex flex-col gap-2">
                      <Label htmlFor="name" className="text-white/70 text-xs font-bold uppercase tracking-wider ml-1">
                        Full Name
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Jane Smith"
                        className="bg-white/10 border-white/10 text-white h-12 rounded-xl focus:bg-white/20 transition-all placeholder:text-white/20"
                        data-ocid="booking.name.input"
                      />
                    </motion.div>
                    <motion.div variants={itemVariant} className="flex flex-col gap-2">
                      <Label htmlFor="email" className="text-white/70 text-xs font-bold uppercase tracking-wider ml-1">
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="jane@example.com"
                        className="bg-white/10 border-white/10 text-white h-12 rounded-xl focus:bg-white/20 transition-all placeholder:text-white/20"
                        data-ocid="booking.email.input"
                      />
                    </motion.div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <motion.div variants={itemVariant} className="flex flex-col gap-2">
                      <Label htmlFor="phone" className="text-white/70 text-xs font-bold uppercase tracking-wider ml-1">
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        placeholder="(555) 000-0000"
                        className="bg-white/10 border-white/10 text-white h-12 rounded-xl focus:bg-white/20 transition-all placeholder:text-white/20"
                        data-ocid="booking.phone.input"
                      />
                    </motion.div>
                    <motion.div variants={itemVariant} className="flex flex-col gap-2">
                      <Label htmlFor="preferredDateTime" className="text-white/70 text-xs font-bold uppercase tracking-wider ml-1">
                        Preferred Date & Time
                      </Label>
                      <Input
                        id="preferredDateTime"
                        name="preferredDateTime"
                        type="datetime-local"
                        value={form.preferredDateTime}
                        onChange={handleChange}
                        min={today}
                        className="bg-white/10 border-white/10 text-white h-12 rounded-xl focus:bg-white/20 transition-all [color-scheme:dark]"
                        data-ocid="booking.datetime.input"
                      />
                    </motion.div>
                  </div>

                  <motion.div variants={itemVariant} className="flex flex-col gap-2">
                    <Label htmlFor="message" className="text-white/70 text-xs font-bold uppercase tracking-wider ml-1">
                      Reason for Visit
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us a bit about your dental concerns..."
                      rows={4}
                      className="bg-white/10 border-white/10 text-white rounded-xl focus:bg-white/20 transition-all placeholder:text-white/20 resize-none px-4 py-3"
                      data-ocid="booking.message.textarea"
                    />
                  </motion.div>

                  {error && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-red-400 text-sm font-medium"
                      data-ocid="booking.error_state"
                    >
                      {error}
                    </motion.p>
                  )}

                  <motion.div variants={itemVariant} className="pt-2">
                    <Button
                      type="submit"
                      disabled={isSubmitting || !actor}
                      className="bg-[#0071e3] hover:bg-[#0077ed] text-white text-sm font-bold py-6 px-10 rounded-xl w-full sm:w-auto transition-all shadow-xl hover:shadow-blue-500/20 active:scale-95"
                      data-ocid="booking.submit.button"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={18} className="mr-2 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        "Request Appointment"
                      )}
                    </Button>
                  </motion.div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Hours Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 h-fit shadow-2xl"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                <Clock size={20} className="text-white" />
              </div>
              <h3 className="font-display font-bold text-white text-xl">
                Clinic Hours
              </h3>
            </div>
            <ul className="flex flex-col gap-4">
              {clinicHours.map((item, idx) => (
                <motion.li
                  key={item.day}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + idx * 0.05 }}
                  className="flex items-center justify-between pb-3 border-b border-white/5 last:border-0"
                >
                  <span className="text-white/50 text-sm font-medium">{item.day}</span>
                  <span
                    className={`text-sm font-bold ${
                      item.hours === "Closed" ? "text-white/20" : "text-white/90"
                    }`}
                  >
                    {item.hours}
                  </span>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8 p-5 bg-white/5 rounded-2xl border border-white/5">
              <p className="text-white/40 text-xs leading-relaxed">
                <strong className="text-white/60 block mb-1">Urgent Care?</strong>
                Emergency appointments available. Call us at{" "}
                <a href="tel:+15551234567" className="text-white underline hover:no-underline transition-all">
                  (555) 123-4567
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
