import { motion } from "framer-motion";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import { CalendarCheck, ClipboardCheck, Stethoscope, RefreshCw } from "lucide-react";

const steps = [
  {
    icon: CalendarCheck,
    step: "01",
    title: "Book Your Consultation",
    description: "Schedule a private introductory consultation to discuss your health goals, concerns, and expectations.",
  },
  {
    icon: Stethoscope,
    step: "02",
    title: "Comprehensive Assessment",
    description: "Undergo a thorough evaluation including advanced biomarker testing, health history review, and lifestyle analysis.",
  },
  {
    icon: ClipboardCheck,
    step: "03",
    title: "Your Personalized Plan",
    description: "Receive a tailored longevity protocol — combining therapies, nutrition, and lifestyle interventions designed for your biology.",
  },
  {
    icon: RefreshCw,
    step: "04",
    title: "Ongoing Optimization",
    description: "Regular follow-ups and adaptive adjustments ensure your plan evolves with you for sustained results and vitality.",
  },
];

const HowItWorksHome = () => {
  return (
    <Section>
      <SectionHeader
        subtitle="How It Works"
        title="Your journey to optimal health"
        description="A clear, guided path from your first consultation to lasting results."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
        {steps.map((step, i) => (
          <motion.div
            key={step.step}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="text-center relative"
          >
            {i < steps.length - 1 && (
              <div className="hidden lg:block absolute top-10 left-[calc(50%+2rem)] w-[calc(100%-4rem)] h-px bg-border" />
            )}
            <div className="w-20 h-20 rounded-full bg-sage-light mx-auto flex items-center justify-center mb-6 relative">
              <step.icon size={28} className="text-primary" />
              <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-accent text-accent-foreground text-xs font-semibold flex items-center justify-center font-sans">
                {step.step}
              </span>
            </div>
            <h3 className="text-lg font-serif text-foreground mb-3">{step.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default HowItWorksHome;
