interface SectionHeaderProps {
  subtitle?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

const SectionHeader = ({ subtitle, title, description, align = "center" }: SectionHeaderProps) => (
  <div className={`max-w-2xl mb-14 ${align === "center" ? "mx-auto text-center" : ""}`}>
    {subtitle && (
      <p className="text-sm font-sans font-semibold uppercase tracking-[0.2em] text-sage mb-4">
        {subtitle}
      </p>
    )}
    <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-serif leading-tight text-foreground">
      {title}
    </h2>
    {description && (
      <p className="mt-5 text-base lg:text-lg text-muted-foreground leading-relaxed">
        {description}
      </p>
    )}
  </div>
);

export default SectionHeader;
