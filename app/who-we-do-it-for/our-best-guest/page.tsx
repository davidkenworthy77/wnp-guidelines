import { PageHeader } from "@/components/content/PageHeader";
import { Section, Callout, Blockquote } from "@/components/content/ContentBlock";

export const metadata = {
  title: "Our Best Guest | WNP Brand Guidelines",
  description: "Understanding our target audience and how to connect with them.",
};

export default function OurBestGuestPage() {
  return (
    <div>
      <PageHeader
        title="Our best guest"
        subtitle="Who we serve and how we connect with them."
      />

      <Section>
        <p className="mb-6">
          Our best guest is someone who sees national parks as more than just scenery.
          They&apos;re curious, engaged, and looking for experiences that enrich their
          understanding of nature, history, and culture. They want to take something
          home that means something, whether that&apos;s knowledge, a memory, or a
          product that tells a story.
        </p>
      </Section>

      <Section title="Who they are">
        <div className="grid gap-6 sm:grid-cols-2 mb-8">
          <div className="bg-white/50 rounded-card p-6 border border-midnight/10">
            <h3 className="text-spring-blue-dark mb-3">The Curious Explorer</h3>
            <p className="text-midnight/70 text-sm mb-4">
              First-time or occasional park visitors who want to make the most of their trip.
              They&apos;re open to discovery and appreciate guidance.
            </p>
            <p className="text-xs text-midnight/50 uppercase tracking-wider">
              Values: Convenience, authenticity, memorable experiences
            </p>
          </div>

          <div className="bg-white/50 rounded-card p-6 border border-midnight/10">
            <h3 className="text-ochre mb-3">The Passionate Enthusiast</h3>
            <p className="text-midnight/70 text-sm mb-4">
              Regular park visitors who have deep connections to specific parks or the
              park system as a whole. They seek expertise and quality.
            </p>
            <p className="text-xs text-midnight/50 uppercase tracking-wider">
              Values: Depth, expertise, exclusive products
            </p>
          </div>

          <div className="bg-white/50 rounded-card p-6 border border-midnight/10">
            <h3 className="text-amethyst mb-3">The Conscious Consumer</h3>
            <p className="text-midnight/70 text-sm mb-4">
              Visitors who care about where their money goes. They want to support
              conservation and are drawn to our mission-driven approach.
            </p>
            <p className="text-xs text-midnight/50 uppercase tracking-wider">
              Values: Sustainability, impact, transparency
            </p>
          </div>

          <div className="bg-white/50 rounded-card p-6 border border-midnight/10">
            <h3 className="text-yucca-dark mb-3">The Family Adventurer</h3>
            <p className="text-midnight/70 text-sm mb-4">
              Parents and grandparents creating meaningful experiences for young
              people. They value education and multi-generational connection.
            </p>
            <p className="text-xs text-midnight/50 uppercase tracking-wider">
              Values: Education, family bonding, accessibility
            </p>
          </div>
        </div>
      </Section>

      <Blockquote>
        &quot;I don&apos;t just want a souvenir. I want something that helps me remember
        what made this place special, and maybe helps me share that with others.&quot;
      </Blockquote>

      <Section title="What they need from us">
        <ul className="space-y-4">
          <li className="flex items-start gap-3">
            <span className="text-ochre mt-1">&#8594;</span>
            <p><strong>Knowledge:</strong> Expert recommendations, interesting facts, and context that deepens their understanding.</p>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-ochre mt-1">&#8594;</span>
            <p><strong>Quality:</strong> Products that reflect the significance of the parks and stand up to their expectations.</p>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-ochre mt-1">&#8594;</span>
            <p><strong>Connection:</strong> A sense that their purchase or participation matters, that they&apos;re part of something bigger.</p>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-ochre mt-1">&#8594;</span>
            <p><strong>Convenience:</strong> Easy access to what they need without friction or confusion.</p>
          </li>
        </ul>
      </Section>

      <Callout variant="purple">
        <h3 className="mb-2">A note on inclusivity</h3>
        <p className="text-midnight/80">
          National parks are for everyone. Our brand voice and visual identity should feel
          welcoming to all visitors, regardless of their background, experience level, or
          how they choose to enjoy the parks. We avoid jargon, insider language, or imagery
          that could make anyone feel like they don&apos;t belong.
        </p>
      </Callout>
    </div>
  );
}
