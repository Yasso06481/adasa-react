import { useParams, Link } from "react-router-dom";
import BlogCard from "../../components/BlogCard/BlogCard";
import { getNormalizedPosts } from "../../utils/normalizePosts";

export default function BlogDetails() {
  const { id } = useParams();
  const posts = getNormalizedPosts();
  const post = posts.find((item) => String(item.id) === String(id));

  if (!post) {
    return (
      <div className="container py-5 text-center">
        <div
          className="bg-card p-5 rounded-4 mx-auto"
          style={{ maxWidth: "550px" }}
        >
          <h2 className="fw-bold mb-3">التدوينة غير موجودة</h2>
          <p className="text-secondary-light mb-4">
            عذراً، لم نتمكن من العثور على التدوينة المطلوبة. ربما تم حذفها أو أن
            الرابط غير صحيح.
          </p>
          <Link to="/blog" className="btn btn-accent rounded-pill px-4">
            العودة إلى المدونة
          </Link>
        </div>
      </div>
    );
  }

  const relatedPosts = posts
    .filter(
      (item) =>
        item.category === post.category && String(item.id) !== String(post.id),
    )
    .slice(0, 3);

  const paragraphs = post.content.split("\n").filter((p) => p.trim() !== "");

  return (
    <div className="py-5">
      <div className="container">
        <div className="mb-4">
          <Link
            to="/blog"
            className="btn btn-outline-accent btn-sm rounded-pill px-3"
          >
            العودة إلى جميع التدوينات
          </Link>
        </div>

        <article className="bg-surface p-4 p-lg-5 rounded-4 border border-secondary border-opacity-25">
          {/* Meta & Title */}
          <div className="mb-4">
            <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
              <span className="badge rounded-pill badge-category">
                {post.category}
              </span>
              <span className="text-secondary-light small">
                تاريخ النشر: {post.date}
              </span>
              <span className="text-secondary-light small">
                مدة القراءة: {post.readTime}
              </span>
            </div>

            <h1 className="display-5 fw-bold mb-3">{post.title}</h1>
            <p className="lead text-secondary-light">{post.excerpt}</p>
          </div>

          {/* Author Info */}
          <div className="bg-card p-3 rounded-3 d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
            <div>
              <div className="fw-bold">{post.authorName}</div>
              <div className="text-secondary-light small">
                {post.authorRole}
              </div>
            </div>
            <div className="text-accent small fw-bold">
              قسم: {post.category}
            </div>
          </div>

          {/* Main Image */}
          <div className="mb-4">
            <img
              src={post.image}
              alt={post.title}
              className="img-fluid rounded-4 w-100"
              style={{ maxHeight: "480px", objectFit: "cover" }}
            />
          </div>

          {/* Full Content */}
          <div className="article-content mt-4">
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Tags */}
          {post.tags.length > 0 && (
            <div className="mt-5 pt-4 border-top border-secondary border-opacity-25">
              <span className="fw-bold ms-3">الوسوم:</span>
              <div className="d-inline-flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="badge bg-card text-secondary-light px-3 py-2"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </article>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="mt-5 pt-4">
            <h3 className="fw-bold mb-4">تدوينات ذات صلة</h3>
            <div className="row g-4">
              {relatedPosts.map((related) => (
                <div className="col-md-6 col-lg-4" key={related.id}>
                  <BlogCard post={related} viewMode="grid" />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
