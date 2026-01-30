import { PageHeader } from "@/components/content/PageHeader";
import { Section, Blockquote, Callout } from "@/components/content/ContentBlock";

export const metadata = {
  title: "The Evolution | WNP Brand Guidelines",
  description: "Learn about the evolution of the Western National Parks brand.",
};

export default function EvolutionPage() {
  return (
    <div>
      <PageHeader
        title="The evolution"
        subtitle="How Western National Parks grew from a small nonprofit into a leading partner of the National Park Service."
      />

      <Section>
        <p className="mb-6">
          Western National Parks Association began in 1938 with a simple mission: to support education
          and research in the national parks of the American Southwest. What started as a small
          nonprofit has grown into one of the largest and most impactful cooperating associations
          in the National Park Service system.
        </p>

        <p className="mb-6">
          Over the decades, we&apos;ve evolved alongside the parks we serve. We&apos;ve expanded our
          geographic reach, diversified our programs, and deepened our commitment to conservation,
          education, and park visitor experiences.
        </p>
      </Section>

      <Section title="Our milestones">
        <div className="space-y-6">
          <div className="flex gap-6">
            <div className="text-spring-blue-dark font-bold text-lg w-20 shrink-0">1938</div>
            <p>Founded as a small cooperating association supporting parks in the Southwest.</p>
          </div>
          <div className="flex gap-6">
            <div className="text-spring-blue-dark font-bold text-lg w-20 shrink-0">1960s</div>
            <p>Expanded operations to include publishing and educational programming.</p>
          </div>
          <div className="flex gap-6">
            <div className="text-spring-blue-dark font-bold text-lg w-20 shrink-0">1990s</div>
            <p>Grew to support over 40 park sites across the western United States.</p>
          </div>
          <div className="flex gap-6">
            <div className="text-spring-blue-dark font-bold text-lg w-20 shrink-0">2010s</div>
            <p>Launched new digital initiatives and expanded retail operations.</p>
          </div>
          <div className="flex gap-6">
            <div className="text-spring-blue-dark font-bold text-lg w-20 shrink-0">Today</div>
            <p>Operating in over 60 park locations with a renewed focus on guest experience and conservation.</p>
          </div>
        </div>
      </Section>

      <Callout variant="blue">
        <h3 className="mb-2">Why rebrand now?</h3>
        <p className="text-midnight/80">
          As we approach our 90th anniversary, we recognized the need for a brand that reflects
          both our heritage and our vision for the future. This updated brand system helps us
          connect with new generations of park visitors while honoring our longstanding mission.
        </p>
      </Callout>

      <Section title="Looking forward">
        <p className="mb-6">
          The brand you see throughout these guidelines represents our commitment to being more
          than just a park store operator. We are educators, conservationists, and advocates for
          the transformative power of national parks.
        </p>

        <Blockquote>
          Our brand is the foundation for how we present ourselves to the world. It&apos;s how we
          make every interaction with WNP feel connected, intentional, and true to who we are.
        </Blockquote>
      </Section>
    </div>
  );
}
