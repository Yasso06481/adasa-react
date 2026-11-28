import { Link } from "react-router-dom";

export default function BlogCard({ post, viewMode = "grid" }) {
  if (viewMode === "list") {
    return (
      <article className="blog-card mb-4">
        <div className="row g-0 align-items-stretch">
          <div className="col-md-4">
            <Link to={`/blog/${post.id}`}>
              <img
                src={post.image}
                alt={post.title}
                className="blog-card-img-list"
              />
            </Link>
          </div>

          <div className="col-md-8 p-4 d-flex flex-column justify-content-between">
            <div>
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                <span className="badge rounded-pill badge-category">
                  {post.category}
                </span>
                <span className="text-secondary-light small">
                  {post.date} &bull; مدة القراءة: {post.readTime}
                </span>
              </div>

              <h3 className="h4 fw-bold mb-2">
                <Link
                  to={`/blog/${post.id}`}
                  className="text-decoration-none text-white"
                >
                  {post.title}
                </Link>
              </h3>

              <p className="text-secondary-light mb-3">{post.excerpt}</p>
            </div>

            <div className="d-flex align-items-center justify-content-between pt-3 border-top border-secondary border-opacity-25">
              <div>
                <div className="fw-bold small">{post.authorName}</div>
                <div className="text-secondary-light small">
                  {post.authorRole}
                </div>
              </div>

              <Link
                to={`/blog/${post.id}`}
                className="btn btn-accent btn-sm px-3 py-2 rounded-pill"
              >
                اقرأ المقال
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="blog-card h-100 d-flex flex-column">
      <Link to={`/blog/${post.id}`}>
        <img src={post.image} alt={post.title} className="blog-card-img-grid" />
      </Link>

      <div className="p-4 d-flex flex-column flex-grow-1">
        <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
          <span className="badge rounded-pill badge-category">
            {post.category}
          </span>
          <span className="text-secondary-light small">{post.readTime}</span>
        </div>

        <h3 className="h5 fw-bold mb-2">
          <Link
            to={`/blog/${post.id}`}
            className="text-decoration-none text-white"
          >
            {post.title}
          </Link>
        </h3>

        <p className="text-secondary-light small flex-grow-1 mb-4">
          {post.excerpt}
        </p>

        <div className="d-flex align-items-center justify-content-between pt-3 border-top border-secondary border-opacity-25 mt-auto">
          <div>
            <div className="fw-bold small">{post.authorName}</div>
            <div className="text-secondary-light small">{post.date}</div>
          </div>

          <Link
            to={`/blog/${post.id}`}
            className="btn btn-outline-accent btn-sm px-3 rounded-pill"
          >
            التفاصيل
          </Link>
        </div>
      </div>
    </article>
  );
}
