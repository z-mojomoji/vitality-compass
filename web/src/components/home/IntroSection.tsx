import Section from "@/components/layout/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import relaxationLounge from "@/assets/images/relaxation-lounge.webp";
import treatmentRoom from "@/assets/images/treatment-room.webp";

const IntroSection = () => {
  return (
    <Section>
      <SectionHeader
        subtitle="The Jiva Experience"
        title="Advanced longevity care, in a space designed to restore you"
        description="Longevity isn't just about adding years — it's about how well you live each one. At Jiva, precise diagnostics and physician-led care happen in calm, light-filled rooms, so every visit feels restorative rather than clinical."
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
              A Calm Place to Begin
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Natural light, garden views and quiet lounges give you room to
              slow down from the moment you arrive. We believe a rested body
              and mind are the foundation of lasting vitality — so your care
              starts with feeling at ease.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-serif text-foreground">
              Technology You Can Trust
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Advanced biomarker testing and body-composition analysis reveal
              what's happening beneath the surface. Our physicians explain every
              result in private consultation rooms and turn the data into a
              preventive plan you understand and own.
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
