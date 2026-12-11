import { Link } from "react-router-dom";
import { useLang } from "../../i18n/LangContext.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import "./GuardCta.css";

/** كارت صغير فوق الصفحة الرئيسية بيودّي لصفحة طلب حساب حارس */
export default function GuardCta() {
  const { t, isRTL } = useLang();
  const c = t.guardCta;

  return (
    <section className="gcta">
      <div className="container">
        <Reveal variant="down">
          <Link to="/guard-request" className="gcta__card">
            <span className="gcta__icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3 4 6v6c0 4.5 3.2 8 8 9 4.8-1 8-4.5 8-9V6l-8-3Z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>

            <span className="gcta__text">
              <b>{c.title}</b>
              <small>{c.text}</small>
            </span>

            <span className="gcta__go">
              {c.btn} <i aria-hidden="true">{isRTL ? "←" : "→"}</i>
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
