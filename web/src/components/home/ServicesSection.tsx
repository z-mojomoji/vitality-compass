import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import { Activity, Droplets, Heart, Brain, Sparkles, TrendingUp } from "lucide-react";

const programs = [
  {
    icon: Activity,
    title: "Longevity Assessment",
    description: "Comprehensive biomarker analysis and health evaluation to map your biological age and optimize your healthspan trajectory.",
    href: "/programs/longevity-assessment",
  },
  {
    icon: TrendingUp,
    title: "Metabolic & Hormone Balance",
    description: "Precision-calibrated metabolic and hormonal optimization for sustained energy, body composition, and long-term vitality.",
    href: "/programs/metabolic-hormone",
  },
  {
    icon: Droplets,
    title: "IV Therapy & Precision Supplementation",
    description: "Targeted micronutrient infusions and evidence-based supplementation designed around your individual biochemistry.",
    href: "/programs/iv-therapy",
  },
  {
    icon: Heart,
    title: "Recovery & Resilience",
    description: "Advanced recovery protocols combining regenerative techniques to enhance physical resilience and reduce biological stress.",
    href: "/programs/recovery",
  },
  {
    icon: Sparkles,
    title: "Skin Health & Regenerative Care",
    description: "Science-backed regenerative therapies that work at the cellular level to restore skin vitality and slow visible aging.",
    href: "/programs/skin-health",
  },
  {
    icon: Brain,
    title: "Weight & Performance Optimization",
    description: "Data-driven body composition and cognitive performance programs for peak physical and mental function.",
    href: "/programs/weight-performance",
  },
];

const ServicesSection = () => {
  return (
    <Section className="bg-warm">
      <SectionHeader
        subtitle="Our Programs"
        title="Precision care for every dimension of your health"
        description="Each program is built on clinical evidence and personalized to your biomarkers, goals, and lifestyle."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {programs.map((program, i) => (
          <motion.div
            key={program.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <Link
              to={program.href}
              className="group block h-full bg-background rounded-2xl p-6 md:p-8 border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg"
            >
              <div className="w-12 h-12 rounded-xl bg-sage-light flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <program.icon size={22} className="text-sage group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-lg font-serif text-foreground mb-3">{program.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{program.description}</p>
              <span className="inline-block mt-5 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more →
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default ServicesSection;
