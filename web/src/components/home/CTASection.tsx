import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="bg-primary">
      <div className="container mx-auto px-6 lg:px-8 py-24 lg:py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto"
        >
          <p className="text-sm font-sans font-semibold uppercase tracking-[0.25em] text-primary-foreground/60 mb-6">
            Begin Your Journey
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-primary-foreground leading-tight">
            Your future health starts with a conversation
          </h2>
          <p className="mt-6 text-lg text-primary-foreground/75 leading-relaxed">
            Book a private consultation to explore how personalized longevity care can transform the way you feel, perform, and age.
          </p>
          <div className="mt-10">
            <Button
              asChild
              size="lg"
              className="rounded-full px-10 text-base bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              <Link to="/book">Book Your Consultation</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
