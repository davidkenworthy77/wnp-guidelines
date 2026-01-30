import Image from "next/image";
import Link from "next/link";

const sections = [
  {
    title: "Welcome",
    description: "The evolution of our brand and story",
    href: "/welcome/evolution",
    color: "bg-spring-blue-dark",
  },
  {
    title: "What We Do",
    description: "Our brand attributes and mission",
    href: "/what-we-do/brand-attributes",
    color: "bg-spring-blue",
  },
  {
    title: "Who We Do It For",
    description: "Understanding our best guest",
    href: "/who-we-do-it-for/our-best-guest",
    color: "bg-amethyst",
  },
  {
    title: "How We Do It",
    description: "Personality, values, and positioning",
    href: "/how-we-do-it/personality-values",
    color: "bg-amethyst-dark",
  },
  {
    title: "Why We Do It",
    description: "Our promise, purpose, and essence",
    href: "/why-we-do-it/promise",
    color: "bg-yucca-dark",
  },
  {
    title: "Creative Expression",
    description: "Colors, typography, logos, and more",
    href: "/creative-expression/colors",
    color: "bg-ochre",
  },
  {
    title: "Downloads",
    description: "Brand assets and resources",
    href: "/downloads",
    color: "bg-ochre-dark",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[70vh] min-h-[500px] flex items-end">
        {/* Background Image */}
        <Image
          src="/images/hero-canyon.jpg"
          alt="Black Canyon of the Gunnison"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-midnight/30 to-transparent" />

        {/* Content */}
        <div className="relative z-10 w-full px-8 pb-12 md:px-16 md:pb-16">
          <div className="max-w-5xl">
            <Image
              src="/logos/wnp-logo-primary.png"
              alt="Western National Parks"
              width={200}
              height={64}
              className="mb-6"
            />
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-sandstone leading-[0.9] tracking-tight">
              Brand<br />platform
            </h1>
          </div>
        </div>
      </div>

      {/* Directory Section */}
      <div className="bg-sandstone px-8 py-16 md:px-16">
        <div className="max-w-5xl mx-auto">
          <p className="text-xl text-midnight/70 mb-12 max-w-2xl">
            Welcome to the Western National Parks brand guidelines. This resource will help you
            understand and apply our brand consistently across all touchpoints.
          </p>

          {/* Navigation Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {sections.map((section) => (
              <Link
                key={section.href}
                href={section.href}
                className={`${section.color} group relative rounded-card p-6 text-sandstone transition-all hover:scale-[1.02] hover:shadow-xl`}
              >
                <h2 className="text-xl font-bold mb-2">{section.title}</h2>
                <p className="text-sandstone/80 text-sm">{section.description}</p>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-midnight px-8 py-8 md:px-16">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sandstone/60 text-sm">
            © {new Date().getFullYear()} Western National Parks. All rights reserved.
          </p>
          <p className="text-sandstone/40 text-xs">
            Bringing people and parks together since 1938.
          </p>
        </div>
      </div>
    </div>
  );
}
