import { PageHeader } from "@/components/content/PageHeader";
import { Section, Callout, Blockquote } from "@/components/content/ContentBlock";

export const metadata = {
  title: "Brand Language | WNP Brand Guidelines",
  description: "Guidelines for writing in the WNP voice including headlines, copy, and tone.",
};

const toneOfVoice = [
  { be: "Inclusive & inviting", not: "Overly familiar & slangy" },
  { be: "Informative & clear", not: "Condescending & all-knowing" },
  { be: "Light-hearted & warm", not: "Silly & sappy" },
  { be: "Inspiring & empowering", not: "Shouty & toxically positive" },
  { be: "Open & engaged", not: "Undiscerning & self-important" },
];

export default function BrandLanguagePage() {
  return (
    <div>
      <PageHeader
        title="Brand language"
        subtitle="How we communicate in words."
      />

      <Section title="Tone of voice">
        <p className="mb-6">
          Our voice is consistent across all communications, but tone can shift based on
          context. Whether writing for social media or a formal publication, these principles
          guide how we sound.
        </p>

        <div className="overflow-x-auto mb-8">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b-2 border-midnight/20">
                <th className="py-3 pr-4 font-bold text-sm uppercase tracking-wider text-yucca-dark">Be this</th>
                <th className="py-3 px-4 font-bold text-sm uppercase tracking-wider text-ochre-dark">Not this</th>
              </tr>
            </thead>
            <tbody>
              {toneOfVoice.map((row) => (
                <tr key={row.be} className="border-b border-spring-blue-light/50">
                  <td className="py-4 pr-4 font-medium">{row.be}</td>
                  <td className="py-4 px-4 text-midnight/60">{row.not}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Headlines">
        <p className="mb-6">
          Headlines should be concise, engaging, and true to our voice. Use sentence case
          (capitalize only the first word and proper nouns) for a more approachable feel.
        </p>

        <div className="space-y-4 mb-8">
          <div className="bg-yucca-light/30 rounded-card p-4 border-l-4 border-yucca-dark">
            <p className="text-sm text-midnight/60 mb-1">GOOD</p>
            <p className="font-bold text-lg">Discover what makes the canyon grand</p>
          </div>
          <div className="bg-ochre-light/30 rounded-card p-4 border-l-4 border-ochre-dark">
            <p className="text-sm text-midnight/60 mb-1">AVOID</p>
            <p className="text-lg text-midnight/60">THE MOST AMAZING CANYON YOU&apos;VE EVER SEEN!!!</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-yucca-light/30 rounded-card p-4 border-l-4 border-yucca-dark">
            <p className="text-sm text-midnight/60 mb-1">GOOD</p>
            <p className="font-bold text-lg">Your parks. Your experience.</p>
          </div>
          <div className="bg-ochre-light/30 rounded-card p-4 border-l-4 border-ochre-dark">
            <p className="text-sm text-midnight/60 mb-1">AVOID</p>
            <p className="text-lg text-midnight/60">America&apos;s BEST outdoor adventure awaits YOU!</p>
          </div>
        </div>
      </Section>

      <Section title="Body copy">
        <p className="mb-6">
          Body copy should be clear, informative, and warm. Write like you&apos;re talking to
          a curious friend, not lecturing a student or selling to a customer.
        </p>

        <Blockquote>
          Some come to immerse themselves in the solace of nature, to journey far beyond the
          road&apos;s end, where the night sky is starlit and the wind whispers through the
          trees. Others come to learn: about history, about ecology, about culture, about the
          ways of those who came before and who still have so much to teach.
        </Blockquote>

        <p className="mt-6 mb-6">
          This example shows our voice at its best: evocative without being flowery, inclusive
          of different visitor motivations, and grounded in the real experience of parks.
        </p>
      </Section>

      <Section title="Tagline usage">
        <div className="bg-midnight text-sandstone rounded-card p-8 mb-6 text-center">
          <p className="text-2xl font-bold">Your parks. Your experience.</p>
        </div>

        <p className="mb-6">
          Our tagline can be used in marketing materials, signage, and digital communications.
          Use it as-is; don&apos;t modify or combine it with other phrases.
        </p>
      </Section>

      <Callout variant="purple">
        <h3 className="mb-2">Writing tips</h3>
        <ul className="text-midnight/80 space-y-2">
          <li>&#8594; Use active voice whenever possible</li>
          <li>&#8594; Keep sentences relatively short (under 25 words)</li>
          <li>&#8594; Avoid jargon or insider terms without explanation</li>
          <li>&#8594; Use &quot;you&quot; and &quot;your&quot; to speak directly to the reader</li>
          <li>&#8594; Be specific rather than vague (name the park, describe the feature)</li>
        </ul>
      </Callout>

      <Section title="Words we love">
        <div className="flex flex-wrap gap-2 mb-6">
          {["discover", "explore", "experience", "connect", "wonder", "preserve", "enrich", "inspire", "journey", "story", "adventure", "heritage"].map((word) => (
            <span key={word} className="px-3 py-1 bg-spring-blue-light text-spring-blue-dark rounded-full text-sm font-medium">
              {word}
            </span>
          ))}
        </div>
      </Section>

      <Section title="Words to use carefully">
        <div className="flex flex-wrap gap-2">
          {["amazing", "awesome", "incredible", "perfect", "best", "only", "unique", "exclusive"].map((word) => (
            <span key={word} className="px-3 py-1 bg-ochre-light text-ochre-dark rounded-full text-sm font-medium">
              {word}
            </span>
          ))}
        </div>
        <p className="mt-4 text-midnight/70 text-sm">
          These words aren&apos;t banned, but they should be used sparingly. When overused,
          they lose meaning and can feel like marketing speak.
        </p>
      </Section>
    </div>
  );
}
