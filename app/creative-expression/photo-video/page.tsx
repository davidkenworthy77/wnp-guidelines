import Image from "next/image";
import { PageHeader } from "@/components/content/PageHeader";
import { Section, Callout } from "@/components/content/ContentBlock";

export const metadata = {
  title: "Photo & Video Direction | WNP Brand Guidelines",
  description: "Guidelines for photography and videography that represents the WNP brand.",
};

const galleryImages = [
  {
    src: "/images/photography/camping-couple.jpg",
    alt: "Couple camping in the forest at golden hour",
    caption: "Authentic moments of connection",
  },
  {
    src: "/images/photography/canyon-milkyway.jpg",
    alt: "Canyon under the Milky Way night sky",
    caption: "Dramatic landscapes and dark skies",
  },
  {
    src: "/images/photography/campfire-friends.jpg",
    alt: "Friends gathered around a campfire under the stars",
    caption: "Shared experiences in nature",
  },
  {
    src: "/images/photography/desert-tent.jpg",
    alt: "Tent camping in the desert at sunrise with saguaro cacti",
    caption: "Adventure in diverse landscapes",
  },
  {
    src: "/images/photography/joshua-tree-sunset.jpg",
    alt: "Joshua tree silhouette against a colorful sunset",
    caption: "Golden hour lighting",
  },
  {
    src: "/images/photography/saguaro-sunset.jpg",
    alt: "Saguaro cacti silhouetted against a colorful desert sunset",
    caption: "Iconic desert landscapes",
  },
  {
    src: "/images/photography/black-canyon.jpg",
    alt: "Dramatic canyon walls at Black Canyon of the Gunnison",
    caption: "Awe-inspiring geological formations",
  },
  {
    src: "/images/photography/campfire-mugs.jpg",
    alt: "Friends holding mugs around a warm campfire",
    caption: "Cozy moments around the fire",
  },
  {
    src: "/images/photography/horseback-riding.jpg",
    alt: "Couple horseback riding through desert landscape at golden hour",
    caption: "Exploring parks on horseback",
  },
];

export default function PhotoVideoPage() {
  return (
    <div>
      <PageHeader
        title="Photo & video direction"
        subtitle="Visual storytelling that captures the spirit of national parks."
      />

      <Section>
        <p className="mb-6">
          Photography and video are essential to how we communicate the wonder and importance
          of national parks. Our visual content should inspire people to visit, learn, and
          connect with these special places.
        </p>
      </Section>

      <Section title="Example imagery">
        <p className="mb-6 text-midnight/70">
          These images demonstrate the warmth, authenticity, and sense of wonder we strive for in our photography.
        </p>
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="break-inside-avoid group relative overflow-hidden rounded-card"
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={600}
                height={400}
                className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-sandstone text-sm font-medium">{image.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Photography principles">
        <div className="grid gap-6 sm:grid-cols-2 mb-8">
          <div className="bg-white/50 rounded-card p-6 border border-midnight/10">
            <h3 className="text-spring-blue-dark mb-3">Authentic & natural</h3>
            <p className="text-midnight/70 text-sm">
              Capture real moments in real parks. Avoid overly staged or manipulated imagery.
              The parks are stunning enough without heavy-handed editing.
            </p>
          </div>

          <div className="bg-white/50 rounded-card p-6 border border-midnight/10">
            <h3 className="text-ochre mb-3">Inclusive representation</h3>
            <p className="text-midnight/70 text-sm">
              Show diverse visitors enjoying parks in different ways. Parks are for everyone,
              and our imagery should reflect that.
            </p>
          </div>

          <div className="bg-white/50 rounded-card p-6 border border-midnight/10">
            <h3 className="text-amethyst mb-3">Sense of scale & wonder</h3>
            <p className="text-midnight/70 text-sm">
              Include human figures to show scale, but let the landscape be the hero. Capture
              the awe-inspiring quality of these places.
            </p>
          </div>

          <div className="bg-white/50 rounded-card p-6 border border-midnight/10">
            <h3 className="text-yucca-dark mb-3">Storytelling</h3>
            <p className="text-midnight/70 text-sm">
              Go beyond pretty pictures. Show the details, the activities, the learning, the
              connection. Tell stories through images.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Subject matter">
        <div className="space-y-4 mb-8">
          <div className="flex gap-4 items-start">
            <span className="text-yucca-dark font-bold">&#10003;</span>
            <p className="text-midnight/80">
              <strong>Landscapes:</strong> Iconic vistas, hidden gems, seasonal variations, weather and light
            </p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="text-yucca-dark font-bold">&#10003;</span>
            <p className="text-midnight/80">
              <strong>People:</strong> Diverse visitors engaged in activities, learning, exploring, reflecting
            </p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="text-yucca-dark font-bold">&#10003;</span>
            <p className="text-midnight/80">
              <strong>Wildlife:</strong> Animals in natural habitats, respectful distance, authentic behavior
            </p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="text-yucca-dark font-bold">&#10003;</span>
            <p className="text-midnight/80">
              <strong>Details:</strong> Flora, geology, textures, cultural artifacts, signage, architecture
            </p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="text-yucca-dark font-bold">&#10003;</span>
            <p className="text-midnight/80">
              <strong>Operations:</strong> Store interiors, staff interactions, programs in action
            </p>
          </div>
        </div>
      </Section>

      <Callout variant="blue">
        <h3 className="mb-2">Color and mood</h3>
        <p className="text-midnight/80">
          Our photography should feel warm, inviting, and natural. Favor golden hour lighting
          when possible. Avoid heavy filters or dramatic color grading that makes images feel
          artificial. The natural colors of our parks are beautiful enough.
        </p>
      </Callout>

      <Section title="Video guidelines">
        <div className="space-y-6">
          <div className="border-l-4 border-spring-blue pl-6 py-2">
            <h3 className="font-bold mb-2">Pacing</h3>
            <p className="text-midnight/70">
              Match the pace to the content. Contemplative content can be slow; adventure content
              can be dynamic. Don&apos;t rush through beautiful moments.
            </p>
          </div>

          <div className="border-l-4 border-ochre pl-6 py-2">
            <h3 className="font-bold mb-2">Sound</h3>
            <p className="text-midnight/70">
              Natural sound is valuable. Capture the wind, water, wildlife, and silence. Music
              should complement, not overpower, the natural audio landscape.
            </p>
          </div>

          <div className="border-l-4 border-amethyst pl-6 py-2">
            <h3 className="font-bold mb-2">Narration</h3>
            <p className="text-midnight/70">
              If using narration, match our brand voice: informative, warm, inclusive.
              Consider using diverse voices and perspectives.
            </p>
          </div>

          <div className="border-l-4 border-yucca pl-6 py-2">
            <h3 className="font-bold mb-2">Format</h3>
            <p className="text-midnight/70">
              Create for the platform. Vertical for social stories, horizontal for YouTube
              and presentations. Always provide captions for accessibility.
            </p>
          </div>
        </div>
      </Section>

      <Section title="What to avoid">
        <div className="space-y-3 text-midnight/80">
          <div className="flex gap-4 items-start">
            <span className="text-ochre-dark font-bold">&#10007;</span>
            <p>Heavily filtered or over-saturated imagery</p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="text-ochre-dark font-bold">&#10007;</span>
            <p>Stock photos that feel generic or staged</p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="text-ochre-dark font-bold">&#10007;</span>
            <p>Images showing unsafe or prohibited behavior (off-trail hiking, wildlife harassment)</p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="text-ochre-dark font-bold">&#10007;</span>
            <p>Overcrowded scenes that feel stressful rather than inviting</p>
          </div>
          <div className="flex gap-4 items-start">
            <span className="text-ochre-dark font-bold">&#10007;</span>
            <p>Imagery that excludes or tokenizes any group of people</p>
          </div>
        </div>
      </Section>
    </div>
  );
}
