import { PageHeader } from "@/components/content/PageHeader";
import { Section, Callout } from "@/components/content/ContentBlock";

export const metadata = {
  title: "Brand Attributes | WNP Brand Guidelines",
  description: "The key attributes and activities that define what Western National Parks does.",
};

const attributes = [
  {
    title: "DIO for Hidden-Gem Parks",
    description: "We manage destination operations for lesser-known park sites, providing retail and visitor services in places that might otherwise go underserved.",
    href: "/what-we-do/dio-hidden-gems",
    color: "spring-blue-dark",
  },
  {
    title: "Curated Retail Products",
    description: "Every product we sell tells a story about the parks. We curate high-quality merchandise that educates, inspires, and creates lasting connections.",
    href: "/what-we-do/retail-products",
    color: "ochre",
  },
  {
    title: "Staff & Team",
    description: "Our team members are park ambassadors, trained not just in retail but in the stories, science, and significance of the places they serve.",
    href: "/what-we-do/staff-team",
    color: "amethyst",
  },
  {
    title: "Educational Programming",
    description: "We develop and deliver educational experiences that bring park stories to life, from school programs to interpretive seminars.",
    href: "/what-we-do/educational-programming",
    color: "yucca-dark",
  },
  {
    title: "Publishing",
    description: "Our award-winning publications help visitors understand and appreciate the parks, from trail guides to comprehensive natural histories.",
    href: "/what-we-do/publishing",
    color: "spring-blue-dark",
  },
  {
    title: "NPS Relationship",
    description: "As an official cooperating association, we work hand-in-hand with the National Park Service to support their mission.",
    href: "/what-we-do/nps-relationship",
    color: "ochre",
  },
  {
    title: "Philanthropy",
    description: "We donate millions annually to park projects, from trail restoration to wildlife research to visitor center improvements.",
    href: "/what-we-do/philanthropy",
    color: "amethyst",
  },
  {
    title: "Conservation",
    description: "We actively support conservation efforts, helping to preserve the natural and cultural resources that make our parks special.",
    href: "/what-we-do/conservation",
    color: "yucca-dark",
  },
];

export default function BrandAttributesPage() {
  return (
    <div>
      <PageHeader
        title="Brand attributes"
        subtitle="The activities and values that define what Western National Parks does."
      />

      <Section>
        <p className="mb-8">
          WNP is more than a retail operation. We are partners in the national park
          experience, contributing to education, conservation, and visitor engagement
          in meaningful ways. Each of these attributes represents a key facet of who we are.
        </p>
      </Section>

      <div className="grid gap-6 sm:grid-cols-2">
        {attributes.map((attr) => (
          <div
            key={attr.title}
            className="bg-white/50 rounded-card p-6 border border-midnight/10 hover:shadow-md transition-shadow"
          >
            <h3 className={`text-${attr.color} mb-3`}>{attr.title}</h3>
            <p className="text-midnight/70 text-sm">{attr.description}</p>
          </div>
        ))}
      </div>

      <Callout variant="green" className="mt-12">
        <h3 className="mb-2">How to talk about what we do</h3>
        <p className="text-midnight/80">
          When describing WNP, lead with impact rather than operations. Instead of &quot;We run
          park stores,&quot; try &quot;We enrich national park experiences and invest in their future.&quot;
          The activities listed here support our purpose; they aren&apos;t the purpose itself.
        </p>
      </Callout>
    </div>
  );
}
