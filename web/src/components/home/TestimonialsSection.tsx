import { motion } from "framer-motion";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Natasha K.",
    role: "Executive, 42",
    text: "Jiva transformed my approach to health. After years of feeling fatigued, my personalized protocol — based on actual biomarker data — gave me more clarity and energy than I've had in a decade.",
    stars: 5,
  },
  {
    name: "Dr. Marcus W.",
    role: "Entrepreneur, 55",
    text: "As someone who values evidence, I was impressed by the depth of the assessment. The team takes the time to explain everything. It feels like true partnership in my health journey.",
    stars: 5,
  },
  {
    name: "Sophia L.",
    role: "Artist, 38",
    text: "The experience is unlike any clinic I've been to. From the calm environment to the attentive follow-ups, everything feels intentional. I genuinely look forward to my check-ins.",
    stars: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <Section>
      <SectionHeader
        subtitle="Testimonials"
        title="Trusted by those who value their health"
        description="Hear from clients who have experienced the Jiva difference."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="bg-card rounded-2xl p-8 border border-border"
          >
            <div className="flex gap-1 mb-5">
              {Array.from({ length: t.stars }).map((_, j) => (
                <Star key={j} size={16} className="fill-accent text-accent" />
              ))}
            </div>
            <p className="text-sm text-foreground/80 leading-relaxed mb-6 italic">
              "{t.text}"
            </p>
            <div>
              <p className="text-sm font-semibold text-foreground font-sans">
                {t.name}
              </p>
              <p className="text-xs text-muted-foreground">{t.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default TestimonialsSection;
