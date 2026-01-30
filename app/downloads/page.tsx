"use client";

import { useState } from "react";
import { PageHeader } from "@/components/content/PageHeader";
import { CategoryFilter, AssetCategory } from "@/components/downloads/CategoryFilter";
import { AssetCard, Asset } from "@/components/downloads/AssetCard";

const assets: Asset[] = [
  // Logos - Primary
  {
    id: "logo-primary-horizontal-black",
    name: "Primary Logo (Black)",
    description: "Horizontal primary logo in black for use on light backgrounds.",
    category: "logos",
    fileType: "png",
    filename: "wnp-primary-horizontal-black.png",
    path: "/logos",
  },
  {
    id: "logo-primary-horizontal-white",
    name: "Primary Logo (White)",
    description: "Horizontal primary logo in white for use on dark backgrounds.",
    category: "logos",
    fileType: "png",
    filename: "wnp-primary-horizontal-white.png",
    path: "/logos",
  },
  {
    id: "logo-stacked-black",
    name: "Stacked Logo (Black)",
    description: "Stacked/vertical logo in black for use on light backgrounds.",
    category: "logos",
    fileType: "png",
    filename: "wnp-stacked-black.png",
    path: "/logos",
  },
  {
    id: "logo-stacked-white",
    name: "Stacked Logo (White)",
    description: "Stacked/vertical logo in white for use on dark backgrounds.",
    category: "logos",
    fileType: "png",
    filename: "wnp-stacked-white.png",
    path: "/logos",
  },
  // Logos - Sub-brands
  {
    id: "logo-american-west",
    name: "Your American West",
    description: "Sub-brand logo for Your American West program.",
    category: "logos",
    fileType: "png",
    filename: "your-american-west.png",
    path: "/logos",
  },
  {
    id: "logo-hubbell",
    name: "Hubbell Trading Post",
    description: "Sub-brand logo for Hubbell Trading Post.",
    category: "logos",
    fileType: "png",
    filename: "hubbell-trading-post.png",
    path: "/logos",
  },
  {
    id: "logo-park-protector",
    name: "Park Protector",
    description: "Sub-brand logo for Park Protector program.",
    category: "logos",
    fileType: "png",
    filename: "park-protector.png",
    path: "/logos",
  },
  {
    id: "logo-junior-ranger",
    name: "Junior Ranger",
    description: "Sub-brand logo for Junior Ranger program.",
    category: "logos",
    fileType: "png",
    filename: "junior-ranger.png",
    path: "/logos",
  },
  {
    id: "logo-terrasync",
    name: "TerraSync",
    description: "Sub-brand logo for TerraSync initiative.",
    category: "logos",
    fileType: "png",
    filename: "terrasync.png",
    path: "/logos",
  },
  {
    id: "logo-national-parks-store",
    name: "National Parks Store",
    description: "Sub-brand logo for The National Parks Store.",
    category: "logos",
    fileType: "png",
    filename: "national-parks-store.png",
    path: "/logos",
  },
  // Colors
  {
    id: "colors-css",
    name: "CSS Variables",
    description: "CSS custom properties file with all brand colors as variables.",
    category: "colors",
    fileType: "css",
    filename: "wnp-colors.css",
  },
  {
    id: "colors-tailwind",
    name: "Tailwind Config",
    description: "Tailwind CSS configuration file with all WNP brand colors pre-configured.",
    category: "colors",
    fileType: "css",
    filename: "tailwind-colors.js",
  },
  // Typography
  {
    id: "typography-google",
    name: "Geologica Font",
    description: "Link to Geologica font family on Google Fonts. Free to use for all WNP projects.",
    category: "typography",
    fileType: "link",
    url: "https://fonts.google.com/specimen/Geologica",
  },
  // Photography
  {
    id: "photo-camping-couple",
    name: "Camping Couple",
    description: "Couple camping in the forest at golden hour.",
    category: "photography",
    fileType: "jpg",
    filename: "camping-couple.jpg",
    path: "/images/photography",
  },
  {
    id: "photo-canyon-milkyway",
    name: "Canyon Milky Way",
    description: "Canyon under the Milky Way night sky.",
    category: "photography",
    fileType: "jpg",
    filename: "canyon-milkyway.jpg",
    path: "/images/photography",
  },
  {
    id: "photo-campfire-friends",
    name: "Campfire Friends",
    description: "Friends gathered around a campfire under the stars.",
    category: "photography",
    fileType: "jpg",
    filename: "campfire-friends.jpg",
    path: "/images/photography",
  },
  {
    id: "photo-desert-tent",
    name: "Desert Tent",
    description: "Tent camping in the desert at sunrise with saguaro cacti.",
    category: "photography",
    fileType: "jpg",
    filename: "desert-tent.jpg",
    path: "/images/photography",
  },
  {
    id: "photo-joshua-tree",
    name: "Joshua Tree Sunset",
    description: "Joshua tree silhouette against a colorful sunset.",
    category: "photography",
    fileType: "jpg",
    filename: "joshua-tree-sunset.jpg",
    path: "/images/photography",
  },
  {
    id: "photo-saguaro-sunset",
    name: "Saguaro Sunset",
    description: "Saguaro cacti silhouetted against a colorful desert sunset.",
    category: "photography",
    fileType: "jpg",
    filename: "saguaro-sunset.jpg",
    path: "/images/photography",
  },
  {
    id: "photo-black-canyon",
    name: "Black Canyon",
    description: "Dramatic canyon walls at Black Canyon of the Gunnison.",
    category: "photography",
    fileType: "jpg",
    filename: "black-canyon.jpg",
    path: "/images/photography",
  },
  {
    id: "photo-campfire-mugs",
    name: "Campfire Mugs",
    description: "Friends holding mugs around a warm campfire.",
    category: "photography",
    fileType: "jpg",
    filename: "campfire-mugs.jpg",
    path: "/images/photography",
  },
  {
    id: "photo-horseback",
    name: "Horseback Riding",
    description: "Couple horseback riding through desert landscape at golden hour.",
    category: "photography",
    fileType: "jpg",
    filename: "horseback-riding.jpg",
    path: "/images/photography",
  },
  // Templates - Social Media
  {
    id: "template-social-1",
    name: "Social Media Template 1",
    description: "Canyon photography with WNP brand messaging and lifestyle imagery.",
    category: "templates",
    fileType: "png",
    filename: "social-mockup-1.png",
    path: "/images/social-media",
  },
  {
    id: "template-social-2",
    name: "Social Media Template 2",
    description: "Channel Islands post with coastal imagery and wildlife.",
    category: "templates",
    fileType: "png",
    filename: "social-mockup-2.png",
    path: "/images/social-media",
  },
  {
    id: "template-social-3",
    name: "Social Media Template 3",
    description: "Arizona road trip themed post using ochre brand colors.",
    category: "templates",
    fileType: "png",
    filename: "social-mockup-3.png",
    path: "/images/social-media",
  },
  {
    id: "template-social-4",
    name: "Social Media Template 4",
    description: "Educational post about bats using amethyst brand colors.",
    category: "templates",
    fileType: "png",
    filename: "social-mockup-4.png",
    path: "/images/social-media",
  },
  // Templates - Merchandise
  {
    id: "merch-tshirt-yucca",
    name: "Park Expert T-Shirt",
    description: "T-shirt mockup in yucca green with WNP branding.",
    category: "templates",
    fileType: "jpg",
    filename: "tshirt-yucca.jpg",
    path: "/images/merchandise",
  },
  {
    id: "merch-tshirts",
    name: "T-Shirt Collection",
    description: "T-shirt collection showing various logo treatments and colors.",
    category: "templates",
    fileType: "jpg",
    filename: "tshirts-collection.jpg",
    path: "/images/merchandise",
  },
  {
    id: "merch-hats",
    name: "Hat Collection",
    description: "Hat collection in midnight, sandstone, and spring blue.",
    category: "templates",
    fileType: "jpg",
    filename: "hats-collection.jpg",
    path: "/images/merchandise",
  },
];

export default function DownloadsPage() {
  const [activeCategory, setActiveCategory] = useState<AssetCategory>("all");

  const filteredAssets = activeCategory === "all"
    ? assets
    : assets.filter((asset) => asset.category === activeCategory);

  return (
    <div>
      <PageHeader
        title="Downloads"
        subtitle="Download brand assets, templates, and resources. All files are optimized for digital and print use."
      />

      <CategoryFilter
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAssets.map((asset) => (
          <AssetCard key={asset.id} asset={asset} />
        ))}
      </div>

      {filteredAssets.length === 0 && (
        <div className="text-center py-12">
          <p className="text-midnight/50">No assets found in this category.</p>
        </div>
      )}
    </div>
  );
}
