import { PageHeader } from "@/components/content/PageHeader";
import { ColorPalette } from "@/components/colors/ColorPalette";

export const metadata = {
  title: "Color Palette | WNP Brand Guidelines",
  description: "WNP brand color palette including primary and secondary colors with hex, RGB, and CMYK values.",
};

export default function ColorsPage() {
  return (
    <div>
      <PageHeader
        title="Color palette"
        subtitle="Our color palette reflects the natural beauty of the western national parks. Click any swatch to copy its hex value."
      />
      <ColorPalette />
    </div>
  );
}
