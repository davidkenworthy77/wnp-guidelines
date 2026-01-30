import { PageHeader } from "@/components/content/PageHeader";
import { Section, Callout } from "@/components/content/ContentBlock";

export const metadata = {
  title: "Personality & Values | WNP Brand Guidelines",
  description: "The personality traits and core values that guide the WNP brand.",
};

const personalityTraits = [
  {
    trait: "Influential & inspiring",
    description: "We motivate people to explore, learn, and care about national parks.",
  },
  {
    trait: "Thoughtful & respectful",
    description: "We approach everything with care, honoring the lands, cultures, and histories we represent.",
  },
  {
    trait: "Inclusive & inviting",
    description: "We welcome everyone, making parks feel accessible to all visitors.",
  },
  {
    trait: "Relevant & relatable",
    description: "We connect park stories to people's lives in meaningful ways.",
  },
  {
    trait: "Helpful & encouraging",
    description: "We're here to guide and support, never to judge or gatekeep.",
  },
  {
    trait: "Trustworthy & reliable",
    description: "We deliver on our promises and stand behind what we say and sell.",
  },
  {
    trait: "Adventurous & innovative",
    description: "We embrace new ideas while respecting tradition.",
  },
];

const values = [
  {
    value: "Everyone belongs",
    description: "National parks are for all people, and so is WNP. We actively work to make our spaces, products, and communications welcoming to every visitor.",
  },
  {
    value: "Parks are powerful",
    description: "Time in nature transforms people. We believe in the power of parks to heal, inspire, educate, and connect us to something greater than ourselves.",
  },
  {
    value: "Parks must be preserved",
    description: "These places are irreplaceable. We're committed to conservation and ensuring future generations can experience what we experience today.",
  },
  {
    value: "Parks are cool",
    description: "We celebrate the wonder and excitement of national parks. They're not stuffy or boring, they're endlessly fascinating.",
  },
  {
    value: "We're better together",
    description: "Our partnership with the National Park Service and our connections with visitors strengthen everything we do.",
  },
  {
    value: "Learning fosters connection",
    description: "Understanding leads to appreciation. We help people learn about parks because knowledge creates lasting bonds.",
  },
  {
    value: "Humans need nature",
    description: "In our increasingly digital world, the natural experiences parks provide are more important than ever.",
  },
];

export default function PersonalityValuesPage() {
  return (
    <div>
      <PageHeader
        title="Personality & values"
        subtitle="Who we are and what we believe."
      />

      <Section title="Brand personality">
        <p className="mb-8">
          If WNP were a person, these traits would describe them. Our personality should
          come through in everything we create, from the way we write to the experiences
          we design.
        </p>

        <div className="grid gap-4">
          {personalityTraits.map((item, index) => (
            <div
              key={item.trait}
              className="flex items-start gap-4 p-4 bg-white/50 rounded-card border border-midnight/10"
            >
              <div className="w-8 h-8 rounded-full bg-spring-blue-dark text-sandstone flex items-center justify-center font-bold text-sm shrink-0">
                {index + 1}
              </div>
              <div>
                <h3 className="font-bold mb-1">{item.trait}</h3>
                <p className="text-midnight/70 text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Callout variant="blue">
        <h3 className="mb-2">Applying personality</h3>
        <p className="text-midnight/80">
          These traits aren&apos;t just descriptions, they&apos;re decision-making tools.
          When creating content or experiences, ask: &quot;Does this feel influential?
          Inclusive? Adventurous?&quot; If not, adjust until it does.
        </p>
      </Callout>

      <Section title="Core values">
        <p className="mb-8">
          Our values guide our decisions and actions. They represent what we stand for
          and what we won&apos;t compromise on.
        </p>

        <div className="space-y-6">
          {values.map((item) => (
            <div
              key={item.value}
              className="border-l-4 border-ochre pl-6 py-2"
            >
              <h3 className="font-bold mb-2">{item.value}</h3>
              <p className="text-midnight/70">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Values in action">
        <p className="mb-6">
          Values only matter if we act on them. Here are examples of how our values
          show up in practice:
        </p>

        <ul className="space-y-3 text-midnight/80">
          <li className="flex items-start gap-3">
            <span className="text-yucca-dark mt-1">&#10003;</span>
            <p>We ensure our stores and digital experiences are accessible to people with disabilities.</p>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-yucca-dark mt-1">&#10003;</span>
            <p>We donate a significant portion of our proceeds to park conservation projects.</p>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-yucca-dark mt-1">&#10003;</span>
            <p>We train our staff to be knowledgeable guides, not just salespeople.</p>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-yucca-dark mt-1">&#10003;</span>
            <p>We curate products that educate and inspire, not just capitalize on park popularity.</p>
          </li>
          <li className="flex items-start gap-3">
            <span className="text-yucca-dark mt-1">&#10003;</span>
            <p>We represent diverse perspectives and stories in our publications and programs.</p>
          </li>
        </ul>
      </Section>
    </div>
  );
}
