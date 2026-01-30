import { PageHeader } from "@/components/content/PageHeader";
import { Section, Callout, Blockquote } from "@/components/content/ContentBlock";

export const metadata = {
  title: "Brand Positioning | WNP Brand Guidelines",
  description: "How WNP positions itself in the market and differentiates from competitors.",
};

export default function PositioningPage() {
  return (
    <div>
      <PageHeader
        title="Brand positioning"
        subtitle="How we stand out and where we fit."
      />

      <Section>
        <p className="mb-6">
          Brand positioning defines how we want people to perceive WNP relative to other
          organizations. It&apos;s the space we occupy in people&apos;s minds and what
          makes us distinctly us.
        </p>
      </Section>

      <Section title="Our positioning statement">
        <div className="bg-midnight text-sandstone rounded-card p-8 mb-8">
          <p className="text-xl font-light leading-relaxed">
            For national park visitors who want meaningful, enriching experiences,
            <strong className="font-bold"> WNP </strong>
            is the trusted partner that enhances their connection to the parks through
            curated products, educational programming, and conservation support, unlike
            typical gift shops or tourism companies that prioritize profit over purpose.
          </p>
        </div>
      </Section>

      <Section title="Key differentiators">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="bg-white/50 rounded-card p-6 border border-midnight/10">
            <h3 className="text-spring-blue-dark mb-3">Mission-driven</h3>
            <p className="text-midnight/70 text-sm">
              Unlike commercial retailers, every purchase supports park conservation
              and education. We&apos;re a nonprofit with a cause.
            </p>
          </div>

          <div className="bg-white/50 rounded-card p-6 border border-midnight/10">
            <h3 className="text-ochre mb-3">Expert curation</h3>
            <p className="text-midnight/70 text-sm">
              Our products are carefully selected to tell park stories. We don&apos;t
              just sell merchandise; we sell meaning.
            </p>
          </div>

          <div className="bg-white/50 rounded-card p-6 border border-midnight/10">
            <h3 className="text-amethyst mb-3">Deep relationships</h3>
            <p className="text-midnight/70 text-sm">
              Our partnership with the National Park Service gives us unique insight
              and access that others can&apos;t match.
            </p>
          </div>

          <div className="bg-white/50 rounded-card p-6 border border-midnight/10">
            <h3 className="text-yucca-dark mb-3">Educational focus</h3>
            <p className="text-midnight/70 text-sm">
              We prioritize learning and interpretation, helping visitors understand
              why these places matter.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Competitive landscape">
        <p className="mb-6">
          We operate in a space with several types of competitors:
        </p>

        <div className="space-y-4 mb-8">
          <div className="flex gap-4 items-start">
            <span className="text-midnight/40 w-16 shrink-0 text-sm uppercase tracking-wider">Direct</span>
            <p className="text-midnight/80">
              Other cooperating associations and park-adjacent retailers
            </p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="text-midnight/40 w-16 shrink-0 text-sm uppercase tracking-wider">Indirect</span>
            <p className="text-midnight/80">
              General outdoor retailers (REI, Patagonia), tourism operators, online nature shops
            </p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="text-midnight/40 w-16 shrink-0 text-sm uppercase tracking-wider">Substitute</span>
            <p className="text-midnight/80">
              Amazon, local souvenir shops, direct-from-artist purchases
            </p>
          </div>
        </div>

        <Blockquote>
          We don&apos;t compete on price or convenience. We win on mission, authenticity,
          and the unique value of supporting the parks people love.
        </Blockquote>
      </Section>

      <Callout variant="orange">
        <h3 className="mb-2">Positioning in practice</h3>
        <p className="text-midnight/80">
          When creating marketing messages, always emphasize our mission and impact
          alongside any product or service promotion. Lead with purpose, not just product.
          The question isn&apos;t just &quot;What are you buying?&quot; but &quot;What
          are you supporting?&quot;
        </p>
      </Callout>
    </div>
  );
}
