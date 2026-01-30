import { PageHeader } from "@/components/content/PageHeader";
import { Section } from "@/components/content/ContentBlock";
import { ExternalLink } from "lucide-react";

export const metadata = {
  title: "Typography | WNP Brand Guidelines",
  description: "WNP typography guidelines featuring Geologica font family with weight specimens and usage examples.",
};

function TypeSpecimen({ weight, weightName, sample }: { weight: number; weightName: string; sample?: string }) {
  const fontWeightClass = weight === 100 ? "font-thin" : weight === 300 ? "font-light" : "font-bold";

  return (
    <div className="mb-12 p-6 bg-white/50 rounded-card">
      <div className="flex items-baseline gap-4 mb-4">
        <span className="text-sm font-bold uppercase tracking-wider text-midnight/60">{weightName}</span>
        <span className="text-xs text-midnight/40">Weight {weight}</span>
      </div>
      <p className={`${fontWeightClass} text-4xl mb-6 break-words`}>
        ABCDEFGHIJKLMNOPQRSTUVWXYZ
      </p>
      <p className={`${fontWeightClass} text-4xl mb-6 break-words`}>
        abcdefghijklmnopqrstuvwxyz
      </p>
      <p className={`${fontWeightClass} text-4xl mb-6`}>
        0123456789
      </p>
      {sample && (
        <p className={`${fontWeightClass} text-2xl text-midnight/80`}>
          {sample}
        </p>
      )}
    </div>
  );
}

function HierarchyExample() {
  return (
    <div className="space-y-8 p-8 bg-white/50 rounded-card">
      <div>
        <p className="text-caption uppercase text-midnight/60 mb-1">HERO HEADLINE</p>
        <h1>Discover your national parks</h1>
      </div>
      <div>
        <p className="text-caption uppercase text-midnight/60 mb-1">SECTION HEADING</p>
        <h2>Explore the wilderness</h2>
      </div>
      <div>
        <p className="text-caption uppercase text-midnight/60 mb-1">SUBHEADING</p>
        <h3>Guided adventures for everyone</h3>
      </div>
      <div>
        <p className="text-caption uppercase text-midnight/60 mb-1">BODY COPY</p>
        <p>
          Some come to immerse themselves in the solace of nature, to journey far beyond the road&apos;s end,
          where the night sky is starlit and the wind whispers through the trees. Others come to learn:
          about history, about ecology, about culture, about the ways of those who came before.
        </p>
      </div>
      <div>
        <p className="text-caption uppercase text-midnight/60 mb-1">CAPTION</p>
        <p className="text-caption uppercase tracking-widest">GRAND CANYON NATIONAL PARK, ARIZONA</p>
      </div>
      <div>
        <p className="text-caption uppercase text-midnight/60 mb-1">BUTTON / CTA</p>
        <button className="bg-spring-blue-dark text-sandstone px-6 py-3 rounded-card text-button font-bold hover:bg-spring-blue-dark/90 transition-colors">
          Plan your visit
        </button>
      </div>
    </div>
  );
}

export default function TypographyPage() {
  return (
    <div>
      <PageHeader
        title="Typography"
        subtitle="Geologica is our primary typeface, chosen for its modern yet approachable character that echoes the geological formations of our national parks."
      />

      <Section title="Font Family">
        <div className="flex items-center gap-4 mb-6">
          <span className="text-2xl font-bold">Geologica</span>
          <a
            href="https://fonts.google.com/specimen/Geologica"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-spring-blue-dark hover:underline text-sm"
          >
            View on Google Fonts
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
        <p className="text-midnight/70 mb-8">
          Geologica is a variable font that provides exceptional flexibility while maintaining consistency
          across all brand communications. We use three primary weights: Thin (100), Light (300), and Bold (700).
        </p>
      </Section>

      <Section title="Weight Specimens">
        <TypeSpecimen
          weight={100}
          weightName="Thin"
          sample="Experience the wonder of western national parks."
        />
        <TypeSpecimen
          weight={300}
          weightName="Light"
          sample="Experience the wonder of western national parks."
        />
        <TypeSpecimen
          weight={700}
          weightName="Bold"
          sample="Experience the wonder of western national parks."
        />
      </Section>

      <Section title="Type Hierarchy">
        <p className="text-midnight/70 mb-8">
          Our type hierarchy creates clear visual structure and guides readers through content naturally.
        </p>
        <HierarchyExample />
      </Section>

      <Section title="Type Scale Reference">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b-2 border-midnight/20">
                <th className="py-3 pr-4 font-bold text-sm uppercase tracking-wider">Element</th>
                <th className="py-3 px-4 font-bold text-sm uppercase tracking-wider">Weight</th>
                <th className="py-3 px-4 font-bold text-sm uppercase tracking-wider">Size</th>
                <th className="py-3 px-4 font-bold text-sm uppercase tracking-wider">Style</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-spring-blue-light/50">
                <td className="py-3 pr-4 font-medium">Hero headlines</td>
                <td className="py-3 px-4">100 (thin)</td>
                <td className="py-3 px-4">3rem / 48px</td>
                <td className="py-3 px-4">Sentence case</td>
              </tr>
              <tr className="border-b border-spring-blue-light/50">
                <td className="py-3 pr-4 font-medium">Section headings</td>
                <td className="py-3 px-4">700 (bold)</td>
                <td className="py-3 px-4">1.5rem / 24px</td>
                <td className="py-3 px-4">Sentence case</td>
              </tr>
              <tr className="border-b border-spring-blue-light/50">
                <td className="py-3 pr-4 font-medium">Subheadings</td>
                <td className="py-3 px-4">700 (bold)</td>
                <td className="py-3 px-4">1.125rem / 18px</td>
                <td className="py-3 px-4">Sentence case</td>
              </tr>
              <tr className="border-b border-spring-blue-light/50">
                <td className="py-3 pr-4 font-medium">Body copy</td>
                <td className="py-3 px-4">300 (light)</td>
                <td className="py-3 px-4">1rem / 16px</td>
                <td className="py-3 px-4">Normal</td>
              </tr>
              <tr className="border-b border-spring-blue-light/50">
                <td className="py-3 pr-4 font-medium">Captions</td>
                <td className="py-3 px-4">300 (light)</td>
                <td className="py-3 px-4">0.75rem / 12px</td>
                <td className="py-3 px-4">ALL CAPS, tracking wide</td>
              </tr>
              <tr className="border-b border-spring-blue-light/50">
                <td className="py-3 pr-4 font-medium">Buttons/CTAs</td>
                <td className="py-3 px-4">700 (bold)</td>
                <td className="py-3 px-4">0.875rem / 14px</td>
                <td className="py-3 px-4">Sentence case</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="Usage Guidelines">
        <div className="space-y-4 text-midnight/80">
          <p>
            <strong>Consistency:</strong> Always use Geologica for all brand communications.
            If Geologica is unavailable, Arial serves as the fallback.
          </p>
          <p>
            <strong>Hierarchy:</strong> Maintain clear distinction between heading levels.
            Never skip heading levels (e.g., don&apos;t go from H1 to H3).
          </p>
          <p>
            <strong>Line length:</strong> For optimal readability, body text should be
            between 50-75 characters per line.
          </p>
          <p>
            <strong>Spacing:</strong> Use generous line height (1.6 for body copy) and
            adequate spacing between paragraphs to improve readability.
          </p>
        </div>
      </Section>
    </div>
  );
}
