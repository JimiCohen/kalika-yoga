export default function (cfg) {
  ["src/img", "src/admin", "src/styles.css", "src/main.js"].forEach(p => cfg.addPassthroughCopy(p));
  cfg.ignores.add("src/admin/**"); // copied as-is, not rendered as a page

  cfg.addCollection("posts", api => api.getFilteredByGlob("src/reflections/posts/*.md"));
  cfg.addFilter("readableDate", d => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }));
  cfg.addFilter("head", (arr, n) => arr.slice(0, n));

  // Every "Kalika Yoga" on every page (including new blog posts) gets the ™ mark.
  cfg.addTransform("trademark", (content, out) =>
    out?.endsWith(".html") ? content.replace(/Kalika Yoga(?!™)/g, "Kalika Yoga™") : content);

  return { dir: { input: "src", output: "_site" }, markdownTemplateEngine: false };
}
