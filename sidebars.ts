import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    { type: "doc", id: "index", label: "🏠 Beranda" },
    {
      type: "category",
      label: "🌿 Survival",
      collapsed: false,
      items: [
        {
          type: "category",
          label: "⚒️ Reforge",
          items: [
            "systems/elements",
            "systems/tiers",
            "systems/essences",
            "systems/forgery",
            {
              type: "category",
              label: "📖 Item dan Resep",
              items: ["items/ice", "items/fire", "items/water", "items/wind", "items/nature", "items/nature-materials"],
            },
          ],
        },
        {
          type: "category",
          label: "🏰 Dungeon Elyria",
          items: [
            "dungeons/elyria",
            "dungeons/elyria/joining",
            "dungeons/elyria/stages",
            "dungeons/elyria/boss",
            "dungeons/elyria/rules",
            "dungeons/elyria/rewards",
          ],
        },
        {
          type: "category",
          label: "🔥 World Boss Pyrhos",
          items: ["world-event/overview", "world-event/joining", "world-event/rules", "world-event/bedrock"],
        },
        {
          type: "category",
          label: "🎣 Fishing",
          items: [
            "fishing/guide",
            "fishing/getting-started",
            "fishing/economy",
            "fishing/deliveries",
            "fishing/augments",
            "fishing/bait",
            "fishing/totems",
            "fishing/tournaments",
          ],
        },
      ],
    },
    {
      type: "category",
      label: "⚔️ EcoPVP",
      link: { type: "doc", id: "ecopvp/index" },
      items: [],
    },
  ],
};

export default sidebars;
