import { PageHeader } from "@/components/content/PageHeader";
import { Section, Callout } from "@/components/content/ContentBlock";

export const metadata = {
  title: "Brand Essence | WNP Brand Guidelines",
  description: "The core essence of the WNP brand distilled to its purest form.",
};

export default function EssencePage() {
  return (
    <div>
      <PageHeader
        title="Brand essence"
        subtitle="The heart of who we are, in two words."
      />

      <Section>
        <div className="bg-midnight text-sandstone rounded-card p-12 mb-8 text-center">
          <p className="text-4xl font-thin leading-relaxed">
            Inspirational and enriching.
          </p>
        </div>
      </Section>

      <Section>
        <p className="mb-6">
          Brand essence is the most distilled expression of what a brand stands for. If
          everything else were stripped away, these two words would remain. They should
          infuse every touchpoint, every interaction, every experience.
        </p>
      </Section>

      <Section title="Breaking it down">
        <div className="grid gap-8 sm:grid-cols-2 mb-8">
          <div className="bg-white/50 rounded-card p-6 border border-midnight/10">
            <h3 className="text-spring-blue-dark text-2xl font-thin mb-4">Inspirational</h3>
            <p className="text-midnight/70 mb-4">
              We spark curiosity, wonder, and a desire to explore. We motivate people to
              visit parks, learn more, and take action to protect these places.
            </p>
            <p className="text-sm text-midnight/50">
              Inspiration creates movement. It transforms passive visitors into active
              advocates and curious observers into lifelong learners.
            </p>
          </div>

          <div className="bg-white/50 rounded-card p-6 border border-midnight/10">
            <h3 className="text-ochre text-2xl font-thin mb-4">Enriching</h3>
            <p className="text-midnight/70 mb-4">
              We add value and depth to park experiences. We help people understand more,
              feel more, and remember more about the parks they visit.
            </p>
            <p className="text-sm text-midnight/50">
              Enrichment is tangible. It&apos;s the knowledge gained, the perfect souvenir
              found, the program that changed a perspective.
            </p>
          </div>
        </div>
      </Section>

      <Callout variant="green">
        <h3 className="mb-2">The essence test</h3>
        <p className="text-midnight/80">
          Before launching any new initiative, ask: &quot;Is this inspirational? Is it
          enriching?&quot; If you can&apos;t confidently answer yes to at least one, it
          may not be right for WNP. The best initiatives deliver on both.
        </p>
      </Callout>

      <Section title="Essence in action">
        <p className="mb-6">
          Here&apos;s how our essence shows up in different contexts:
        </p>

        <div className="space-y-6">
          <div className="border-l-4 border-spring-blue pl-6 py-2">
            <h3 className="font-bold mb-2">In our stores</h3>
            <p className="text-midnight/70">
              <strong>Inspirational:</strong> Displays that tell park stories and spark curiosity<br />
              <strong>Enriching:</strong> Staff who share knowledge and help visitors find exactly what they need
            </p>
          </div>

          <div className="border-l-4 border-ochre pl-6 py-2">
            <h3 className="font-bold mb-2">In our products</h3>
            <p className="text-midnight/70">
              <strong>Inspirational:</strong> Items that capture the beauty and significance of parks<br />
              <strong>Enriching:</strong> Products that educate or create lasting memories
            </p>
          </div>

          <div className="border-l-4 border-amethyst pl-6 py-2">
            <h3 className="font-bold mb-2">In our communications</h3>
            <p className="text-midnight/70">
              <strong>Inspirational:</strong> Stories that make people want to visit or revisit parks<br />
              <strong>Enriching:</strong> Content that teaches something new or offers genuine value
            </p>
          </div>

          <div className="border-l-4 border-yucca pl-6 py-2">
            <h3 className="font-bold mb-2">In our programs</h3>
            <p className="text-midnight/70">
              <strong>Inspirational:</strong> Experiences that create awe and wonder<br />
              <strong>Enriching:</strong> Learning opportunities that deepen understanding
            </p>
          </div>
        </div>
      </Section>

      <Section title="Tagline">
        <p className="mb-4">
          Our tagline brings the essence to life in a way visitors can connect with:
        </p>

        <div className="bg-sandstone border-2 border-midnight rounded-card p-6 text-center">
          <p className="text-2xl font-bold text-midnight">
            Your parks. Your experience.
          </p>
        </div>

        <p className="mt-6 text-midnight/70">
          This tagline emphasizes ownership and personalization. The parks belong to everyone,
          and we&apos;re here to help each person create their own meaningful experience.
        </p>
      </Section>
    </div>
  );
}
