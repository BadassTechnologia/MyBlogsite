module.exports = function (eleventyConfig) {

  // Copy static assets and the Decap CMS admin panel as-is
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("admin");
  eleventyConfig.addPassthroughCopy({ "src/_headers": "_headers" });

  // All published posts, newest first
  eleventyConfig.addCollection("posts", function (collectionApi) {
    return collectionApi
      .getFilteredByGlob("src/posts/*.md")
      .filter((post) => !post.data.draft)
      .sort((a, b) => b.date - a.date);
  });

  eleventyConfig.addCollection("latestPosts", function (collectionApi) {
    return collectionApi
      .getFilteredByGlob("src/posts/*.md")
      .filter((post) => !post.data.draft)
      .sort((a, b) => b.date - a.date)
      .slice(0, 3);
  });

  // Posts grouped by category slug -> { tech: [...], finance: [...] }
  eleventyConfig.addCollection("postsByCategory", function (collectionApi) {
    const posts = collectionApi
      .getFilteredByGlob("src/posts/*.md")
      .filter((post) => !post.data.draft);

    const grouped = {};
    posts.forEach((post) => {
      const cat = getDisplayCategory(post.data);
      if (!cat) return;
      if (!grouped[cat]) grouped[cat] = [];
      grouped[cat].push(post);
    });

    Object.keys(grouped).forEach((cat) => {
      grouped[cat].sort((a, b) => b.date - a.date);
    });

    return grouped;
  });

  eleventyConfig.addCollection("topArticles", function (collectionApi) {
    const posts = collectionApi
      .getFilteredByGlob("src/posts/*.md")
      .filter((post) => !post.data.draft);
    const selected = posts.filter((post) => post.data.topArticle || post.data.featured);
    return (selected.length ? selected : posts)
      .sort((a, b) => b.date - a.date)
      .slice(0, 5);
  });

  // Public HTML pages for the sitemap. Drafts, utility output, and the 404
  // recovery page must not be advertised as indexable production content.
  eleventyConfig.addCollection("sitemapPages", function (collectionApi) {
    return collectionApi
      .getAll()
      .filter((item) =>
        item.url
        && item.outputPath
        && item.outputPath.endsWith(".html")
        && !item.data.draft
        && !item.data.noindex
        && !item.data.cat
        && item.url !== "/404.html"
      );
  });

  eleventyConfig.addFilter("limit", function (arr, n) {
    return (arr || []).slice(0, n);
  });

  eleventyConfig.addFilter("readableDate", function (dateObj) {
    if (!dateObj) return "";
    const d = new Date(dateObj);
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  });

  eleventyConfig.addFilter("compactDate", function (dateObj) {
    if (!dateObj) return "";
    const d = new Date(dateObj);
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  });

  eleventyConfig.addFilter("catName", function (slug, cats) {
    const c = (cats || []).find((c) => c.slug === slug);
    if (c) return c.name;
    if (!slug) return "General";
    return String(slug)
      .replace(/[-_]+/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  });

  eleventyConfig.addFilter("absoluteUrl", function (url, base) {
    try {
      return new URL(url, base).toString();
    } catch (e) {
      return url;
    }
  });

  eleventyConfig.addFilter("rfc822Date", function (dateObj) {
    if (!dateObj) return "";
    return new Date(dateObj).toUTCString();
  });

  eleventyConfig.addFilter("json", function (value) {
    return JSON.stringify(value == null ? "" : value)
      .replace(/</g, "\\u003c")
      .replace(/>/g, "\\u003e")
      .replace(/&/g, "\\u0026");
  });

  eleventyConfig.addFilter("isoDate", function (dateObj) {
    if (!dateObj) return "";
    return new Date(dateObj).toISOString();
  });

  eleventyConfig.addFilter("readingTime", function (html) {
    if (!html) return null;
    const text = String(html)
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/&(?:[a-z]+|#\d+|#x[a-f\d]+);/gi, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (!text) return null;
    return Math.max(1, Math.ceil(text.split(" ").length / 200));
  });

  eleventyConfig.addFilter("relatedPosts", function (posts, currentUrl, limit = 3) {
    return (posts || [])
      .filter((post) => post && post.url && post.url !== currentUrl)
      .slice(0, limit);
  });

  eleventyConfig.addFilter("isLatestPost", function (post, latestPosts) {
    return (latestPosts || []).some((latest) => latest.url === post.url);
  });

  eleventyConfig.addFilter("displayCategory", function (data, trending, trendingUntil) {
    const postData = typeof data === "string"
      ? { category: data, trending, trendingUntil }
      : (data || {});
    return getDisplayCategory(postData);
  });

  eleventyConfig.addShortcode("youtubePreview", function (value, title = "YouTube video") {
    return buildYouTubePreview(value, title);
  });

  eleventyConfig.addTransform("responsiveTables", function (content, outputPath) {
    if (!outputPath || !outputPath.endsWith(".html") || !content.includes("<table")) return content;
    return content.replace(/<table\b[^>]*>[\s\S]*?<\/table>/gi, (table) =>
      `<div class="table-scroll" role="region" aria-label="Scrollable data table" tabindex="0">${table}</div>`
    );
  });

  eleventyConfig.addFilter("safeEmbedUrl", function (value) {
    if (!value) return "";
    try {
      const url = new URL(value);
      if (url.protocol !== "https:") return "";
      const host = url.hostname.toLowerCase();
      const isYouTube = ["www.youtube.com", "youtube.com", "www.youtube-nocookie.com"].includes(host)
        && url.pathname.startsWith("/embed/");
      const isVimeo = host === "player.vimeo.com" && url.pathname.startsWith("/video/");
      return isYouTube || isVimeo ? url.toString() : "";
    } catch (error) {
      return "";
    }
  });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
};

function getDisplayCategory(data) {
  const until = data.trendingUntil ? new Date(`${data.trendingUntil}T23:59:59Z`) : null;
  if (data.trending === true && until && !Number.isNaN(until.getTime()) && Date.now() <= until.getTime()) {
    return "trending";
  }
  return data.category || "";
}

function getYouTubeId(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return "";
    let id = "";
    if (["youtu.be", "www.youtu.be"].includes(url.hostname)) id = url.pathname.split("/")[1];
    if (["youtube.com", "www.youtube.com", "m.youtube.com"].includes(url.hostname)) {
      if (url.pathname === "/watch") id = url.searchParams.get("v");
      else id = url.pathname.match(/^\/(?:shorts|embed)\/([^/]+)/)?.[1] || "";
    }
    return /^[A-Za-z0-9_-]{11}$/.test(id || "") ? id : "";
  } catch (error) {
    return "";
  }
}

function buildYouTubePreview(value, title = "YouTube video") {
  const videoId = getYouTubeId(value);
  if (!videoId) return "";
  const safeTitle = escapeHtml(String(title));
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
  const thumbnailUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  return `<figure class="youtube-preview"><button class="youtube-preview-trigger" type="button" data-embed-url="${embedUrl}" aria-label="Play ${safeTitle}"><img src="${thumbnailUrl}" alt="" loading="lazy" decoding="async"><span class="youtube-preview-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 6.5v11l9-5.5z"></path></svg></span><span class="visually-hidden">Play ${safeTitle}</span></button><figcaption>${safeTitle}</figcaption></figure>`;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}
