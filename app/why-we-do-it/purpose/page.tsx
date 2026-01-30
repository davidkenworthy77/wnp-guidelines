import { PageHeader } from "@/components/content/PageHeader";
import { Section, Blockquote } from "@/components/content/ContentBlock";

export const metadata = {
  title: "Brand Purpose | WNP Brand Guidelines",
  description: "The deeper purpose that drives everything WNP does.",
};

export default function PurposePage() {
  return (
    <div>
      <PageHeader
        title="Brand purpose"
        subtitle="Why we exist beyond making sales."
      />

      <Section>
        <div className="bg-midnight text-sandstone rounded-card p-8 mb-8 text-center">
          <p className="text-2xl font-thin leading-relaxed mb-4">
            To enrich national park experiences while ensuring the vitality of these parks for generations to come.
          </p>
        </div>
      </Section>

      <Section>
        <p className="mb-6">
          Our purpose has two parts, and both are equally important:
        </p>

        <div className="grid gap-6 sm:grid-cols-2 mb-8">
          <div className="bg-spring-blue-light/50 rounded-card p-6 border-l-4 border-spring-blue-dark">
            <h3 className="text-spring-blue-dark mb-3">Enrich experiences</h3>
            <p className="text-midnight/70 text-sm">
              We make today&apos;s park visits more meaningful through knowledge,
              products, and services that deepen connection and understanding.
            </p>
          </div>

          <div className="bg-yucca-light/50 rounded-card p-6 border-l-4 border-yucca-dark">
            <h3 className="text-yucca-dark mb-3">Ensure vitality</h3>
            <p className="text-midnight/70 text-sm">
              We invest in the long-term health of parks through conservation funding,
              educational programming, and sustainable practices.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Purpose vs. mission">
        <p className="mb-6">
          Our purpose is our &quot;why&quot;, the deeper motivation behind our work. Our
          mission describes what we do and how we do it. Together, they create a complete
          picture of WNP:
        </p>

        <div className="space-y-4 mb-8">
          <div className="flex gap-4 items-start">
            <span className="text-ochre font-bold w-20 shrink-0">Purpose</span>
            <p className="text-midnight/80">
              Enrich experiences, ensure vitality (the why)
            </p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="text-ochre font-bold w-20 shrink-0">Mission</span>
            <p className="text-midnight/80">
              Operate park stores, publish books, run programs, donate to parks (the what)
            </p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="text-ochre font-bold w-20 shrink-0">Vision</span>
            <p className="text-midnight/80">
              A future where every person has the opportunity to experience the transformative
              power of national parks (the dream)
            </p>
          </div>
        </div>
      </Section>

      <Blockquote>
        Purpose-driven organizations outperform those focused solely on profit. Our purpose
        isn&apos;t just idealistic, it&apos;s our competitive advantage.
      </Blockquote>

      <Section title="Living our purpose">
        <p className="mb-6">
          Every aspect of WNP should connect back to this purpose. Some questions to ask:
        </p>

        <ul className="space-y-3 text-midnight/80">
          <li className="flex items-start gap-3">
            <span className="text-spring-blue-dark mt-1">&#8594;</span>
            <p>Does this product or service genuinely enrich the park experience?</p>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-spring-blue-dark mt-1">&#8594;</span>
            <p>How does this decision contribute to park vitality?</p>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-spring-blue-dark mt-1">&#8594;</span>
            <p>Are we thinking about both today&apos;s visitors and future generations?</p>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-spring-blue-dark mt-1">&#8594;</span>
            <p>Would we be proud to explain how this aligns with our purpose?</p>
          </li>
        </ul>
      </Section>
    </div>
  );
}
