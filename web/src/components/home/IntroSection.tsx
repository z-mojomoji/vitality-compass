import Section from "@/components/layout/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import relaxationLounge from "@/assets/images/relaxation-lounge.webp";
import treatmentRoom from "@/assets/images/treatment-room.webp";

const IntroSection = () => {
  return (
    <Section>
      <SectionHeader
        subtitle="Our Philosophy"
        title="Where modern science meets personalized care"
        description="At Jiva, we believe longevity isn't just about adding years — it's about optimizing every year you live. Our approach combines advanced biomarker analysis, precision medicine, and holistic wellness to create a care plan uniquely yours."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mt-4">
        <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
          <img
            src={relaxationLounge}
            alt="Relaxation lounge with recliners beside floor-to-ceiling windows overlooking greenery"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center gap-6">
          <div className="space-y-4">
            <h3 className="text-xl font-serif text-foreground">
              Science-Led, Human-Centered
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Every journey begins with understanding. Through comprehensive
              biomarker testing and in-depth consultations, we map your unique
              biology to create interventions that work with your body — not
              against it.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-serif text-foreground">
              Beyond Reactive Medicine
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              We shift the paradigm from treating illness to preventing it. Our
              preventive protocols are designed to detect and address health
              risks decades before they manifest, giving you the power to shape
              your future health.
            </p>
          </div>
          <div className="relative rounded-2xl overflow-hidden aspect-[16/9] mt-2">
            <img
              src={treatmentRoom}
              alt="Bright treatment room with a consultation desk and treatment beds"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default IntroSection;
