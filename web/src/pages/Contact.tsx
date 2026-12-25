import { useState } from "react";
import Layout from "@/components/layout/Layout";
import Section from "@/components/layout/Section";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";

const CLINIC_LAT = 13.7273261;
const CLINIC_LNG = 100.5874585;
const MAP_EMBED_URL = `https://maps.google.com/maps?q=${CLINIC_LAT},${CLINIC_LNG}&z=17&output=embed`;
const MAP_LINK_URL = `https://www.google.com/maps/search/?api=1&query=${CLINIC_LAT},${CLINIC_LNG}`;

const Contact = () => {
  const { toast } = useToast();
  const [isSending, setIsSending] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "", company: "" });

  const handleChange = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(String(res.status));
      toast({
        title: "Message sent!",
        description:
          "Thank you for reaching out. We'll get back to you within one business day.",
      });
      setForm({ name: "", email: "", message: "", company: "" });
    } catch {
      toast({
        title: "Something went wrong",
        description:
          "Your message could not be sent. Please email us directly at houseofjivalongevity@gmail.com.",
        variant: "destructive",
      });
    } finally {
      setIsSending(false);
    }
  };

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
                      href="mailto:houseofjivalongevity@gmail.com"
                      className="text-muted-foreground text-sm hover:text-primary transition-colors"
                    >
                      houseofjivalongevity@gmail.com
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
                      14/4 Soi Charoen Mit (Ekkamai 10 Alley, Lane 2), Sukhumvit 63 Road
                      <br />
                      Khwaeng Phra Khanong Nuea, Khet Watthana, Bangkok
                    </p>
                    <a
                      href={MAP_LINK_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-1 text-sm text-primary underline-offset-4 hover:underline"
                    >
                      Open in Google Maps
                    </a>
                    <p className="mt-1 text-muted-foreground text-sm">
                      Medical facility licence no. 101010303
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

          <div className="space-y-8">
            <div className="bg-card rounded-2xl p-6 md:p-8 border border-border">
              <h2 className="text-2xl font-serif text-foreground mb-6">
                Send us a message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="contact-name">Name *</Label>
                  <Input
                    id="contact-name"
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    placeholder="Your name"
                    required
                    className="rounded-xl h-12 bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-email">Email *</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="rounded-xl h-12 bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-message">Message *</Label>
                  <Textarea
                    id="contact-message"
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    placeholder="How can we help?"
                    required
                    className="rounded-xl min-h-[120px] bg-background resize-none"
                  />
                </div>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => handleChange("company", e.target.value)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
                <Button
                  type="submit"
                  size="lg"
                  className="rounded-full px-8 w-full md:w-auto"
                  disabled={isSending}
                >
                  {isSending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-border bg-card min-h-[400px]">
              <iframe
                src={MAP_EMBED_URL}
                title="Map showing House of Jiva on Soi Charoen Mit, Ekkamai, Bangkok"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[400px] border-0"
              />
            </div>
          </div>
        </div>
      </Section>
    </Layout>
  );
};

export default Contact;
