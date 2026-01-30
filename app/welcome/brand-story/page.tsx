import { PageHeader } from "@/components/content/PageHeader";
import { Section, Blockquote } from "@/components/content/ContentBlock";

export const metadata = {
  title: "Brand Story | WNP Brand Guidelines",
  description: "The story of Western National Parks and our mission to enrich park experiences.",
};

export default function BrandStoryPage() {
  return (
    <div>
      <PageHeader
        title="Brand story"
        subtitle="The narrative that guides everything we do."
      />

      <Section>
        <Blockquote>
          Some come to immerse themselves in the solace of nature, to journey far beyond the road&apos;s
          end, where the night sky is starlit and the wind whispers through the trees. Others come
          to learn: about history, about ecology, about culture, about the ways of those who came
          before and who still have so much to teach.
        </Blockquote>
      </Section>

      <Section>
        <p className="mb-6">
          WNP exists to help all these people get the most out of their national parks visit.
          We operate over 60 park stores, partner with national parks on educational programming,
          publish award-winning books, and donate millions back to the parks we serve.
        </p>

        <p className="mb-6">
          We believe national parks are America&apos;s greatest idea. They are places where the
          extraordinary becomes accessible, where nature and history converge, and where every
          visitor can find something that speaks to their soul.
        </p>

        <p className="mb-6">
          Whether you&apos;re a first-time visitor buying a postcard or a seasoned explorer seeking
          deeper knowledge, we&apos;re here to make your experience more meaningful. We curate
          products that tell the story of the parks. We create educational programs that inspire
          the next generation of stewards. We invest in conservation efforts that protect these
          lands for centuries to come.
        </p>
      </Section>

      <Section title="The parks are changing, and so are we">
        <p className="mb-6">
          Today&apos;s park visitors are more diverse than ever. They&apos;re seeking experiences
          that are authentic, educational, and deeply personal. They want to connect with nature
          and culture in ways that feel relevant to their lives.
        </p>

        <p className="mb-6">
          Our brand reflects this evolution. We&apos;re approachable yet knowledgeable,
          adventurous yet thoughtful, inclusive yet distinctive. We meet visitors where they
          are and invite them to discover more.
        </p>
      </Section>

      <Section title="A story worth telling">
        <p>
          Every interaction with WNP is an opportunity to share this story. From the design
          of our stores to the tone of our social media, from the products we sell to the
          programs we offer, everything should feel connected to our purpose: enriching
          national park experiences while ensuring the vitality of these parks for generations
          to come.
        </p>
      </Section>
    </div>
  );
}
