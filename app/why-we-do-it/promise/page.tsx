import { PageHeader } from "@/components/content/PageHeader";
import { Section, Callout } from "@/components/content/ContentBlock";

export const metadata = {
  title: "Brand Promise | WNP Brand Guidelines",
  description: "The WNP brand promise - what we commit to delivering for our guests.",
};

export default function PromisePage() {
  return (
    <div>
      <PageHeader
        title="Brand promise"
        subtitle="What we commit to delivering, every time."
      />

      <Section>
        <div className="bg-midnight text-sandstone rounded-card p-8 mb-8 text-center">
          <p className="text-3xl font-thin leading-relaxed">
            To make your national parks visit better.
          </p>
        </div>
      </Section>

      <Section>
        <p className="mb-6">
          Our brand promise is simple but ambitious. It&apos;s a commitment we make to
          every person who interacts with WNP, whether in a park store, online, or
          through our programs.
        </p>

        <p className="mb-6">
          &quot;Better&quot; means different things to different people, and that&apos;s
          intentional. For some, it means finding the perfect book to deepen their
          understanding of park geology. For others, it&apos;s discovering a gift that
          perfectly captures a memory. For still others, it&apos;s knowing their purchase
          supports conservation.
        </p>
      </Section>

      <Section title="How we deliver on this promise">
        <div className="space-y-6">
          <div className="flex gap-6">
            <div className="w-12 h-12 rounded-full bg-spring-blue-light flex items-center justify-center shrink-0">
              <span className="text-spring-blue-dark text-xl">&#10003;</span>
            </div>
            <div>
              <h3 className="mb-2">Knowledgeable staff</h3>
              <p className="text-midnight/70">
                Our team members can answer questions, make recommendations, and share
                insights that enhance the visitor experience.
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="w-12 h-12 rounded-full bg-ochre-light flex items-center justify-center shrink-0">
              <span className="text-ochre-dark text-xl">&#10003;</span>
            </div>
            <div>
              <h3 className="mb-2">Meaningful products</h3>
              <p className="text-midnight/70">
                Everything we sell has a story and a purpose. We curate quality items
                that educate, inspire, and create lasting memories.
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="w-12 h-12 rounded-full bg-amethyst-light flex items-center justify-center shrink-0">
              <span className="text-amethyst-dark text-xl">&#10003;</span>
            </div>
            <div>
              <h3 className="mb-2">Educational content</h3>
              <p className="text-midnight/70">
                Through publications, programs, and digital resources, we help visitors
                understand and appreciate what makes each park special.
              </p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="w-12 h-12 rounded-full bg-yucca-light flex items-center justify-center shrink-0">
              <span className="text-yucca-dark text-xl">&#10003;</span>
            </div>
            <div>
              <h3 className="mb-2">Conservation impact</h3>
              <p className="text-midnight/70">
                Every interaction with WNP contributes to park preservation, so visitors
                know their engagement makes a difference.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Callout variant="blue">
        <h3 className="mb-2">Living the promise</h3>
        <p className="text-midnight/80">
          This promise should guide every decision we make. When considering a new product,
          ask: &quot;Does this make the park visit better?&quot; When training staff, ask:
          &quot;Are we equipping them to deliver on this promise?&quot; When designing
          experiences, ask: &quot;Is this genuinely helpful or just transactional?&quot;
        </p>
      </Callout>
    </div>
  );
}
