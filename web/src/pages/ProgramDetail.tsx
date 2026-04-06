import { useParams, Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import Section from "@/components/layout/Section";
import CTASection from "@/components/home/CTASection";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

interface ProgramData {
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  includes: string[];
  whoIsItFor: string;
  duration: string;
}

const programsData: Record<string, ProgramData> = {
  "longevity-assessment": {
    title: "Longevity Assessment",
    subtitle: "Your Biological Blueprint",
    description: "Our comprehensive longevity assessment goes beyond standard health checks. Using advanced biomarker panels, genetic insights, and functional testing, we map your biological age, identify hidden risk factors, and create a data-driven roadmap for optimal healthspan.",
    benefits: [
      "Understand your true biological age vs. chronological age",
      "Identify metabolic, hormonal, and inflammatory imbalances early",
      "Receive a detailed health optimization report",
      "Get a personalized action plan based on your unique data",
      "Track your progress with follow-up assessments",
    ],
    includes: [
      "Advanced blood biomarker panel (80+ markers)",
      "Cardiovascular risk assessment",
      "Metabolic and hormonal profiling",
      "Inflammation and oxidative stress markers",
      "Body composition analysis (DEXA scan)",
      "One-on-one physician consultation (60 min)",
      "Personalized longevity report and action plan",
    ],
    whoIsItFor: "Anyone who wants a comprehensive understanding of their current health status and a science-backed plan to optimize their longevity trajectory. Ideal for proactive individuals aged 30–65.",
    duration: "Initial assessment: 2–3 hours. Results consultation: 60 minutes.",
  },
  "metabolic-hormone": {
    title: "Metabolic & Hormone Balance",
    subtitle: "Precision Calibration for Vitality",
    description: "Hormonal and metabolic balance is foundational to energy, mood, body composition, and aging. This program uses precision diagnostics to identify and correct imbalances, restoring your body's natural rhythm and resilience.",
    benefits: [
      "Restore sustained energy and mental clarity",
      "Optimize body composition and metabolic rate",
      "Improve sleep quality and stress resilience",
      "Support healthy aging through hormonal balance",
      "Enhance libido and overall vitality",
    ],
    includes: [
      "Comprehensive hormonal panel (thyroid, cortisol, sex hormones, insulin)",
      "Metabolic rate assessment",
      "Personalized bioidentical hormone therapy (if indicated)",
      "Nutritional and lifestyle protocol",
      "Monthly monitoring and dosage optimization",
      "Dedicated physician follow-ups",
    ],
    whoIsItFor: "Individuals experiencing fatigue, weight resistance, mood changes, low libido, or those seeking to proactively optimize their hormonal health.",
    duration: "Ongoing program with monthly check-ins. Initial assessment: 90 minutes.",
  },
  "iv-therapy": {
    title: "IV Therapy & Precision Supplementation",
    subtitle: "Targeted Micronutrient Optimization",
    description: "Oral supplements have limitations. Our IV therapy and precision supplementation program delivers essential nutrients directly to your cells, based on your individual biochemistry and needs — for measurable, fast-acting results.",
    benefits: [
      "Rapid correction of nutrient deficiencies",
      "Enhanced energy, immunity, and recovery",
      "Optimized cellular hydration and detoxification",
      "Support for athletic performance and jet lag recovery",
      "Visible improvement in skin quality and vitality",
    ],
    includes: [
      "Micronutrient blood panel",
      "Custom IV formulations (NAD+, glutathione, vitamin C, B-complex, minerals)",
      "Personalized oral supplement protocol",
      "Physician-supervised sessions in a premium setting",
      "Follow-up biomarker testing",
    ],
    whoIsItFor: "Anyone seeking to optimize their nutrient status, recover from travel or physical stress, or support overall vitality through evidence-based infusion therapy.",
    duration: "Sessions: 45–90 minutes. Recommended course: 4–8 sessions.",
  },
  "recovery": {
    title: "Recovery & Resilience",
    subtitle: "Restore, Rebuild, Rebound",
    description: "True resilience is built through intentional recovery. This program combines cutting-edge regenerative techniques with evidence-based protocols to enhance your body's natural healing capacity, reduce biological stress, and support long-term physical performance.",
    benefits: [
      "Accelerated recovery from physical stress and injury",
      "Reduced chronic inflammation and oxidative damage",
      "Improved sleep architecture and HRV",
      "Enhanced tissue regeneration and joint health",
      "Greater physical and mental resilience to daily stressors",
    ],
    includes: [
      "Recovery assessment (inflammatory markers, HRV, sleep analysis)",
      "Hyperbaric oxygen therapy sessions",
      "Red light / photobiomodulation therapy",
      "Targeted supplementation for recovery",
      "Guided breathwork and stress management protocols",
      "Follow-up progress evaluation",
    ],
    whoIsItFor: "Active individuals, athletes, executives under chronic stress, or anyone recovering from illness or injury who wants to rebuild resilience from the cellular level up.",
    duration: "Customized program, typically 6–12 weeks.",
  },
  "skin-health": {
    title: "Skin Health & Regenerative Care",
    subtitle: "Cellular Renewal, Visible Results",
    description: "Skin is a reflection of internal health. Our regenerative skin care program combines advanced clinical treatments with internal optimization to address skin aging at its source — your cells.",
    benefits: [
      "Improved skin elasticity, texture, and luminosity",
      "Reduction in fine lines, pigmentation, and dullness",
      "Enhanced collagen synthesis and cellular turnover",
      "Healthier skin from the inside out",
      "Sustainable, natural-looking rejuvenation",
    ],
    includes: [
      "Skin health assessment and biomarker analysis",
      "PRP (Platelet-Rich Plasma) therapy",
      "Medical-grade facials and LED therapy",
      "Collagen-boosting IV protocols",
      "Topical and internal supplement protocol",
      "Follow-up assessment and maintenance plan",
    ],
    whoIsItFor: "Anyone seeking science-backed skin rejuvenation that goes beyond surface treatments — addressing aging, dullness, or skin conditions from a holistic, cellular level.",
    duration: "Initial program: 8–12 weeks with maintenance phase.",
  },
  "weight-performance": {
    title: "Weight & Performance Optimization",
    subtitle: "Data-Driven Peak Performance",
    description: "Achieving and maintaining optimal body composition isn't about willpower — it's about biology. This program uses metabolic testing, hormonal analysis, and cognitive assessments to create a precision roadmap for peak physical and mental performance.",
    benefits: [
      "Sustainable body composition optimization",
      "Enhanced cognitive function and focus",
      "Improved athletic output and endurance",
      "Better metabolic flexibility and fat utilization",
      "Data-driven progress tracking",
    ],
    includes: [
      "Metabolic rate testing (RMR)",
      "Body composition analysis (DEXA)",
      "Hormonal and inflammation panel",
      "Personalized nutrition and training protocol",
      "Cognitive performance assessment",
      "Monthly check-ins with physician and coach",
      "Supplement and peptide protocol (if indicated)",
    ],
    whoIsItFor: "Executives, athletes, and high-performers seeking measurable improvement in body composition, energy, and cognitive function through a medically supervised, data-driven approach.",
    duration: "12-week initial program with ongoing optimization.",
  },
};

const ProgramDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const program = slug ? programsData[slug] : null;

  if (!program) {
    return (
      <Layout>
        <div className="pt-40 pb-20 text-center">
          <h1 className="text-3xl font-serif text-foreground">Program not found</h1>
          <Button asChild className="mt-6 rounded-full">
            <Link to="/programs">View All Programs</Link>
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-warm">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
            <Link to="/programs" className="text-sm text-sage hover:text-primary transition-colors mb-4 inline-block">
              ← All Programs
            </Link>
            <p className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-sage mb-4">{program.subtitle}</p>
            <h1 className="text-4xl md:text-5xl font-serif leading-[1.1] text-foreground">{program.title}</h1>
            <p className="mt-8 text-lg text-muted-foreground leading-relaxed">{program.description}</p>
            <div className="mt-8">
              <Button asChild size="lg" className="rounded-full px-8">
                <Link to="/book">Book Consultation</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-serif text-foreground mb-6">Key Benefits</h2>
            <ul className="space-y-4">
              {program.benefits.map((b) => (
                <li key={b} className="flex gap-3">
                  <Check size={18} className="text-primary mt-0.5 shrink-0" />
                  <span className="text-muted-foreground text-sm leading-relaxed">{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-serif text-foreground mb-6">What's Included</h2>
            <ul className="space-y-4">
              {program.includes.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check size={18} className="text-accent mt-0.5 shrink-0" />
                  <span className="text-muted-foreground text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section className="bg-warm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-background rounded-2xl p-8 border border-border">
            <h3 className="text-xl font-serif text-foreground mb-3">Who Is This For?</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{program.whoIsItFor}</p>
          </div>
          <div className="bg-background rounded-2xl p-8 border border-border">
            <h3 className="text-xl font-serif text-foreground mb-3">Duration</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{program.duration}</p>
          </div>
        </div>
      </Section>

      <CTASection />
    </Layout>
  );
};

export default ProgramDetail;
