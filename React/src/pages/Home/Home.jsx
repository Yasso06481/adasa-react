import { Link } from "react-router-dom";
import BlogCard from "../../components/BlogCard/BlogCard";
import { getNormalizedPosts, getCategories } from "../../utils/normalizePosts";

export default function Home() {
  const posts = getNormalizedPosts();
  const categories = getCategories(posts).filter((cat) => cat !== "الكل");

  const featuredPosts = posts.filter((post) => post.featured);
  const displayedPosts = (
    featuredPosts.length > 0 ? featuredPosts : posts
  ).slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section py-5">
        <div className="container py-lg-5">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <span className="badge rounded-pill badge-category mb-3">
                مرحباً بك في مدونة عدسة
              </span>
              <h1 className="display-4 fw-bold mb-3">
                اكتشف أسرار{" "}
                <span className="text-accent">التصوير الفوتوغرافي</span>{" "}
                الاحترافي
              </h1>
              <p className="lead text-secondary-light mb-4">
                دروس عملية ومقالات متخصصة في الإضاءة، تكوين الصورة، اختيار
                العدسات، وتعديل الألوان لمساعدتك على تطوير رؤيتك البصرية.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link
                  to="/blog"
                  className="btn btn-accent btn-lg px-4 rounded-pill"
                >
                  استكشف المقالات
                </Link>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="bg-card p-4 rounded-4">
                <img
                  src="/Screenshot 2026-11-28 184208.png"
                  alt="كاميرا احترافية"
                  className="img-fluid rounded-3 mb-3"
                />
                <div className="row text-center g-3 pt-2">
                  <div className="col-4">
                    <div className="h4 fw-bold text-accent mb-0">
                      +{posts.length}
                    </div>
                    <div className="small text-secondary-light">مقال متخصص</div>
                  </div>
                  <div className="col-4">
                    <div className="h4 fw-bold text-accent mb-0">
                      {categories.length}
                    </div>
                    <div className="small text-secondary-light">
                      تصنيفات متنوعة
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="h4 fw-bold text-accent mb-0">100%</div>
                    <div className="small text-secondary-light">محتوى عربي</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-5 bg-surface">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
            <div>
              <h2 className="fw-bold mb-1">تصفح حسب التصنيف</h2>
              <p className="text-secondary-light mb-0">
                اختر المجال الذي ترغب في تعلمه
              </p>
            </div>
          </div>

          <div className="row g-3">
            {categories.map((category) => {
              const count = posts.filter((p) => p.category === category).length;
              return (
                <div className="col-6 col-md-4 col-lg-2" key={category}>
                  <Link
                    to={`/blog?category=${encodeURIComponent(category)}`}
                    className="text-decoration-none"
                  >
                    <div className="bg-card p-3 rounded-3 text-center h-100">
                      <div className="fw-bold text-white mb-1">{category}</div>
                      <div className="small text-accent">{count} مقالات</div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Articles Section */}
      <section className="py-5">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
            <div>
              <h2 className="fw-bold mb-1">مقالات مختارة</h2>
              <p className="text-secondary-light mb-0">
                أحدث وأهم المواضيع في عالم التصوير
              </p>
            </div>
            <Link
              to="/blog"
              className="btn btn-outline-accent rounded-pill px-4"
            >
              عرض جميع المقالات
            </Link>
          </div>

          <div className="row g-4">
            {displayedPosts.map((post) => (
              <div className="col-md-6 col-lg-4" key={post.id}>
                <BlogCard post={post} viewMode="grid" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
