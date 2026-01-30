import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-thin text-midnight mb-4">404</h1>
      <h2 className="text-2xl font-bold text-midnight mb-4">Page not found</h2>
      <p className="text-midnight/70 mb-8 max-w-md">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
        Let&apos;s get you back on the trail.
      </p>
      <Link
        href="/welcome/evolution"
        className="bg-spring-blue-dark text-sandstone px-6 py-3 rounded-card font-bold text-sm hover:bg-spring-blue-dark/90 transition-colors"
      >
        Return to guidelines
      </Link>
    </div>
  );
}
