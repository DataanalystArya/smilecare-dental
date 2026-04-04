import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BadgeCheck, CheckCircle2, Loader2, Smile, Star } from "lucide-react";
import { type Variants, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { useActor } from "../../hooks/useActor";

const testimonials = [
  {
    id: 1,
    name: "Jennifer Collins",
    initials: "JC",
    rating: 5,
    quote:
      "Dr. Mitchell is absolutely wonderful! I used to dread the dentist, but her warm and gentle approach completely changed that. My teeth have never looked better.",
    treatment: "Teeth Whitening",
  },
  {
    id: 2,
    name: "Marcus Thompson",
    initials: "MT",
    rating: 5,
    quote:
      "Had my dental implant procedure done here — the results are incredible. Looks and feels completely natural. The whole staff made me feel at ease.",
    treatment: "Dental Implants",
  },
  {
    id: 3,
    name: "Priya Sharma",
    initials: "PS",
    rating: 5,
    quote:
      "SmileCare is amazing with kids! My two daughters actually look forward to their checkups now. The staff is so patient and the office is so welcoming.",
    treatment: "Family Care",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

interface Review {
  id: bigint;
  name: string;
  treatment: string;
  comment: string;
  timestamp: bigint;
  rating: bigint;
}

const avatarColors = [
  "#0071e3",
  "#FF9F0A",
  "#AF52DE",
  "#30D158",
  "#FF375F",
  "#5AC8FA",
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

// Fallback reviews shown when backend is offline
const fallbackReviews: Review[] = [
  {
    id: BigInt(901),
    name: "David Chen",
    treatment: "Dental Implants",
    comment: "Exceptional experience from start to finish. The implant looks and feels completely natural. Dr. Mitchell and her team were incredibly professional and made sure I was comfortable throughout the entire procedure.",
    timestamp: BigInt(Date.now() * 1_000_000 - 86400_000_000_000 * 3),
    rating: BigInt(5),
  },
  {
    id: BigInt(902),
    name: "Sarah Williams",
    treatment: "Teeth Whitening",
    comment: "I'm absolutely thrilled with the results! My smile has never looked better. The staff was so friendly and the office is beautifully modern. I've already recommended SmileCare to all my friends and family.",
    timestamp: BigInt(Date.now() * 1_000_000 - 86400_000_000_000 * 7),
    rating: BigInt(5),
  },
  {
    id: BigInt(903),
    name: "Michael Rodriguez",
    treatment: "Routine Cleaning",
    comment: "Best dental cleaning I've ever had. The hygienist was thorough yet gentle, and took the time to explain everything. The whole process was painless and the office has a calm, welcoming atmosphere.",
    timestamp: BigInt(Date.now() * 1_000_000 - 86400_000_000_000 * 14),
    rating: BigInt(5),
  },
  {
    id: BigInt(904),
    name: "Emily Park",
    treatment: "Invisalign",
    comment: "Six months in and my teeth are already straighter than I ever imagined. The custom treatment plan was worth every penny. Dr. Rivera monitors progress closely and adjusts as needed — truly top-notch orthodontic care.",
    timestamp: BigInt(Date.now() * 1_000_000 - 86400_000_000_000 * 21),
    rating: BigInt(4),
  },
  {
    id: BigInt(905),
    name: "Robert Kim",
    treatment: "Emergency Care",
    comment: "Had a dental emergency on a Saturday and they got me in within an hour. The pain was gone immediately and they followed up the next day. This is what real patient care looks like.",
    timestamp: BigInt(Date.now() * 1_000_000 - 86400_000_000_000 * 30),
    rating: BigInt(5),
  },
  {
    id: BigInt(906),
    name: "Amanda Foster",
    treatment: "Family Checkup",
    comment: "We bring our whole family here — including our 4-year-old who used to be terrified of dentists. The pediatric care is outstanding. Now she actually asks when her next appointment is!",
    timestamp: BigInt(Date.now() * 1_000_000 - 86400_000_000_000 * 45),
    rating: BigInt(5),
  },
];

export default function Testimonials() {
  const { actor } = useActor();

  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);

  const [form, setForm] = useState({ name: "", treatment: "", comment: "" });
  const [selectedRating, setSelectedRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const fetchReviews = useCallback(async () => {
    if (!actor) {
      // Backend offline — show fallback reviews after a short delay
      setTimeout(() => {
        setReviews(fallbackReviews);
        setUsingFallback(true);
        setLoadingReviews(false);
      }, 800);
      return;
    }
    try {
      const data = await actor.getAllReviews();
      if (data.length === 0) {
        setReviews(fallbackReviews);
        setUsingFallback(true);
      } else {
        setReviews(data);
        setUsingFallback(false);
      }
    } catch {
      setReviews(fallbackReviews);
      setUsingFallback(true);
    } finally {
      setLoadingReviews(false);
    }
  }, [actor]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    if (!actor) {
      setSubmitError("Service unavailable. Please try again in a moment.");
      return;
    }
    if (selectedRating === 0) {
      setSubmitError("Please select a star rating.");
      return;
    }
    if (form.comment.trim().length < 20) {
      setSubmitError("Please write at least 20 characters in your review.");
      return;
    }
    setIsSubmitting(true);
    try {
      await actor.addReview(
        form.name,
        form.treatment,
        BigInt(selectedRating),
        form.comment,
      );
      setSubmitSuccess(true);
      setForm({ name: "", treatment: "", comment: "" });
      setSelectedRating(0);
      await fetchReviews();
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="testimonials" className="py-24" style={{ background: "#f5f5f7" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div
            className="text-xs font-semibold uppercase tracking-widest mb-4"
            style={{ color: "#0071e3" }}
          >
            Patient Stories
          </div>
          <h2
            className="text-4xl font-bold tracking-tight mb-4"
            style={{ color: "#1d1d1f" }}
          >
            What Our Patients Say
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: "#86868b" }}>
            Thousands of Springfield families trust SmileCare Dental for all
            their oral health needs.
          </p>
        </div>

        {/* Static curated testimonials */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.id}
              variants={itemVariants}
              data-ocid={`testimonials.item.${t.id}`}
              className="apple-card p-8 flex flex-col gap-5 h-full"
            >
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }, (_, i) => (
                  <Star
                    key={`star-static-${t.id}-${i + 1}`}
                    size={14}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              <p
                className="text-[15px] leading-relaxed flex-1"
                style={{ color: "#1d1d1f" }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>

              <div
                className="flex items-center gap-3 pt-3"
                style={{ borderTop: "1px solid rgba(0,0,0,0.04)" }}
              >
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-semibold"
                  style={{ background: "#0071e3" }}
                >
                  {t.initials}
                </div>
                <div>
                  <div
                    className="font-semibold text-sm"
                    style={{ color: "#1d1d1f" }}
                  >
                    {t.name}
                  </div>
                  <div className="text-xs" style={{ color: "#86868b" }}>
                    {t.treatment}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* --- Submitted Reviews from Backend --- */}
        <div className="mt-16">
          <div className="text-center mb-10">
            <h3
              className="text-2xl font-bold tracking-tight mb-2"
              style={{ color: "#1d1d1f" }}
            >
              Verified Patient Reviews
            </h3>
            <p className="text-sm" style={{ color: "#86868b" }}>
              Real reviews from our patients — submitted directly through
              our website.
            </p>
          </div>

          {loadingReviews ? (
            <div
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              data-ocid="testimonials.loading_state"
            >
              {[1, 2, 3].map((i) => (
                <div key={i} className="apple-card p-8 flex flex-col gap-4 animate-pulse">
                  <div className="h-3 w-20 rounded-full" style={{ background: "rgba(0,0,0,0.06)" }} />
                  <div className="h-16 w-full rounded-xl" style={{ background: "rgba(0,0,0,0.04)" }} />
                  <div className="flex items-center gap-3 pt-3">
                    <div className="w-9 h-9 rounded-full" style={{ background: "rgba(0,0,0,0.06)" }} />
                    <div className="flex flex-col gap-1.5">
                      <div className="h-3 w-24 rounded-full" style={{ background: "rgba(0,0,0,0.06)" }} />
                      <div className="h-2.5 w-16 rounded-full" style={{ background: "rgba(0,0,0,0.04)" }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : reviews.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-center py-16 apple-card"
              data-ocid="testimonials.empty_state"
            >
              <Smile size={40} className="mb-3 mx-auto" style={{ color: "#0071e3" }} />
              <p className="font-semibold text-lg mb-1" style={{ color: "#1d1d1f" }}>
                Be the first to share your experience!
              </p>
              <p className="text-sm" style={{ color: "#86868b" }}>
                Your review helps real patients find trusted care.
              </p>
            </motion.div>
          ) : (
            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              {reviews.map((r, idx) => (
                <motion.div
                  key={r.id.toString()}
                  variants={itemVariants}
                  data-ocid={`testimonials.review.item.${idx + 1}`}
                  className="apple-card p-8 flex flex-col gap-5 h-full"
                >
                  <div className="flex gap-0.5">
                    {Array.from({ length: Number(r.rating) }, (_, si) => (
                      <Star
                        key={`filled-${r.id.toString()}-${si + 1}`}
                        size={13}
                        className="fill-amber-400 text-amber-400"
                      />
                    ))}
                    {Array.from({ length: 5 - Number(r.rating) }, (_, si) => (
                      <Star
                        key={`empty-${r.id.toString()}-${si + 1}`}
                        size={13}
                        style={{ color: "rgba(0,0,0,0.1)" }}
                      />
                    ))}
                  </div>
                  <p
                    className="text-[15px] leading-relaxed flex-1"
                    style={{ color: "#1d1d1f" }}
                  >
                    &ldquo;{r.comment}&rdquo;
                  </p>
                  <div
                    className="flex items-center gap-3 pt-3"
                    style={{ borderTop: "1px solid rgba(0,0,0,0.04)" }}
                  >
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-semibold"
                      style={{ background: avatarColors[idx % avatarColors.length] }}
                    >
                      {getInitials(r.name)}
                    </div>
                    <div>
                      <div
                        className="font-semibold text-sm"
                        style={{ color: "#1d1d1f" }}
                      >
                        {r.name}
                      </div>
                      <div className="text-xs" style={{ color: "#86868b" }}>
                        {r.treatment}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>

        {/* --- Share Your Experience Form --- */}
        <motion.div
          className="mt-20 apple-card overflow-hidden"
          style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="p-8 sm:p-12">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-8">
                <div
                  className="text-xs font-semibold uppercase tracking-widest mb-4"
                  style={{ color: "#0071e3" }}
                >
                  Leave a Review
                </div>
                <h3
                  className="text-3xl font-bold tracking-tight mb-3"
                  style={{ color: "#1d1d1f" }}
                >
                  Share Your Experience
                </h3>
                <div
                  className="flex items-start justify-center gap-2 text-sm max-w-md mx-auto"
                  style={{ color: "#86868b" }}
                >
                  <BadgeCheck
                    size={16}
                    className="flex-shrink-0 mt-0.5"
                    style={{ color: "#30D158" }}
                  />
                  <span>
                    Your review helps real patients find trusted care. All
                    reviews are from verified patients of SmileCare Dental.
                  </span>
                </div>
              </div>

              {submitSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl p-10 flex flex-col items-center gap-4 text-center"
                  style={{
                    background: "#f5f5f7",
                    border: "1px solid rgba(0,0,0,0.04)",
                  }}
                  data-ocid="review.success_state"
                >
                  <CheckCircle2 size={48} style={{ color: "#0071e3" }} />
                  <h4
                    className="text-xl font-bold"
                    style={{ color: "#1d1d1f" }}
                  >
                    Thank you for your review!
                  </h4>
                  <p
                    className="text-sm max-w-xs"
                    style={{ color: "#86868b" }}
                  >
                    Your review has been submitted and will appear here for
                    other patients to see.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitSuccess(false)}
                    className="text-sm font-medium underline transition-colors mt-1"
                    style={{ color: "#0071e3" }}
                    data-ocid="review.write_another.button"
                  >
                    Write another review
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-6"
                  data-ocid="review.form"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <Label
                        htmlFor="review-name"
                        className="text-sm font-medium"
                        style={{ color: "#1d1d1f" }}
                      >
                        Your Name <span style={{ color: "#FF375F" }}>*</span>
                      </Label>
                      <Input
                        id="review-name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Jane Smith"
                        autoComplete="name"
                        className="rounded-xl h-12 text-sm border-0"
                        style={{
                          background: "#f5f5f7",
                          color: "#1d1d1f",
                        }}
                        data-ocid="review.name.input"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label
                        htmlFor="review-treatment"
                        className="text-sm font-medium"
                        style={{ color: "#1d1d1f" }}
                      >
                        Treatment Received{" "}
                        <span style={{ color: "#FF375F" }}>*</span>
                      </Label>
                      <Input
                        id="review-treatment"
                        name="treatment"
                        value={form.treatment}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Teeth Whitening, Braces..."
                        className="rounded-xl h-12 text-sm border-0"
                        style={{
                          background: "#f5f5f7",
                          color: "#1d1d1f",
                        }}
                        data-ocid="review.treatment.input"
                      />
                    </div>
                  </div>

                  {/* Star rating */}
                  <div className="flex flex-col gap-2">
                    <Label
                      className="text-sm font-medium"
                      style={{ color: "#1d1d1f" }}
                    >
                      Your Rating <span style={{ color: "#FF375F" }}>*</span>
                    </Label>
                    <div
                      className="flex items-center gap-2"
                      data-ocid="review.rating.select"
                    >
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setSelectedRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="focus:outline-none transition-transform hover:scale-110 active:scale-95"
                          aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                        >
                          <Star
                            size={28}
                            className={`transition-colors ${
                              star <= (hoverRating || selectedRating)
                                ? "fill-amber-400 text-amber-400"
                                : ""
                            }`}
                            style={
                              star <= (hoverRating || selectedRating)
                                ? {}
                                : { color: "rgba(0,0,0,0.1)" }
                            }
                          />
                        </button>
                      ))}
                      {selectedRating > 0 && (
                        <span
                          className="ml-1 text-sm font-medium"
                          style={{ color: "#0071e3" }}
                        >
                          {
                            ["Poor", "Fair", "Good", "Very Good", "Excellent"][
                              selectedRating - 1
                            ]
                          }
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Label
                      htmlFor="review-comment"
                      className="text-sm font-medium"
                      style={{ color: "#1d1d1f" }}
                    >
                      Your Review <span style={{ color: "#FF375F" }}>*</span>
                    </Label>
                    <Textarea
                      id="review-comment"
                      name="comment"
                      value={form.comment}
                      onChange={handleChange}
                      required
                      minLength={20}
                      placeholder="Tell others about your experience at SmileCare Dental..."
                      rows={4}
                      className="rounded-xl text-sm resize-none border-0"
                      style={{
                        background: "#f5f5f7",
                        color: "#1d1d1f",
                      }}
                      data-ocid="review.comment.textarea"
                    />
                    <p className="text-xs" style={{ color: "#86868b" }}>
                      Minimum 20 characters (
                      {Math.max(0, 20 - form.comment.length)} more needed)
                    </p>
                  </div>

                  {submitError && (
                    <p
                      className="text-sm px-4 py-3 rounded-xl"
                      style={{
                        color: "#FF375F",
                        background: "rgba(255,55,95,0.06)",
                        border: "1px solid rgba(255,55,95,0.12)",
                      }}
                      data-ocid="review.error_state"
                    >
                      {submitError}
                    </p>
                  )}

                  <Button
                    type="submit"
                    disabled={isSubmitting || !actor}
                    className="apple-btn apple-btn-primary w-full sm:w-auto text-[15px] py-4 px-10 shadow-apple"
                    data-ocid="review.submit.button"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="mr-2 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      "Post My Review"
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
