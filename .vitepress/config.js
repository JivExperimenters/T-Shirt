import { defineConfig } from "vitepress";

export default defineConfig({
  title: "T-Shirt Research",
  description:
    "IS117-007 T-shirt competitive research, screenshot evidence, positioning hypotheses, and website specifications.",
  base: "/T-Shirt/",
  rewrites: { "README.md": "index.md" },
  themeConfig: {
    outline: { level: 2, label: "On This Page" },
    nav: [
      { text: "Research report", link: "/" },
      { text: "Overview", link: "/overview" },
      { text: "Competitors", link: "/competitors" },
      { text: "Specifications", link: "/specifications" },
      { text: "Screenshots", link: "/screenshots" },
        { text: "Build A/B", link: "/build" },
        { text: "Version A", link: "/version-a.html", target: "_blank" },
        { text: "Version B", link: "/version-b.html", target: "_blank" },
    ],
    sidebar: [
      {
        text: "Research",
        items: [
          { text: "Research report", link: "/" },
          { text: "Project overview", link: "/overview" },
          { text: "Competitor comparison", link: "/competitors" },
          { text: "Website specifications", link: "/specifications" },
          { text: "Screenshot evidence", link: "/screenshots" },
          { text: "Method and limitations", link: "/methodology" },
          { text: "Peer feedback", link: "/peer-feedback" },
          { text: "Build A/B record", link: "/build" },
          { text: "Store plan", link: "/plan" },
        ],
      },
    ],
    socialLinks: [
      { icon: "github", link: "https://github.com/JivExperimenters/T-Shirt" },
    ],
  },
});
