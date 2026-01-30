import Image from "next/image";
import { PageHeader } from "@/components/content/PageHeader";
import { Section, Callout } from "@/components/content/ContentBlock";

export const metadata = {
  title: "Creative Samples | WNP Brand Guidelines",
  description: "Examples of the WNP brand applied across different media and contexts.",
};

export default function CreativeSamplesPage() {
  return (
    <div>
      <PageHeader
        title="Creative samples"
        subtitle="See how our brand comes to life across different applications."
      />

      <Section>
        <p className="mb-6">
          These samples demonstrate how our brand elements work together in real-world
          applications. Use them as inspiration and reference when creating new materials.
        </p>
      </Section>

      <Section title="Social media">
        <p className="mb-6 text-midnight/70">
          Examples of WNP brand application across social media channels, showing consistent use of photography, typography, and brand elements.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 mb-8">
          <div className="rounded-card overflow-hidden">
            <Image
              src="/images/social-media/social-mockup-1.png"
              alt="WNP social media examples featuring canyon photography and brand messaging"
              width={800}
              height={500}
              className="w-full h-auto"
            />
          </div>
          <div className="rounded-card overflow-hidden">
            <Image
              src="/images/social-media/social-mockup-2.png"
              alt="WNP Channel Islands social media post with coastal imagery and sea lion"
              width={800}
              height={500}
              className="w-full h-auto"
            />
          </div>
          <div className="rounded-card overflow-hidden">
            <Image
              src="/images/social-media/social-mockup-3.png"
              alt="WNP Arizona road trip social post using ochre brand colors"
              width={800}
              height={500}
              className="w-full h-auto"
            />
          </div>
          <div className="rounded-card overflow-hidden">
            <Image
              src="/images/social-media/social-mockup-4.png"
              alt="WNP educational post about bats using amethyst brand colors"
              width={800}
              height={500}
              className="w-full h-auto"
            />
          </div>
        </div>
      </Section>

      <Section title="Merchandise">
        <p className="mb-6 text-midnight/70">
          Examples of branded apparel and accessories featuring the WNP logo and brand elements.
        </p>
        <div className="space-y-6 mb-8">
          <div className="rounded-card overflow-hidden">
            <Image
              src="/images/merchandise/tshirt-yucca.jpg"
              alt="WNP park expert t-shirt in yucca green with logo and cactus brand element"
              width={1600}
              height={900}
              className="w-full h-auto"
            />
          </div>
          <div className="rounded-card overflow-hidden">
            <Image
              src="/images/merchandise/tshirts-collection.jpg"
              alt="WNP t-shirt collection in midnight and sandstone colors with various logo treatments"
              width={1600}
              height={900}
              className="w-full h-auto"
            />
          </div>
          <div className="rounded-card overflow-hidden">
            <Image
              src="/images/merchandise/hats-collection.jpg"
              alt="WNP hat collection in midnight, sandstone, and spring blue with logo variations"
              width={1600}
              height={900}
              className="w-full h-auto"
            />
          </div>
        </div>
      </Section>

      <Callout variant="green">
        <h3 className="mb-2">Need more examples?</h3>
        <p className="text-midnight/80">
          For additional templates and examples, contact the brand team. We can provide
          source files for common applications and help ensure your materials are on-brand.
        </p>
      </Callout>
    </div>
  );
}
