"use client";

import { useState } from "react";
import { logos } from "@/lib/constants";
import { LogoCard } from "./LogoCard";
import { BackgroundToggle } from "./BackgroundToggle";

export function LogoGrid() {
  const [isDark, setIsDark] = useState(false);

  const primaryLogos = logos.filter((l) => l.category === "primary");
  const subbrandLogos = logos.filter((l) => l.category === "subbrand");

  return (
    <div>
      <BackgroundToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} />

      <section className="mb-12">
        <h2 className="mb-6">Primary Logos</h2>
        <p className="text-midnight/70 mb-6">
          The primary WNP logo should be used in most applications. Choose horizontal or stacked
          based on the available space and context.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {primaryLogos.map((logo) => (
            <LogoCard key={logo.filename} logo={logo} isDark={isDark} />
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-6">Sub-brand Logos</h2>
        <p className="text-midnight/70 mb-6">
          Sub-brand logos represent specific programs and initiatives within WNP.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subbrandLogos.map((logo) => (
            <LogoCard key={logo.filename} logo={logo} isDark={isDark} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-6">Usage Guidelines</h2>
        <div className="space-y-4 text-midnight/80">
          <p>
            <strong>Clear space:</strong> Maintain a minimum clear space around the logo equal to
            the height of the &quot;W&quot; in WNP.
          </p>
          <p>
            <strong>Minimum size:</strong> The logo should never be displayed smaller than 100px
            wide for digital applications.
          </p>
          <p>
            <strong>Color usage:</strong> Use the full-color logo on light backgrounds and the
            white version on dark backgrounds or photography.
          </p>
          <p>
            <strong>Don&apos;t:</strong> Stretch, rotate, add effects, change colors, or place on
            busy backgrounds that reduce legibility.
          </p>
        </div>
      </section>
    </div>
  );
}
