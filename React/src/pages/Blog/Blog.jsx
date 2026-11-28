import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import BlogCard from "../../components/BlogCard/BlogCard";
import { getNormalizedPosts, getCategories } from "../../utils/normalizePosts";

export default function Blog() {
  const posts = useMemo(() => getNormalizedPosts(), []);
  const categories = useMemo(() => getCategories(posts), [posts]);

  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "الكل";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(
    categories.includes(initialCategory) ? initialCategory : "الكل",
  );
  const [viewMode, setViewMode] = useState("grid");

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === "الكل") {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "الكل" || post.category === selectedCategory;

      const normalizedSearch = searchQuery.trim().toLowerCase();
      const matchesSearch =
        normalizedSearch === "" ||
        post.title.toLowerCase().includes(normalizedSearch) ||
        post.excerpt.toLowerCase().includes(normalizedSearch) ||
        post.category.toLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });
  }, [posts, selectedCategory, searchQuery]);

  const handleReset = () => {
    setSearchQuery("");
    setSelectedCategory("الكل");
    setSearchParams({});
  };

  return (
    <div className="py-5">
      <div className="container">
        {/* Page Header */}
        <div className="text-center mb-5">
          <span className="badge rounded-pill badge-category mb-2">
            مدونة عدسة
          </span>
          <h1 className="display-5 fw-bold mb-2">استكشف عالم التصوير</h1>
          <p
            className="text-secondary-light mx-auto"
            style={{ maxWidth: "600px" }}
          >
            ابحث في مكتبة المقالات، صفِّ النتائج حسب التخصص، واختر طريقة العرض
            المناسبة لك.
          </p>
        </div>

        {/* Search & View Controls */}
        <div className="bg-surface p-4 rounded-4 border border-secondary border-opacity-25 mb-4">
          <div className="row g-3 align-items-center">
            <div className="col-lg-6">
              <label htmlFor="blogSearch" className="visually-hidden">
                ابحث عن تدوينة
              </label>
              <input
                id="blogSearch"
                type="text"
                className="form-control search-input rounded-pill"
                placeholder="ابحث عن تدوينة بالعنوان أو الموضوع..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="col-lg-6 d-flex flex-wrap justify-content-lg-end align-items-center gap-2">
              <span className="text-secondary-light small ms-2">
                طريقة العرض:
              </span>
              <div
                className="btn-group"
                role="group"
                aria-label="تغيير طريقة العرض"
              >
                <button
                  type="button"
                  className={`btn btn-outline-accent ${viewMode === "grid" ? "active" : ""}`}
                  onClick={() => setViewMode("grid")}
                >
                  شبكي (Grid)
                </button>
                <button
                  type="button"
                  className={`btn btn-outline-accent ${viewMode === "list" ? "active" : ""}`}
                  onClick={() => setViewMode("list")}
                >
                  قائمة (List)
                </button>
              </div>
            </div>
          </div>

          {/* Category Filter Buttons (without navs & tabs) */}
          <div className="d-flex flex-wrap gap-2 mt-4 pt-3 border-top border-secondary border-opacity-25">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`btn btn-sm rounded-pill px-3 py-2 btn-outline-accent ${
                  selectedCategory === category ? "active" : ""
                }`}
                onClick={() => handleCategoryChange(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Results Info */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <p className="text-secondary-light mb-0">
            عرض <strong className="text-white">{filteredPosts.length}</strong>{" "}
            من أصل <strong className="text-white">{posts.length}</strong> تدوينة
          </p>

          {(searchQuery !== "" || selectedCategory !== "الكل") && (
            <button
              type="button"
              className="btn btn-link text-accent text-decoration-none p-0"
              onClick={handleReset}
            >
              إعادة ضبط الفلتر
            </button>
          )}
        </div>

        {/* Posts List / Grid */}
        {filteredPosts.length === 0 ? (
          <div className="bg-card text-center p-5 rounded-4">
            <h3 className="h4 fw-bold mb-2">لا توجد نتائج مطابقة</h3>
            <p className="text-secondary-light mb-4">
              لم نتمكن من العثور على تدوينات تطابق بحثك الحالي. جرب كلمات مختلفة
              أو اختر تصنيفاً آخر.
            </p>
            <button
              type="button"
              className="btn btn-accent rounded-pill px-4"
              onClick={handleReset}
            >
              عرض جميع التدوينات
            </button>
          </div>
        ) : viewMode === "grid" ? (
          <div className="row g-4">
            {filteredPosts.map((post) => (
              <div className="col-md-6 col-lg-4" key={post.id}>
                <BlogCard post={post} viewMode="grid" />
              </div>
            ))}
          </div>
        ) : (
          <div>
            {filteredPosts.map((post) => (
              <BlogCard key={post.id} post={post} viewMode="list" />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
