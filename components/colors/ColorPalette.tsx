"use client";

import { colors, Color } from "@/lib/constants";
import { ColorSwatch } from "./ColorSwatch";

interface ColorGroupProps {
  title: string;
  description?: string;
  colors: Color[];
  columns?: 2 | 3;
}

function ColorGroup({ title, description, colors, columns = 3 }: ColorGroupProps) {
  return (
    <div className="mb-12">
      <h3 className="mb-2">{title}</h3>
      {description && (
        <p className="text-midnight/70 mb-6">{description}</p>
      )}
      <div className={`grid gap-4 ${columns === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3'}`}>
        {colors.map((color) => (
          <ColorSwatch key={color.hex} color={color} size="large" />
        ))}
      </div>
    </div>
  );
}

interface ColorDetailRowProps {
  color: Color;
}

function ColorDetailRow({ color }: ColorDetailRowProps) {
  return (
    <tr className="border-b border-spring-blue-light/50">
      <td className="py-3 pr-4">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-md border border-midnight/10"
            style={{ backgroundColor: color.hex }}
          />
          <span className="font-medium">{color.name}</span>
        </div>
      </td>
      <td className="py-3 px-4 font-mono text-sm">{color.hex}</td>
      <td className="py-3 px-4 font-mono text-sm">{color.rgb}</td>
      <td className="py-3 px-4 font-mono text-sm">{color.cmyk}</td>
      <td className="py-3 px-4 font-mono text-sm">{color.tailwind}</td>
    </tr>
  );
}

export function ColorPalette() {
  const primaryColors = colors.filter(c => c.category === "primary");
  const springBlue = colors.filter(c => c.tailwind.includes("spring-blue"));
  const amethyst = colors.filter(c => c.tailwind.includes("amethyst"));
  const yucca = colors.filter(c => c.tailwind.includes("yucca"));
  const ochre = colors.filter(c => c.tailwind.includes("ochre"));

  return (
    <div>
      <ColorGroup
        title="Primary Colors"
        description="Sandstone and Midnight form the foundation of the WNP visual identity."
        colors={primaryColors}
        columns={2}
      />

      <div className="mb-12">
        <h2 className="mb-6">Secondary Colors</h2>
        <p className="text-midnight/70 mb-8">
          Each secondary color family includes light, default, and dark variants for flexibility across different applications.
        </p>

        <div className="space-y-12">
          <ColorGroup
            title="Spring Blue"
            colors={springBlue}
          />
          <ColorGroup
            title="Amethyst"
            colors={amethyst}
          />
          <ColorGroup
            title="Yucca"
            colors={yucca}
          />
          <ColorGroup
            title="Ochre"
            colors={ochre}
          />
        </div>
      </div>

      <div className="mb-12">
        <h2 className="mb-6">Color Reference Table</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b-2 border-midnight/20">
                <th className="py-3 pr-4 font-bold text-sm uppercase tracking-wider">Color</th>
                <th className="py-3 px-4 font-bold text-sm uppercase tracking-wider">Hex</th>
                <th className="py-3 px-4 font-bold text-sm uppercase tracking-wider">RGB</th>
                <th className="py-3 px-4 font-bold text-sm uppercase tracking-wider">CMYK</th>
                <th className="py-3 px-4 font-bold text-sm uppercase tracking-wider">Tailwind</th>
              </tr>
            </thead>
            <tbody>
              {colors.map((color) => (
                <ColorDetailRow key={color.hex} color={color} />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h2 className="mb-6">Usage Guidelines</h2>
        <div className="space-y-4 text-midnight/80">
          <p>
            <strong>Backgrounds:</strong> Use Sandstone (#F4F2E4) as the primary background color for digital applications. Midnight (#1A1D21) works well for navigation elements and footers.
          </p>
          <p>
            <strong>Text:</strong> Midnight is the primary text color on light backgrounds. Sandstone should be used for text on dark backgrounds.
          </p>
          <p>
            <strong>Accents:</strong> Secondary colors should be used sparingly to highlight important elements. Ochre works well for calls-to-action and interactive elements.
          </p>
          <p>
            <strong>Accessibility:</strong> Ensure sufficient contrast ratios when combining colors. Light variants should only be used with dark text, and vice versa.
          </p>
        </div>
      </div>
    </div>
  );
}
