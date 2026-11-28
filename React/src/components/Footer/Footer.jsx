import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-surface border-top border-secondary border-opacity-25 py-5 mt-5">
      <div className="container">
        <div className="row g-4 align-items-center">
          <div className="col-md-6">
            <h4 className="fw-bold text-accent mb-2">عدسة</h4>
            <p className="text-secondary-light mb-0">
              مدونة عربية متخصصة في فنون التصوير الفوتوغرافي، الإضاءة، التكوين،
              وتعديل الصور.
            </p>
          </div>

          <div className="col-md-6 text-md-start">
            <div className="d-flex flex-wrap gap-3 justify-content-md-end">
              <Link
                to="/"
                className="text-decoration-none text-secondary-light"
              >
                الرئيسية
              </Link>
              <Link
                to="/blog"
                className="text-decoration-none text-secondary-light"
              >
                المدونة
              </Link>
            </div>
          </div>
        </div>

        <hr className="border-secondary border-opacity-25 my-4" />

        <div className="text-center text-secondary-light small">
          جميع الحقوق محفوظة &copy; {new Date().getFullYear()} مدونة عدسة
          للتصوير الفوتوغرافي
        </div>
      </div>
    </footer>
  );
}
