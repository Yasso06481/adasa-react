import rawData from "../data/blogs.json";

export function getNormalizedPosts() {
  const list = Array.isArray(rawData)
    ? rawData
    : rawData.posts || rawData.blogs || rawData.articles || rawData.data || [];

  return list.map((item, index) => {
    const authorName =
      typeof item.author === "string"
        ? item.author
        : item.author?.name || "فريق عدسة";

    const authorRole =
      typeof item.author === "object" && item.author?.role
        ? item.author.role
        : "كاتب ومصور";

    const rawImage =
      item.image ||
      item.coverImage ||
      item.thumbnail ||
      "/Screenshot 2026-11-28 182931.png";

    const image =
      rawImage.startsWith("http://") ||
      rawImage.startsWith("https://") ||
      rawImage.startsWith("/")
        ? rawImage
        : `/${rawImage}`;

    return {
      id: item.id ?? index + 1,
      title: item.title || "مقال بدون عنوان",
      excerpt:
        item.excerpt ||
        item.description ||
        item.summary ||
        (item.content ? `${item.content.slice(0, 140)}...` : ""),
      content: item.content || item.body || item.description || "",
      category: item.category || "عام",
      authorName,
      authorRole,
      date: item.date || item.createdAt || item.publishedAt || "2026",
      readTime: item.readTime || "5 دقائق",
      featured: Boolean(item.featured),
      tags: Array.isArray(item.tags) ? item.tags : [],
      image,
    };
  });
}

export function getCategories(posts) {
  const uniqueCategories = new Set(
    posts.map((post) => post.category).filter(Boolean),
  );
  return ["الكل", ...Array.from(uniqueCategories)];
}
