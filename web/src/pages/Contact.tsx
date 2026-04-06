import Layout from "@/components/layout/Layout";
import Section from "@/components/layout/Section";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Contact = () => {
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
              Contact
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] text-foreground">
              We'd love to hear from you
            </h1>
            <p className="mt-8 text-lg text-muted-foreground leading-relaxed max-w-2xl">
              Whether you have questions about our programs, want to learn more,
              or are ready to book — our team is here to help.
            </p>
          </motion.div>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-serif text-foreground mb-6">
                Get in Touch
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-sage-light flex items-center justify-center shrink-0">
                    <Phone size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">Phone</p>
                    <a
                      href="tel:+66123456789"
                      className="text-muted-foreground text-sm hover:text-primary transition-colors"
                    >
                      +66 123 456 789
                    </a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-sage-light flex items-center justify-center shrink-0">
                    <Mail size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">Email</p>
                    <a
                      href="mailto:hello@Jiva.clinic"
                      className="text-muted-foreground text-sm hover:text-primary transition-colors"
                    >
                      hello@Jiva.clinic
                    </a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-sage-light flex items-center justify-center shrink-0">
                    <MapPin size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">
                      Address
                    </p>
                    <p className="text-muted-foreground text-sm">
                      88 Sukhumvit Road, Khlong Toei
                      <br />
                      Bangkok 10110, Thailand
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-sage-light flex items-center justify-center shrink-0">
                    <Clock size={20} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">Hours</p>
                    <p className="text-muted-foreground text-sm">
                      Mon – Fri: 9:00 – 18:00
                      <br />
                      Sat: 9:00 – 14:00
                      <br />
                      Sun: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Button asChild size="lg" className="rounded-full px-8">
                <Link to="/book">Book a Consultation</Link>
              </Button>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="rounded-2xl overflow-hidden border border-border bg-card min-h-[400px] flex items-center justify-center">
            <div className="text-center p-8">
              <MapPin size={48} className="text-border mx-auto mb-4" />
              <p className="text-muted-foreground text-sm">
                Interactive map will be displayed here
              </p>
              <p className="text-xs text-muted-foreground/60 mt-2">
                Google Maps embed integration ready
              </p>
            </div>
          </div>
        </div>
      </Section>
    </Layout>
  );
};

export default Contact;
