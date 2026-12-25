import Layout from "@/components/layout/Layout";
import Section from "@/components/layout/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import CTASection from "@/components/home/CTASection";
import { motion } from "framer-motion";
import { Heart, Leaf, Target, Eye } from "lucide-react";
import reception from "@/assets/images/reception.webp";
import clinicExterior from "@/assets/images/clinic-exterior.webp";

const values = [
  {
    icon: Heart,
    title: "Compassionate Care",
    text: "We treat every client as a whole person — not a chart. Your concerns, goals, and preferences shape everything we do.",
  },
  {
    icon: Target,
    title: "Precision Medicine",
    text: "Every intervention is guided by data. We measure, analyze, and calibrate to ensure meaningful, lasting outcomes.",
  },
  {
    icon: Leaf,
    title: "Sustainable Wellness",
    text: "We design protocols that fit your life. Sustainable health isn't about extremes — it's about consistency and balance.",
  },
  {
    icon: Eye,
    title: "Transparency",
    text: "We explain every recommendation, share every result, and empower you to make informed decisions about your own biology.",
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 bg-warm">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <p className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-sage mb-4">
              About Jiva
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] text-foreground">
              Redefining what it means to{" "}
              <span className="italic">age well</span>
            </h1>
            <p className="mt-8 text-lg text-muted-foreground leading-relaxed max-w-2xl">
              Jiva was founded on a single conviction: that healthcare should
              prevent illness, not just treat it. We are a boutique longevity
              clinic dedicated to helping discerning individuals optimize their
              healthspan through science, precision, and genuine care.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
            <img
              src={reception}
              alt="Reception and waiting area with wooden shelving and soft seating"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center gap-6">
            <div className="[&>div]:mb-0">
              <SectionHeader
                align="left"
                subtitle="Our Philosophy"
                title="Health is not the absence of disease — it's the presence of vitality"
                description="True wellness is proactive, personalized and built on trust. From the moment you step through our doors, you'll find a calm, private space and a team that takes time to explain every step — pairing proven longevity science with attentive, unhurried care."
              />
            </div>
            <div className="relative rounded-2xl overflow-hidden aspect-[16/9] mt-2">
              <img
                src={clinicExterior}
                alt="House of Jiva exterior with a wooden slatted facade, staircase and hanging plants"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Values */}
      <Section className="bg-warm">
        <SectionHeader subtitle="Our Values" title="What guides us" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex gap-5 bg-background rounded-2xl p-6 md:p-8 border border-border"
            >
              <div className="w-12 h-12 rounded-xl bg-sage-light flex items-center justify-center shrink-0">
                <v.icon size={22} className="text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-serif text-foreground mb-2">
                  {v.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {v.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Team */}
      <Section>
        <SectionHeader
          subtitle="Our Team"
          title="Led by specialists in longevity medicine"
          description="Our multidisciplinary team of physicians, nutritionists, and health coaches brings decades of clinical experience in preventive care, functional medicine, and regenerative health."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "Dr. Ananya Patel",
              role: "Medical Director, Longevity Medicine",
              bio: "Board-certified in internal medicine and preventive care with 15+ years of clinical experience in metabolic and hormonal health.",
            },
            {
              name: "Dr. James Hartwell",
              role: "Lead Physician, Regenerative Health",
              bio: "Specialist in regenerative medicine and IV therapy protocols, trained at Johns Hopkins and Stanford School of Medicine.",
            },
            {
              name: "Sienna Nakamura",
              role: "Head of Nutrition & Lifestyle",
              bio: "Certified integrative nutritionist with expertise in metabolic optimization, gut health, and evidence-based supplementation.",
            },
          ].map((doc, i) => (
            <motion.div
              key={doc.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="text-center"
            >
              <div className="w-32 h-32 rounded-full bg-sage-light mx-auto mb-6 flex items-center justify-center">
                <span className="text-3xl font-serif text-primary">
                  {doc.name.charAt(0)}
                  {doc.name.split(" ")[1]?.charAt(0)}
                </span>
              </div>
              <h3 className="text-lg font-serif text-foreground">{doc.name}</h3>
              <p className="text-sm text-sage font-medium mt-1">{doc.role}</p>
              <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                {doc.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </Section>

      <CTASection />
    </Layout>
  );
};

export default About;
