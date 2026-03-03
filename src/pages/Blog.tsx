import Layout from "@/components/layout/Layout";
import Section from "@/components/layout/Section";
import CTASection from "@/components/home/CTASection";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Clock, ArrowRight } from "lucide-react";

const articles = [
  {
    title: "What Is Biological Age — And Why Does It Matter More Than Your Birthday?",
    excerpt: "Your chronological age tells you how many years you've been alive. Your biological age tells you how well your body is aging. Here's why the distinction matters for longevity.",
    category: "Longevity Science",
    readTime: "6 min read",
    date: "Feb 2025",
    slug: "biological-age",
  },
  {
    title: "The Five Pillars of Longevity: Sleep, Nutrition, Movement, Stress, and Connection",
    excerpt: "Longevity isn't just about supplements or treatments — it's about the daily habits that compound over decades. We break down the five pillars that form the foundation of healthspan.",
    category: "Lifestyle",
    readTime: "8 min read",
    date: "Jan 2025",
    slug: "five-pillars",
  },
  {
    title: "NAD+ Therapy: What the Science Says About Cellular Energy and Aging",
    excerpt: "NAD+ has become one of the most discussed molecules in longevity medicine. We review the evidence, the mechanisms, and what to expect from NAD+ infusion therapy.",
    category: "Treatments",
    readTime: "7 min read",
    date: "Jan 2025",
    slug: "nad-therapy",
  },
  {
    title: "Hormones and Aging: Understanding the Metabolic Shifts After 35",
    excerpt: "Hormonal changes begin earlier than most people think. Learn how shifts in cortisol, thyroid, and sex hormones impact energy, body composition, and mood — and what you can do about it.",
    category: "Hormonal Health",
    readTime: "5 min read",
    date: "Dec 2024",
    slug: "hormones-aging",
  },
  {
    title: "Why Preventive Health Is the Best Investment You'll Ever Make",
    excerpt: "The cost of prevention is a fraction of the cost of treatment. Here's a data-driven case for shifting your healthcare mindset from reactive to proactive.",
    category: "Preventive Care",
    readTime: "4 min read",
    date: "Dec 2024",
    slug: "preventive-health",
  },
  {
    title: "Gut Health and Longevity: The Connection You Can't Ignore",
    excerpt: "Your gut microbiome influences everything from immunity to mood to metabolic health. Discover the latest research on how gut health impacts your longevity trajectory.",
    category: "Nutrition",
    readTime: "6 min read",
    date: "Nov 2024",
    slug: "gut-health",
  },
];

const Blog = () => {
  return (
    <Layout>
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28 bg-warm">
        <div className="container mx-auto px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="max-w-3xl">
            <p className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-sage mb-4">Blog & Insights</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] text-foreground">
              Knowledge for your health journey
            </h1>
            <p className="mt-8 text-lg text-muted-foreground leading-relaxed max-w-2xl">
              Expert perspectives on longevity science, preventive care, metabolism, wellness, and the art of aging well.
            </p>
          </motion.div>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, i) => (
            <motion.article
              key={article.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group bg-card rounded-2xl border border-border overflow-hidden hover:border-primary/20 transition-all duration-300 hover:shadow-lg"
            >
              <div className="h-48 bg-sage-light flex items-center justify-center">
                <span className="text-sm text-sage font-medium">{article.category}</span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                  <span>{article.date}</span>
                  <span>·</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {article.readTime}</span>
                </div>
                <h3 className="text-lg font-serif text-foreground mb-3 leading-snug group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
                <span className="inline-flex items-center gap-1.5 mt-4 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  Read more <ArrowRight size={14} />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>

      <CTASection />
    </Layout>
  );
};

export default Blog;
