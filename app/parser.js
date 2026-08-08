(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.PromptParser = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const CATEGORY_RULES = [
    ["Editorial & Business", /newspaper|minimalism|yellow|orange|seminar/i],
    ["Pop, Youth & Street", /manga|magazine|street|digital|neo-retro/i],
    ["Typography", /mincho|handwritten/i],
    ["Artistic & Avant-Garde", /deformed|watercolor|royal blue|classic|neon|anti-gravity|artifact/i],
    ["Professional & Product", /studio|mockup|premium/i],
    ["Sports & Energy", /sports|athletic|energy/i],
  ];

  function cleanTitle(value) {
    return value
      .replace(/\*\*/g, "")
      .replace(/<[^>]*>/g, "")
      .replace(/:$/, "")
      .trim()
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  }

  function slugify(value) {
    return value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function categoryFor(title) {
    const match = CATEGORY_RULES.find(([, pattern]) => pattern.test(title));
    return match ? match[0] : "Other";
  }

  function parseSource(section) {
    const sourceLine = section.match(/^\*?source:?[^\n]*$/im);
    const sourceArea = sourceLine ? sourceLine[0] : section;
    const markdownLink = sourceArea.match(/\[[^\]]+\]\((https?:\/\/[^)]+)\)/);
    const plainLink = sourceArea.match(/https?:\/\/[^\s)*]+/);
    return markdownLink?.[1] || plainLink?.[0] || "";
  }

  function parsePrompts(markdown) {
    // Some source prompts use H3 even though most use H2 (for example,
    // "Royal blue and red"). Read both levels and keep only sections that
    // actually contain a fenced prompt block.
    const headingPattern = /^#{2,3}\s+(.+)$/gm;
    const headings = [...markdown.matchAll(headingPattern)];

    return headings.flatMap((heading, index) => {
      const rawTitle = heading[1];
      if (/table of contents/i.test(rawTitle)) return [];

      const start = heading.index + heading[0].length;
      const end = headings[index + 1]?.index ?? markdown.length;
      const section = markdown.slice(start, end);
      const code = section.match(/```[^\n]*\n([\s\S]*?)```/);
      if (!code) return [];

      const title = cleanTitle(rawTitle);
      const images = [...section.matchAll(/!\[[^\]]*\]\((https?:\/\/[^)\s]+)\)/g)].map((match) => match[1]);

      return [{
        id: slugify(title),
        title,
        category: categoryFor(title),
        prompt: code[1].trim(),
        images,
        source: parseSource(section),
      }];
    });
  }

  return { parsePrompts, cleanTitle, slugify, categoryFor };
});
