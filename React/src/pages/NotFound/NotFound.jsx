import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container py-5 my-5 text-center">
      <div
        className="bg-card p-5 rounded-4 mx-auto"
        style={{ maxWidth: "600px" }}
      >
        <div className="display-1 fw-bold text-accent mb-2">404</div>
        <h1 className="h2 fw-bold mb-3">الصفحة غير موجودة</h1>
        <p className="text-secondary-light mb-4">
          عذراً، الصفحة التي تحاول الوصول إليها غير متوفرة أو تم نقلها إلى رابط
          آخر.
        </p>
        <div className="d-flex flex-wrap justify-content-center gap-3">
          <Link to="/" className="btn btn-accent rounded-pill px-4 py-2">
            الذهاب للرئيسية
          </Link>
          <Link
            to="/blog"
            className="btn btn-outline-accent rounded-pill px-4 py-2"
          >
            تصفح المدونة
          </Link>
        </div>
      </div>
    </div>
  );
}
