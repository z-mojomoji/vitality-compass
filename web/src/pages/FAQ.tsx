import Layout from "@/components/layout/Layout";
import Section from "@/components/layout/Section";
import CTASection from "@/components/home/CTASection";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What is longevity medicine?",
    a: "Longevity medicine is a proactive, science-based approach to healthcare that focuses on optimizing your healthspan — the number of years you live in good health. Rather than waiting for disease to appear, we use advanced diagnostics, biomarker analysis, and personalized interventions to prevent illness, slow biological aging, and enhance vitality.",
  },
  {
    q: "Who is this for?",
    a: "Our programs are designed for proactive individuals who want more than reactive healthcare. Whether you're a busy executive, an athlete, or simply someone who values long-term wellness, our services are tailored to anyone aged 25–70+ who wants to take control of their health trajectory.",
  },
  {
    q: "How long before I see results?",
    a: "Many clients report improvements in energy, sleep, and mental clarity within 2–4 weeks of starting their personalized protocol. Measurable biomarker improvements typically appear within 8–12 weeks. Longevity is a long-term commitment, and our programs are designed for sustained, cumulative benefits.",
  },
  {
    q: "Is it safe?",
    a: "Absolutely. All protocols are developed and supervised by board-certified physicians with extensive training in preventive and functional medicine. Every treatment is evidence-based, individually calibrated, and monitored through regular follow-ups and biomarker testing.",
  },
  {
    q: "Do I need lab testing?",
    a: "Yes. Lab testing is the foundation of our approach. Comprehensive biomarker panels allow us to understand your unique biology and create truly personalized care plans. We handle all testing in-house or through trusted partner laboratories.",
  },
  {
    q: "How do I book a consultation?",
    a: "You can book your initial consultation through our website by visiting the Book Consultation page. Simply fill out the intake form, choose your preferred date and time, and our team will confirm your appointment within 24 hours. Consultations are available in-person and via secure video call.",
  },
  {
    q: "What happens during the first consultation?",
    a: "Your first visit is a relaxed, in-depth conversation with one of our physicians. We'll discuss your health history, current concerns, lifestyle, and goals. Based on this, we'll recommend the most appropriate assessment and program for you. There's no pressure — it's an opportunity to explore whether Jiva is the right fit.",
  },
  {
    q: "Do you accept insurance?",
    a: "We operate as a private-pay clinic to ensure we can dedicate the time and resources necessary for truly personalized care. We're happy to provide detailed invoices that you can submit to your insurance provider for potential reimbursement.",
  },
  {
    q: "Can I do a virtual consultation?",
    a: "Yes. We offer secure video consultations for initial and follow-up appointments. In-person visits are recommended for physical assessments and treatments such as IV therapy, but much of our ongoing care can be managed remotely.",
  },
];

const FAQ = () => {
  return (
    <Layout>
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 bg-warm">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <p className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-sage mb-4">
              FAQ
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] text-foreground">
              Questions & Answers
            </h1>
            <p className="mt-8 text-lg text-muted-foreground leading-relaxed max-w-2xl">
              Everything you need to know about our approach, programs, and how
              to get started.
            </p>
          </motion.div>
        </div>
      </section>

      <Section>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-card rounded-2xl border border-border px-6 data-[state=open]:border-primary/20"
              >
                <AccordionTrigger className="text-left font-serif text-lg hover:no-underline py-6">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Section>

      <CTASection />
    </Layout>
  );
};

export default FAQ;
