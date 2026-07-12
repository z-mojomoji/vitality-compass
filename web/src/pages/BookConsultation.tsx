import { useState } from "react";
import Layout from "@/components/layout/Layout";
import Section from "@/components/layout/Section";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CalendarCheck, Shield, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const timeSlots = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
];

const BookConsultation = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [consent, setConsent] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    contactMethod: "",
    date: "",
    time: "",
    healthGoal: "",
    notes: "",
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      toast({
        title: "Please accept the consent",
        description: "You must agree to the privacy policy to proceed.",
        variant: "destructive",
      });
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, consent }),
      });
      if (!res.ok) throw new Error(String(res.status));
      toast({
        title: "Consultation booked!",
        description:
          "We'll confirm your appointment within 24 hours. Check your email for details.",
      });
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        contactMethod: "",
        date: "",
        time: "",
        healthGoal: "",
        notes: "",
      });
      setConsent(false);
    } catch {
      toast({
        title: "Something went wrong",
        description:
          "Your booking could not be submitted. Please try again, or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 bg-warm">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <p className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-sage mb-4">
              Book a Consultation
            </p>
            <h1 className="text-4xl md:text-5xl font-serif leading-[1.1] text-foreground">
              Your journey begins here
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl">
              Fill out the form below and our team will confirm your
              consultation within 24 hours. All information is kept strictly
              confidential.
            </p>
          </motion.div>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Info */}
              <div>
                <h2 className="text-xl font-serif text-foreground mb-6">
                  Personal Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => handleChange("fullName", e.target.value)}
                      placeholder="Your full name"
                      required
                      className="rounded-xl h-12 bg-card"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder="your@email.com"
                      required
                      className="rounded-xl h-12 bg-card"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone / WhatsApp / LINE *</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      placeholder="+66 XXX XXX XXXX"
                      required
                      className="rounded-xl h-12 bg-card"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Preferred Contact Method *</Label>
                    <Select
                      value={formData.contactMethod}
                      onValueChange={(v) => handleChange("contactMethod", v)}
                    >
                      <SelectTrigger className="rounded-xl h-12 bg-card">
                        <SelectValue placeholder="Select method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="email">Email</SelectItem>
                        <SelectItem value="phone">Phone</SelectItem>
                        <SelectItem value="whatsapp">WhatsApp</SelectItem>
                        <SelectItem value="line">LINE</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Scheduling */}
              <div>
                <h2 className="text-xl font-serif text-foreground mb-6">
                  Preferred Schedule
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="date">Preferred Date *</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleChange("date", e.target.value)}
                      required
                      className="rounded-xl h-12 bg-card"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Preferred Time *</Label>
                    <Select
                      value={formData.time}
                      onValueChange={(v) => handleChange("time", v)}
                    >
                      <SelectTrigger className="rounded-xl h-12 bg-card">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map((t) => (
                          <SelectItem key={t} value={t}>
                            {t}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Health Goal */}
              <div>
                <h2 className="text-xl font-serif text-foreground mb-6">
                  Your Health Goals
                </h2>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="healthGoal">
                      Main Health Goal or Concern *
                    </Label>
                    <Select
                      value={formData.healthGoal}
                      onValueChange={(v) => handleChange("healthGoal", v)}
                    >
                      <SelectTrigger className="rounded-xl h-12 bg-card">
                        <SelectValue placeholder="Select your primary goal" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="longevity">
                          Longevity & Healthspan Optimization
                        </SelectItem>
                        <SelectItem value="energy">
                          Energy & Fatigue Concerns
                        </SelectItem>
                        <SelectItem value="hormones">
                          Hormonal Balance
                        </SelectItem>
                        <SelectItem value="weight">
                          Weight & Body Composition
                        </SelectItem>
                        <SelectItem value="performance">
                          Athletic / Cognitive Performance
                        </SelectItem>
                        <SelectItem value="skin">
                          Skin Health & Regeneration
                        </SelectItem>
                        <SelectItem value="prevention">
                          Preventive Health Screening
                        </SelectItem>
                        <SelectItem value="recovery">
                          Recovery & Stress Management
                        </SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="notes">Additional Notes (Optional)</Label>
                    <Textarea
                      id="notes"
                      value={formData.notes}
                      onChange={(e) => handleChange("notes", e.target.value)}
                      placeholder="Any specific concerns, medical conditions, or questions you'd like us to be aware of..."
                      className="rounded-xl min-h-[120px] bg-card resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Consent */}
              <div className="flex items-start gap-3">
                <Checkbox
                  id="consent"
                  checked={consent}
                  onCheckedChange={(c) => setConsent(c === true)}
                  className="mt-1"
                />
                <Label
                  htmlFor="consent"
                  className="text-sm text-muted-foreground leading-relaxed cursor-pointer"
                >
                  I consent to Jiva Longevity Clinic collecting and processing
                  my personal and health information for the purpose of
                  scheduling and conducting a consultation. I have read and
                  agree to the Privacy Policy.
                </Label>
              </div>

              <Button
                type="submit"
                size="lg"
                className="rounded-full px-10 text-base w-full md:w-auto"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Book My Consultation"}
              </Button>
            </form>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-card rounded-2xl p-8 border border-border">
              <CalendarCheck size={28} className="text-primary mb-4" />
              <h3 className="text-lg font-serif text-foreground mb-2">
                What to Expect
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                After submitting, our team will confirm your appointment within
                24 hours. You'll receive a confirmation email with preparation
                guidelines.
              </p>
            </div>
            <div className="bg-card rounded-2xl p-8 border border-border">
              <Clock size={28} className="text-primary mb-4" />
              <h3 className="text-lg font-serif text-foreground mb-2">
                Consultation Duration
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Initial consultations typically last 30–45 minutes. We never
                rush — your time with our physician is unhurried and thorough.
              </p>
            </div>
            <div className="bg-card rounded-2xl p-8 border border-border">
              <Shield size={28} className="text-primary mb-4" />
              <h3 className="text-lg font-serif text-foreground mb-2">
                Your Privacy
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                All personal and health information is encrypted, stored
                securely, and never shared with third parties.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </Layout>
  );
};

export default BookConsultation;
