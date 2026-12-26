import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container mx-auto px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link
              to="/"
              className="font-serif text-2xl font-semibold tracking-tight"
            >
              House of Jiva
            </Link>
            <p className="mt-4 text-sm leading-relaxed opacity-70">
              Personalized longevity care designed around your biology. A
              science-led approach to long-term vitality.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sans text-sm font-semibold uppercase tracking-widest mb-6 opacity-50">
              Explore
            </h4>
            <nav className="flex flex-col gap-3">
              {[
                { label: "About Us", href: "/about" },
                { label: "Our Programs", href: "/programs" },
                { label: "How It Works", href: "/how-it-works" },
                { label: "Blog & Insights", href: "/blog" },
                { label: "FAQ", href: "/faq" },
              ].map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-sans text-sm font-semibold uppercase tracking-widest mb-6 opacity-50">
              Programs
            </h4>
            <nav className="flex flex-col gap-3">
              {[
                {
                  label: "Longevity Assessment",
                  href: "/programs/longevity-assessment",
                },
                {
                  label: "Metabolic & Hormone Balance",
                  href: "/programs/metabolic-hormone",
                },
                { label: "IV Therapy", href: "/programs/iv-therapy" },
                { label: "Recovery & Resilience", href: "/programs/recovery" },
                { label: "Skin Health", href: "/programs/skin-health" },
                {
                  label: "Weight & Performance",
                  href: "/programs/weight-performance",
                },
              ].map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-sm opacity-70 hover:opacity-100 transition-opacity"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans text-sm font-semibold uppercase tracking-widest mb-6 opacity-50">
              Contact
            </h4>
            <div className="flex flex-col gap-4">
              <a
                href="tel:+66123456789"
                className="flex items-center gap-3 text-sm opacity-70 hover:opacity-100 transition-opacity"
              >
                <Phone size={16} /> +66 123 456 789
              </a>
              <a
                href="mailto:houseofjivalongevity@gmail.com"
                className="flex items-center gap-3 text-sm opacity-70 hover:opacity-100 transition-opacity"
              >
                <Mail size={16} /> houseofjivalongevity@gmail.com
              </a>
              <div className="flex items-start gap-3 text-sm opacity-70">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span>
                  14/4 Soi Charoen Mit (Ekkamai 10 Alley, Lane 2), Sukhumvit 63 Road, Khwaeng Phra Khanong Nuea, Khet Watthana, Bangkok
                  <span lang="th" className="block mt-2">
                    14/4 ซอยเจริญมิตร(เอกมัย 10 แยก 2) ถนนสุขุมวิท 63 แขวงพระโขนงเหนือ เขตวัฒนา กรุงเทพมหานคร
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs opacity-50">
            © {new Date().getFullYear()} House of Jiva Clinic (<span lang="th">เฮ้าท์ ออฟ จีว่าคลินิก</span>). All rights reserved. Medical facility licence no. 101010303
          </p>
          <div className="flex gap-6 text-xs opacity-50">
            <Link
              to="/privacy"
              className="hover:opacity-100 transition-opacity"
            >
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:opacity-100 transition-opacity">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
