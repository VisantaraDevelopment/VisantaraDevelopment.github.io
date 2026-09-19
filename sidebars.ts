import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    { type: "doc", id: "index", label: "🏠 Beranda" },
    {
      type: "category",
      label: "📖 Panduan Forgery",
      collapsed: false,
      items: [
        "systems/elements",
        "systems/tiers",
        "systems/essences",
        "systems/forgery",
      ],
    },
    {
      type: "category",
      label: "⚔️ Item & Recipe",
      collapsed: false,
      items: ["items/ice", "items/fire", "items/water", "items/wind", "items/nature", "items/nature-materials"],
    },
    {
      type: "category",
      label: "🔥 World Event",
      collapsed: false,
      items: ["world-event/overview", "world-event/joining", "world-event/rules", "world-event/bedrock"],
    },
  ],
};

export default sidebars;
