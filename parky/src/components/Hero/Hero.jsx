import { useRef } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../../i18n/LangContext.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import CountUp from "../CountUp/CountUp.jsx";
import "./Hero.css";

const STATS = [
  { to: 24, suffix: "" },
  { to: 18, suffix: "" },
  { to: 75, suffix: "%" },
];

export default function Hero() {
  const { t } = useLang();
  const h = t.hero;
  const cardRef = useRef(null);

  // ميلان خفيف للكارت مع حركة الماوس (ديسكتوب بس)
  const onMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${x * 8}deg`);
    el.style.setProperty("--rx", `${-y * 8}deg`);
  };
  const onLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  };

  return (
    <section className="hero">
      <span className="hero__blob hero__blob--1" />
      <span className="hero__blob hero__blob--2" />

      <div className="container hero__inner">
        <div className="hero__text">
          <span className="hero__line" />
          <span className="pill pill--light hero__item" style={{ "--d": "0.15s" }}>{h.badge}</span>
          <h1 className="hero__item" style={{ "--d": "0.3s" }}>{h.title}</h1>
          <p className="hero__item" style={{ "--d": "0.45s" }}>{h.text}</p>
          <div className="hero__cta hero__item" style={{ "--d": "0.6s" }}>
            <Link to={{ pathname: "/", hash: "#join" }} className="btn btn--pink">{h.primary}</Link>
            <Link to={{ pathname: "/", hash: "#how" }} className="btn btn--outline">{h.secondary}</Link>
          </div>
        </div>

        <Reveal variant="right" className="hero__visual">
          <div className="hero__tilt" ref={cardRef} onMouseMove={onMove} onMouseLeave={onLeave}>
            <div className="hero__card">
              <div className="overview">
                <div className="overview__head">
                  <span className="tag">{h.available}</span>
                  <b>{h.overview}</b>
                </div>
                <div className="overview__stats">
                  {STATS.map((s, i) => (
                    <div key={i}>
                      <strong><CountUp to={s.to} suffix={s.suffix} /></strong>
                      <small>{h.stats[i]}</small>
                    </div>
                  ))}
                </div>
                <div className="overview__slots">
                  {Array.from({ length: 10 }).map((_, i) => (
                    <i
                      key={i}
                      className={i % 4 === 2 ? "slot slot--warm" : "slot"}
                      style={{ animationDelay: `${i * 0.12}s` }}
                    />
                  ))}
                </div>
              </div>

              {/* ---------- مشهد الجراج: 3 عربيات ---------- */}
              <div className="parking">
                <img
                  className="parking__scene"
                  src="/parking-cars-realistic.jpg"
                  alt="Three cars parked in a modern smart parking garage"
                  loading="eager"
                  draggable="false"
                />
              </div>

              <div className="hero__note">{h.note}</div>
            </div>

            {/* ---------- ديكور طاير (صور زينة فقط) ---------- */}
            <img
              className="hero__deco hero__deco--car"
              src="/hero-car-pin.webp"
              alt=""
              aria-hidden="true"
              width="300"
              height="300"
              loading="lazy"
              decoding="async"
              draggable="false"
            />
            <img
              className="hero__deco hero__deco--phone"
              src="/hero-phone-scan.webp"
              alt=""
              aria-hidden="true"
              width="240"
              height="293"
              loading="lazy"
              decoding="async"
              draggable="false"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
