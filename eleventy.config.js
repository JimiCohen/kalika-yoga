import { readFileSync } from "node:fs";

export default function (cfg) {
  // AI search summary (llms.txt): plain text the owner edits on GitHub in ai-seo/llms.md
  cfg.addGlobalData("aiSeo", () => readFileSync("ai-seo/llms.md", "utf8"));
  cfg.addWatchTarget("ai-seo/");

  ["src/img", "src/admin", "src/styles.css", "src/main.js"].forEach(p => cfg.addPassthroughCopy(p));
  cfg.ignores.add("src/admin/**"); // copied as-is, not rendered as a page

  cfg.addCollection("posts", api => api.getFilteredByGlob("src/reflections/posts/*.md"));
  cfg.addFilter("readableDate", d => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }));
  cfg.addFilter("head", (arr, n) => arr.slice(0, n));

  // Every "Kalika Yoga" on every page (including new blog posts) gets the ™ mark.
  cfg.addTransform("trademark", (content, out) =>
    (out?.endsWith(".html") || out?.endsWith("llms.txt")) ? content.replace(/Kalika Yoga(?!™)/g, "Kalika Yoga™") : content);

  return { dir: { input: "src", output: "_site" }, markdownTemplateEngine: false };
}
