import Layout from "@/components/layout/Layout";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import CTASection from "@/components/home/CTASection";
import { motion } from "framer-motion";
import { CalendarCheck, Stethoscope, ClipboardCheck, RefreshCw } from "lucide-react";

const steps = [
  {
    icon: CalendarCheck,
    number: "01",
    title: "Book Your Consultation",
    description: "Start with a private introductory consultation — either in-clinic or virtually. Share your health goals, medical history, and concerns with our team in a relaxed, unhurried setting.",
    details: ["Available in-person or via secure video call", "30–45 minutes", "No commitment required"],
  },
  {
    icon: Stethoscope,
    number: "02",
    title: "Comprehensive Health Assessment",
    description: "Undergo a thorough health evaluation with our longevity physicians. This includes advanced biomarker testing, body composition analysis, and a review of your lifestyle, nutrition, and stress patterns.",
    details: ["80+ biomarker blood panel", "DEXA body composition scan", "Cardiovascular & metabolic assessment", "In-depth physician consultation"],
  },
  {
    icon: ClipboardCheck,
    number: "03",
    title: "Your Personalized Longevity Plan",
    description: "Based on your results, we create a tailored protocol combining therapeutic interventions, nutritional strategies, supplementation, and lifestyle modifications — all designed around your unique biology.",
    details: ["Detailed longevity report", "Custom treatment protocol", "Nutrition & supplement plan", "Lifestyle optimization guide"],
  },
  {
    icon: RefreshCw,
    number: "04",
    title: "Ongoing Optimization & Follow-Up",
    description: "Longevity is a journey, not a destination. Through regular check-ins, repeat testing, and adaptive adjustments, we ensure your plan continues to deliver results as your body and life evolve.",
    details: ["Monthly physician check-ins", "Quarterly biomarker re-testing", "Protocol adjustments as needed", "Dedicated care coordinator"],
  },
];

const HowItWorks = () => {
  return (
    <Layout>
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 bg-warm">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
            <p className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-sage mb-4">How It Works</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] text-foreground">
              A clear path to your best health
            </h1>
            <p className="mt-8 text-lg text-muted-foreground leading-relaxed max-w-2xl">
              From your first conversation to lasting transformation — every step is guided, personalized, and designed to deliver real results.
            </p>
          </motion.div>
        </div>
      </section>

      <Section>
        <div className="space-y-16">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              <div className="lg:col-span-1 flex lg:justify-center">
                <span className="text-5xl font-serif text-border font-bold">{step.number}</span>
              </div>
              <div className="lg:col-span-5">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-sage-light flex items-center justify-center">
                    <step.icon size={22} className="text-primary" />
                  </div>
                  <h2 className="text-2xl font-serif text-foreground">{step.title}</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
              <div className="lg:col-span-6">
                <div className="bg-card rounded-2xl p-6 md:p-8 border border-border">
                  <ul className="space-y-3">
                    {step.details.map((d) => (
                      <li key={d} className="flex items-center gap-3 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <CTASection />
    </Layout>
  );
};

export default HowItWorks;
