import Layout from "@/components/layout/Layout";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import CTASection from "@/components/home/CTASection";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { usePrograms } from "@/hooks/useContent";
import { iconFor } from "@/content/icons";

const Programs = () => {
  const { data: programs = [] } = usePrograms();
  return (
    <Layout>
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 bg-warm">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
            <p className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-sage mb-4">Our Programs</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] text-foreground">
              Precision programs for every dimension of your health
            </h1>
            <p className="mt-8 text-lg text-muted-foreground leading-relaxed max-w-2xl">
              Each program is rooted in clinical evidence, personalized to your biomarkers, and designed to deliver measurable outcomes. Explore the program that aligns with your goals.
            </p>
          </motion.div>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {programs.map((p, i) => {
            const Icon = iconFor(p.icon);
            return (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link
                to={`/programs/${p.slug}`}
                className="group block h-full bg-card rounded-2xl p-6 md:p-8 border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg"
              >
                <div className="w-14 h-14 rounded-xl bg-sage-light flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Icon size={26} className="text-sage group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="text-xl font-serif text-foreground mb-3">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.short}</p>
                <span className="inline-block mt-6 text-sm font-medium text-primary group-hover:translate-x-1 transition-transform">
                  Learn more →
                </span>
              </Link>
            </motion.div>
            );
          })}
        </div>
      </Section>

      <CTASection />
    </Layout>
  );
};

export default Programs;
