import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-navbar sticky-top py-3">
      <div className="container">
        <Link
          className="navbar-brand fw-bold fs-3 d-flex align-items-center gap-2"
          to="/"
        >
          <span className="text-accent">عدسة</span>
          <span className="badge bg-card text-secondary-light fs-6 fw-normal">
            مدونة التصوير
          </span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="تبديل القائمة"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-2">
            <li className="nav-item">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `nav-link-custom d-inline-block ${isActive ? "active" : ""}`
                }
              >
                الرئيسية
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/blog"
                className={({ isActive }) =>
                  `nav-link-custom d-inline-block ${isActive ? "active" : ""}`
                }
              >
                المدونة
              </NavLink>
            </li>
          </ul>

          <div className="d-flex">
            <Link to="/blog" className="btn btn-accent px-4 py-2 rounded-pill">
              ابدأ القراءة
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
