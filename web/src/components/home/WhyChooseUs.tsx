import { motion } from "framer-motion";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import { Shield, Microscope, Users, Leaf, Award, Clock } from "lucide-react";

const reasons = [
  {
    icon: Microscope,
    title: "Evidence-Based",
    text: "Every protocol is grounded in peer-reviewed research and clinical evidence.",
  },
  {
    icon: Users,
    title: "Truly Personalized",
    text: "Your plan is designed from your biomarkers — not a one-size-fits-all template.",
  },
  {
    icon: Shield,
    title: "Medical Expertise",
    text: "Led by board-certified physicians specializing in preventive and longevity medicine.",
  },
  {
    icon: Award,
    title: "Premium Experience",
    text: "Boutique care in a serene environment with unhurried, attentive consultations.",
  },
  {
    icon: Leaf,
    title: "Holistic Approach",
    text: "We integrate nutrition, movement, sleep, stress, and advanced therapies together.",
  },
  {
    icon: Clock,
    title: "Long-Term Partnership",
    text: "Ongoing follow-ups and adaptive plans that evolve as your health evolves.",
  },
];

const WhyChooseUs = () => {
  return (
    <Section className="bg-warm">
      <SectionHeader
        subtitle="Why Jiva"
        title="A different kind of healthcare"
        description="We don't treat symptoms. We optimize systems. Here's what sets us apart."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
        {reasons.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="flex gap-5"
          >
            <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
              <r.icon size={20} className="text-primary" />
            </div>
            <div>
              <h3 className="font-serif text-lg text-foreground mb-1.5">
                {r.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {r.text}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default WhyChooseUs;
