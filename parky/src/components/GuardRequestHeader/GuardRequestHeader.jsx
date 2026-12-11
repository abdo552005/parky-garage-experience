import { Link } from "react-router-dom";
import { useLang } from "../../i18n/LangContext.jsx";
import "./GuardRequestHeader.css";

export default function GuardRequestHeader() {
  const { t } = useLang();
  const g = t.guardPage;

  return (
    <section className="ghead">
      <div className="container">
        <nav className="ghead__crumbs" aria-label="breadcrumb">
          <Link to="/">{g.crumbHome}</Link>
          <span>/</span>
          <span>{g.crumb}</span>
        </nav>
        <h1>{g.title}</h1>
        <span className="ghead__badge">{g.badge}</span>
      </div>
    </section>
  );
}
