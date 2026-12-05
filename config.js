import { defineConfig } from "vitepress";

export default defineConfig({
  title: "ComfyCloth 404 — Research, Plan & Build A/B",
  description:
    "IS117-007 T-shirt competitive research, store plan, Build A/B versions, and browser-storage demo checkout.",
  base: "/T-Shirt/",
  ignoreDeadLinks: true,
  rewrites: { "README.md": "index.md" },
  themeConfig: {
    outline: { level: 2, label: "On This Page" },
    nav: [
      { text: "Overview", link: "/" },
      { text: "Build A/B", link: "/build" },
      { text: "Store Plan", link: "/plan" },
      { text: "Career Research", link: "/docs/research/career" },
      { text: "Version A", link: "/version-a.html", target: "_blank" },
      { text: "Version B", link: "/version-b.html", target: "_blank" },
    ],
    sidebar: [
      {
        text: "Research, Plan & Build A/B",
        items: [
          { text: "Overview", link: "/" },
          { text: "Build A/B Record", link: "/build" },
          { text: "Store plan (Dec 1)", link: "/plan" },
          { text: "Competitor comparison", link: "/competitors" },
          { text: "Screenshot evidence", link: "/screenshots" },
          { text: "Method and limitations", link: "/methodology" },
          { text: "Peer feedback", link: "/peer-feedback" },
          { text: "Career and opportunity research", link: "/docs/research/career" },
        ],
      },
    ],
    socialLinks: [
      { icon: "github", link: "https://github.com/JivExperimenters/T-Shirt" },
    ],
  },
});
