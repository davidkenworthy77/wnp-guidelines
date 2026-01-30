import { PageHeader } from "@/components/content/PageHeader";
import { Section, Callout } from "@/components/content/ContentBlock";

export const metadata = {
  title: "Platform Hierarchy | WNP Brand Guidelines",
  description: "Understanding the WNP brand architecture and sub-brand relationships.",
};

export default function PlatformHierarchyPage() {
  return (
    <div>
      <PageHeader
        title="Platform hierarchy"
        subtitle="How our brand ecosystem works together."
      />

      <Section>
        <p className="mb-6">
          WNP operates as a master brand with several sub-brands and programs beneath it.
          Understanding this hierarchy is essential for maintaining brand consistency while
          allowing individual programs to express their unique personalities.
        </p>
      </Section>

      <Section title="The master brand">
        <p className="mb-6">
          Western National Parks (WNP) is the parent brand that encompasses all of our
          activities. It represents our mission, values, and overall identity. The master
          brand should be present in all communications to reinforce our organizational
          strength and unified purpose.
        </p>

        <div className="bg-white/50 rounded-card p-6 mb-6 border border-midnight/10">
          <h3 className="text-midnight mb-2">WNP Master Brand</h3>
          <p className="text-midnight/70 text-sm">
            The overarching identity that connects all programs, products, and initiatives.
          </p>
        </div>
      </Section>

      <Section title="Sub-brands & programs">
        <p className="mb-6">
          Our sub-brands operate within the WNP ecosystem but have their own distinct
          identities. These brands serve specific audiences or purposes while remaining
          connected to the master brand through shared values and visual elements.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="bg-white/50 rounded-card p-6 border border-midnight/10">
            <h3 className="text-spring-blue-dark mb-2">Your American West</h3>
            <p className="text-midnight/70 text-sm">
              Premium product line celebrating western heritage and craftsmanship.
            </p>
          </div>

          <div className="bg-white/50 rounded-card p-6 border border-midnight/10">
            <h3 className="text-ochre-dark mb-2">Hubbell Trading Post</h3>
            <p className="text-midnight/70 text-sm">
              Historic trading post featuring Native American arts and crafts.
            </p>
          </div>

          <div className="bg-white/50 rounded-card p-6 border border-midnight/10">
            <h3 className="text-yucca-dark mb-2">Park Protector</h3>
            <p className="text-midnight/70 text-sm">
              Conservation-focused membership and giving program.
            </p>
          </div>

          <div className="bg-white/50 rounded-card p-6 border border-midnight/10">
            <h3 className="text-yucca mb-2">Junior Ranger</h3>
            <p className="text-midnight/70 text-sm">
              Youth education and engagement program.
            </p>
          </div>

          <div className="bg-white/50 rounded-card p-6 border border-midnight/10">
            <h3 className="text-amethyst-dark mb-2">TerraSync</h3>
            <p className="text-midnight/70 text-sm">
              Technology and digital experience initiatives.
            </p>
          </div>

          <div className="bg-white/50 rounded-card p-6 border border-midnight/10">
            <h3 className="text-ochre mb-2">National Parks Store</h3>
            <p className="text-midnight/70 text-sm">
              E-commerce and retail platform.
            </p>
          </div>
        </div>
      </Section>

      <Callout variant="orange">
        <h3 className="mb-2">Co-branding guidelines</h3>
        <p className="text-midnight/80">
          When using sub-brand logos alongside the WNP master brand, ensure the WNP logo
          appears prominently and follows proper clear space requirements. Sub-brand logos
          should complement, not overshadow, the master brand presence.
        </p>
      </Callout>

      <Section title="Brand endorsement levels">
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="w-24 shrink-0 font-bold text-spring-blue-dark">Strong</div>
            <p className="text-midnight/80">
              Programs that carry the WNP name directly (e.g., &quot;WNP Education&quot;)
            </p>
          </div>
          <div className="flex gap-4">
            <div className="w-24 shrink-0 font-bold text-spring-blue-dark">Endorsed</div>
            <p className="text-midnight/80">
              Sub-brands with &quot;A WNP Program&quot; tagline
            </p>
          </div>
          <div className="flex gap-4">
            <div className="w-24 shrink-0 font-bold text-spring-blue-dark">Independent</div>
            <p className="text-midnight/80">
              Brands that operate with subtle WNP connection for strategic reasons
            </p>
          </div>
        </div>
      </Section>
    </div>
  );
}
