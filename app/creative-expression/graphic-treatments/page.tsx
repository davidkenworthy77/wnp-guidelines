import { PageHeader } from "@/components/content/PageHeader";
import { Section, Callout } from "@/components/content/ContentBlock";

export const metadata = {
  title: "Graphic Treatments | WNP Brand Guidelines",
  description: "Visual design patterns and graphic treatments for the WNP brand.",
};

export default function GraphicTreatmentsPage() {
  return (
    <div>
      <PageHeader
        title="Graphic treatments"
        subtitle="Visual patterns and design elements that reinforce our brand."
      />

      <Section>
        <p className="mb-6">
          Our graphic treatments create visual consistency across all touchpoints. These
          elements work together with typography, color, and photography to create a
          cohesive brand experience.
        </p>
      </Section>

      <Section title="Border radius">
        <p className="mb-6">
          We use consistent rounded corners to create a friendly, approachable feel.
          The standard radius is 0.75rem (12px).
        </p>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-spring-blue h-32 rounded-card flex items-center justify-center text-sandstone font-medium">
            Cards
          </div>
          <div className="bg-ochre h-32 rounded-card flex items-center justify-center text-sandstone font-medium">
            Buttons
          </div>
          <div className="bg-amethyst h-32 rounded-card flex items-center justify-center text-sandstone font-medium">
            Images
          </div>
        </div>
      </Section>

      <Section title="Color blocking">
        <p className="mb-6">
          Use solid color blocks from our palette to create visual hierarchy and interest.
          Light variants work well for backgrounds; dark variants for emphasis.
        </p>

        <div className="space-y-4 mb-8">
          <div className="bg-spring-blue-light p-6 rounded-card">
            <p className="text-midnight font-medium">Light background for content sections</p>
          </div>
          <div className="bg-midnight p-6 rounded-card">
            <p className="text-sandstone font-medium">Dark background for emphasis and contrast</p>
          </div>
          <div className="border-l-4 border-ochre bg-ochre-light/30 p-6 rounded-r-card">
            <p className="text-midnight font-medium">Accent border for callouts and highlights</p>
          </div>
        </div>
      </Section>

      <Section title="Shadows and elevation">
        <p className="mb-6">
          Use subtle shadows to create depth and hierarchy. Shadows should feel natural
          and not overly dramatic.
        </p>

        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-card text-center">
            <p className="text-sm text-midnight/60 mb-2">No shadow</p>
            <p className="font-medium">Flat</p>
          </div>
          <div className="bg-white p-6 rounded-card shadow-md text-center">
            <p className="text-sm text-midnight/60 mb-2">Medium shadow</p>
            <p className="font-medium">Elevated</p>
          </div>
          <div className="bg-white p-6 rounded-card shadow-lg text-center">
            <p className="text-sm text-midnight/60 mb-2">Large shadow</p>
            <p className="font-medium">Modal/Overlay</p>
          </div>
        </div>
      </Section>

      <Section title="Dividers and borders">
        <p className="mb-6">
          Use subtle dividers to separate content sections. Prefer using color and
          spacing over heavy borders.
        </p>

        <div className="space-y-8 mb-8">
          <div>
            <div className="border-b border-spring-blue-light/50 pb-4 mb-4">
              <p className="font-medium">Subtle border divider</p>
            </div>
            <p className="text-midnight/70 text-sm">Best for separating list items or related content</p>
          </div>

          <div>
            <div className="border-b-2 border-midnight/20 pb-4 mb-4">
              <p className="font-medium">Strong border divider</p>
            </div>
            <p className="text-midnight/70 text-sm">Best for separating major sections</p>
          </div>
        </div>
      </Section>

      <Callout variant="orange">
        <h3 className="mb-2">Design principles</h3>
        <ul className="text-midnight/80 space-y-2">
          <li>&#8594; Use whitespace generously to let content breathe</li>
          <li>&#8594; Maintain consistent spacing throughout (use 8px grid)</li>
          <li>&#8594; Let photography and content be the focus, not decorative elements</li>
          <li>&#8594; When in doubt, simplify</li>
        </ul>
      </Callout>

      <Section title="Icon style">
        <p className="mb-6">
          Use simple, line-based icons with consistent stroke weight. Icons should be
          functional, not decorative.
        </p>

        <div className="grid grid-cols-4 sm:grid-cols-6 gap-4 mb-8">
          <div className="aspect-square bg-white rounded-card flex items-center justify-center border border-midnight/10">
            <svg className="w-8 h-8 text-midnight" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <div className="aspect-square bg-white rounded-card flex items-center justify-center border border-midnight/10">
            <svg className="w-8 h-8 text-midnight" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          </div>
          <div className="aspect-square bg-white rounded-card flex items-center justify-center border border-midnight/10">
            <svg className="w-8 h-8 text-midnight" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <div className="aspect-square bg-white rounded-card flex items-center justify-center border border-midnight/10">
            <svg className="w-8 h-8 text-midnight" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <div className="aspect-square bg-white rounded-card flex items-center justify-center border border-midnight/10">
            <svg className="w-8 h-8 text-midnight" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div className="aspect-square bg-white rounded-card flex items-center justify-center border border-midnight/10">
            <svg className="w-8 h-8 text-midnight" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
        </div>
      </Section>
    </div>
  );
}
