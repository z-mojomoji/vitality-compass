import { useParams, Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import Section from "@/components/layout/Section";
import CTASection from "@/components/home/CTASection";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useProgram } from "@/hooks/useContent";

const ProgramDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: program, isLoading } = useProgram(slug);

  if (isLoading) {
    return (
      <Layout>
        <div className="pt-40 pb-20" />
      </Layout>
    );
  }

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

      {/* Same background as the hero above, so only the hero's bottom padding separates them. */}
      <Section className="bg-warm pt-0 lg:pt-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-background rounded-2xl p-6 md:p-8 border border-border">
            <h3 className="text-xl font-serif text-foreground mb-3">Who Is This For?</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{program.whoIsItFor}</p>
          </div>
          <div className="bg-background rounded-2xl p-6 md:p-8 border border-border">
            <h3 className="text-xl font-serif text-foreground mb-3">Duration</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{program.duration}</p>
          </div>
        </div>
      </Section>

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

      <CTASection />
    </Layout>
  );
};

export default ProgramDetail;
