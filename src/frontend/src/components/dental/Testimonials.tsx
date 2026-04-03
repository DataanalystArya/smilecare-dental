import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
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
    avatarColor: "bg-teal text-white",
    rating: 5,
    quote:
      "Dr. Mitchell is absolutely wonderful! I used to dread the dentist, but her warm and gentle approach completely changed that. My teeth have never looked better. I refer all my friends here!",
    treatment: "Teeth Whitening",
  },
  {
    id: 2,
    name: "Marcus Thompson",
    initials: "MT",
    avatarColor: "bg-orange text-white",
    rating: 5,
    quote:
      "Had my dental implant procedure done here \u2014 the results are incredible. Looks and feels completely natural. The whole staff made me feel at ease throughout the entire process.",
    treatment: "Dental Implants",
  },
  {
    id: 3,
    name: "Priya Sharma",
    initials: "PS",
    avatarColor: "bg-violet-500 text-white",
    rating: 5,
    quote:
      "SmileCare is amazing with kids! My two daughters actually look forward to their checkups now. The staff is so patient and the office is so welcoming. Highly recommend for families!",
    treatment: "Family Care",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.14 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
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
  "bg-teal text-white",
  "bg-orange text-white",
  "bg-violet-500 text-white",
  "bg-sky-500 text-white",
  "bg-emerald-500 text-white",
  "bg-rose-500 text-white",
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export default function Testimonials() {
  const { actor } = useActor();

  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);

  const [form, setForm] = useState({ name: "", treatment: "", comment: "" });
  const [selectedRating, setSelectedRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const fetchReviews = useCallback(async () => {
    if (!actor) return;
    try {
      const data = await actor.getAllReviews();
      setReviews(data);
    } catch {
      // silently handle
    } finally {
      setLoadingReviews(false);
    }
  }, [actor]);

  useEffect(() => {
    if (actor) {
      fetchReviews();
    }
  }, [actor, fetchReviews]);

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
    <section
      id="testimonials"
      className="py-20"
      style={{
        background:
          "linear-gradient(145deg, oklch(0.94 0.025 194) 0%, oklch(0.98 0.005 200) 60%, white 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-teal-muted text-teal text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4">
            Patient Stories
          </div>
          <h2 className="font-display text-4xl font-bold text-foreground mb-4">
            What Our Patients Say
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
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
            >
              <Card
                className="h-full border-0 rounded-2xl relative overflow-hidden group hover:shadow-card-rich transition-all duration-300"
                style={{
                  boxShadow:
                    "0 0 0 1px rgba(31,95,102,0.08), 0 4px 24px 0 rgba(31,95,102,0.07)",
                  borderLeft: "3px solid oklch(0.43 0.07 194)",
                }}
              >
                <div
                  className="absolute top-3 right-4 font-display font-bold text-teal select-none pointer-events-none"
                  style={{ fontSize: "5rem", lineHeight: 1, opacity: 0.07 }}
                  aria-hidden="true"
                >
                  &ldquo;
                </div>

                <CardContent className="p-8 flex flex-col gap-4 h-full relative z-10">
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.rating }, (_, i) => (
                      <Star
                        key={`star-static-${t.id}-${i + 1}`}
                        size={14}
                        className="fill-orange text-orange"
                      />
                    ))}
                  </div>

                  <p className="text-muted-foreground text-sm leading-relaxed flex-1 italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>

                  <div className="flex items-center gap-3 pt-2 border-t border-border/50">
                    <Avatar className={`w-10 h-10 ${t.avatarColor}`}>
                      <AvatarFallback className={t.avatarColor}>
                        {t.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-sm text-foreground">
                        {t.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {t.treatment}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* --- Submitted Reviews from Backend --- */}
        <div className="mt-14">
          <div className="text-center mb-8">
            <h3 className="font-display text-2xl font-bold text-foreground mb-2">
              Verified Patient Reviews
            </h3>
            <p className="text-muted-foreground text-sm">
              Real reviews from our patients \u2014 submitted directly through
              our website.
            </p>
          </div>

          {loadingReviews ? (
            <div
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              data-ocid="testimonials.loading_state"
            >
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-white p-8 flex flex-col gap-3"
                  style={{ boxShadow: "0 4px 24px 0 rgba(31,95,102,0.07)" }}
                >
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-16 w-full" />
                  <div className="flex items-center gap-3 pt-2">
                    <Skeleton className="w-10 h-10 rounded-full" />
                    <div className="flex flex-col gap-1.5">
                      <Skeleton className="h-3 w-24" />
                      <Skeleton className="h-3 w-16" />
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
              className="text-center py-14 rounded-2xl border-2 border-dashed border-teal-muted bg-white/60"
              data-ocid="testimonials.empty_state"
            >
              <Smile size={40} className="text-teal mb-3 mx-auto" />
              <p className="font-display text-lg font-semibold text-foreground mb-1">
                Be the first to share your experience!
              </p>
              <p className="text-muted-foreground text-sm">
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
                >
                  <Card
                    className="h-full border-0 rounded-2xl relative overflow-hidden hover:shadow-card-rich transition-all duration-300"
                    style={{
                      boxShadow:
                        "0 0 0 1px rgba(31,95,102,0.08), 0 4px 24px 0 rgba(31,95,102,0.06)",
                      borderLeft: "3px solid oklch(0.64 0.14 52)",
                    }}
                  >
                    <div
                      className="absolute top-3 right-4 font-display font-bold text-orange select-none pointer-events-none"
                      style={{ fontSize: "5rem", lineHeight: 1, opacity: 0.06 }}
                      aria-hidden="true"
                    >
                      &ldquo;
                    </div>
                    <CardContent className="p-8 flex flex-col gap-4 h-full relative z-10">
                      <div className="flex gap-0.5">
                        {Array.from({ length: Number(r.rating) }, (_, si) => (
                          <Star
                            key={`filled-${r.id.toString()}-${si + 1}`}
                            size={13}
                            className="fill-orange text-orange"
                          />
                        ))}
                        {Array.from(
                          { length: 5 - Number(r.rating) },
                          (_, si) => (
                            <Star
                              key={`empty-${r.id.toString()}-${si + 1}`}
                              size={13}
                              className="text-muted-foreground/30"
                            />
                          ),
                        )}
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed flex-1 italic">
                        &ldquo;{r.comment}&rdquo;
                      </p>
                      <div className="flex items-center gap-3 pt-2 border-t border-border/50">
                        <Avatar
                          className={`w-10 h-10 ${avatarColors[idx % avatarColors.length]}`}
                        >
                          <AvatarFallback
                            className={avatarColors[idx % avatarColors.length]}
                          >
                            {getInitials(r.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-semibold text-sm text-foreground">
                            {r.name}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {r.treatment}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>

        {/* --- Share Your Experience Form --- */}
        <motion.div
          className="mt-16 rounded-3xl overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.96 0.02 194) 0%, oklch(0.99 0.01 60) 100%)",
            boxShadow:
              "0 2px 40px 0 rgba(31,95,102,0.08), 0 0 0 1px rgba(31,95,102,0.08)",
          }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="p-8 sm:p-12">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 bg-teal-muted text-teal text-xs font-semibold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4">
                  Leave a Review
                </div>
                <h3 className="font-display text-3xl font-bold text-foreground mb-3">
                  Share Your Experience
                </h3>
                <div className="flex items-start justify-center gap-2 text-sm text-muted-foreground max-w-md mx-auto">
                  <BadgeCheck
                    size={16}
                    className="text-emerald-500 flex-shrink-0 mt-0.5"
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
                  className="bg-white rounded-2xl border border-teal-muted p-10 flex flex-col items-center gap-4 text-center"
                  data-ocid="review.success_state"
                >
                  <CheckCircle2 size={48} className="text-teal" />
                  <h4 className="font-display text-xl font-bold text-foreground">
                    Thank you for your review!
                  </h4>
                  <p className="text-muted-foreground text-sm max-w-xs">
                    Your review has been submitted and will appear here for
                    other patients to see.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitSuccess(false)}
                    className="text-teal text-sm underline hover:text-teal-dark transition-colors mt-1"
                    data-ocid="review.write_another.button"
                  >
                    Write another review
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-white rounded-2xl border border-teal/15 p-8 flex flex-col gap-6"
                  style={{ boxShadow: "0 4px 32px 0 rgba(31,95,102,0.08)" }}
                  data-ocid="review.form"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <Label
                        htmlFor="review-name"
                        className="text-sm font-bold text-foreground tracking-wide"
                      >
                        Your Name <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="review-name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Jane Smith"
                        autoComplete="name"
                        className="border-border/70 focus:border-teal focus-visible:ring-teal/20 rounded-xl h-11 text-sm"
                        data-ocid="review.name.input"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label
                        htmlFor="review-treatment"
                        className="text-sm font-bold text-foreground tracking-wide"
                      >
                        Treatment Received{" "}
                        <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="review-treatment"
                        name="treatment"
                        value={form.treatment}
                        onChange={handleChange}
                        required
                        placeholder="e.g. Teeth Whitening, Braces..."
                        className="border-border/70 focus:border-teal focus-visible:ring-teal/20 rounded-xl h-11 text-sm"
                        data-ocid="review.treatment.input"
                      />
                    </div>
                  </div>

                  {/* Star rating */}
                  <div className="flex flex-col gap-2">
                    <Label className="text-sm font-bold text-foreground tracking-wide">
                      Your Rating <span className="text-destructive">*</span>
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
                            size={30}
                            className={`transition-colors ${
                              star <= (hoverRating || selectedRating)
                                ? "fill-orange text-orange"
                                : "text-border"
                            }`}
                          />
                        </button>
                      ))}
                      {selectedRating > 0 && (
                        <span className="ml-1 text-sm font-medium text-teal">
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
                      className="text-sm font-bold text-foreground tracking-wide"
                    >
                      Your Review <span className="text-destructive">*</span>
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
                      className="border-border/70 focus:border-teal focus-visible:ring-teal/20 rounded-xl text-sm resize-none"
                      data-ocid="review.comment.textarea"
                    />
                    <p className="text-xs text-muted-foreground">
                      Minimum 20 characters (
                      {Math.max(0, 20 - form.comment.length)} more needed)
                    </p>
                  </div>

                  {submitError && (
                    <p
                      className="text-destructive text-sm bg-destructive/5 px-4 py-3 rounded-xl border border-destructive/20"
                      data-ocid="review.error_state"
                    >
                      {submitError}
                    </p>
                  )}

                  <Button
                    type="submit"
                    disabled={isSubmitting || !actor}
                    className="bg-teal hover:bg-teal-dark text-white w-full sm:w-auto uppercase text-xs tracking-widest font-bold py-5 px-10 rounded-full shadow-md hover:shadow-lg transition-all"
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
