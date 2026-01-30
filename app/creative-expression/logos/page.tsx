import { PageHeader } from "@/components/content/PageHeader";
import { LogoGrid } from "@/components/logos/LogoGrid";

export const metadata = {
  title: "Logo System | WNP Brand Guidelines",
  description: "WNP logo system including primary logos, icons, and sub-brand logos with download links.",
};

export default function LogosPage() {
  return (
    <div>
      <PageHeader
        title="Logo system"
        subtitle="Our logo represents the spirit of Western National Parks. Download assets directly or toggle backgrounds to preview how logos appear in different contexts."
      />
      <LogoGrid />
    </div>
  );
}
