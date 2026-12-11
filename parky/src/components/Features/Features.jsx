import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../../i18n/LangContext.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import CountUp from "../CountUp/CountUp.jsx";
import { Card, Qr, Pin, Chart, Bell, Users, Check, QrSmall } from "../Icons/Icons.jsx";
import "./Features.css";

const ICONS = [Pin, Qr, Card, Users, Bell, Chart];

export default function Features() {
  const { t } = useLang();
  const f = t.features;
  const g = f.guard;

  // زرار "مسح QR" شغال: بيضيف حركة دخول/خروج جديدة في القايمة
  const [rows, setRows] = useState([
    { id: 1, type: "in", plate: 0, time: "09:42" },
    { id: 2, type: "out", plate: 1, time: "09:15" },
  ]);
  const [scanning, setScanning] = useState(false);
  const counter = useRef(2);
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const scan = () => {
    if (scanning) return;
    setScanning(true);
    timer.current = setTimeout(() => {
      counter.current += 1;
      const id = counter.current;
      const time = new Date().toTimeString().slice(0, 5);
      setRows((r) => [{ id, type: id % 2 ? "in" : "out", plate: id % g.plates.length, time }, ...r].slice(0, 3));
      setScanning(false);
    }, 1200);
  };

  return (
    <section className="features" id="features">
      <div className="container">
        <Reveal className="section-head">
          <span className="pill pill--light">{f.badge}</span>
          <h2>{f.title}</h2>
          <p>{f.sub}</p>
        </Reveal>

        <Reveal variant="zoom" className="spotlight" id="how">
          <div className="spotlight__text">
            <span className="tag tag--soft">{f.newTag}</span>
            <h3>{f.spotTitle}</h3>
            <p>{f.spotText}</p>
            <ul>
              {f.points.map((p, i) => (
                <Reveal as="li" variant="right" delay={200 + i * 120} key={p}>
                  <span className="check"><Check width={12} height={12} /></span>
                  {p}
                </Reveal>
              ))}
            </ul>
            <Link to={{ pathname: "/", hash: "#join" }} className="btn btn--pink">{f.spotCta}</Link>
          </div>

          <div className="guard">
            <img
              className="guard__photo"
              src="/guard-phone.webp"
              alt={g.photoAlt}
              width="224"
              height="224"
              loading="lazy"
              decoding="async"
              draggable="false"
            />
            <div className="guard__head">
              <span className="tag tag--soft">
                <i className="live-dot" />
                {g.status}
              </span>
              <div>
                <b>{g.name}</b>
                <small>{g.role}</small>
              </div>
            </div>
            <div className="guard__stats">
              <div><strong><CountUp to={24} /></strong><small>{g.statIn}</small></div>
              <div><strong><CountUp to={18} /></strong><small>{g.statOut}</small></div>
              <div><strong><CountUp to={75} suffix="%" /></strong><small>{g.statOcc}</small></div>
            </div>

            {rows.map((r) => (
              <div className="guard__row" key={r.id}>
                <span>{r.type === "in" ? g.rowIn : g.rowOut} · {g.plates[r.plate]}</span>
                <small dir="ltr">{r.time}</small>
              </div>
            ))}

            <button className={`btn btn--pink btn--block guard__scan ${scanning ? "is-scanning" : ""}`} onClick={scan} disabled={scanning}>
              {scanning ? g.scanning : g.scan} <QrSmall />
            </button>
          </div>
        </Reveal>

        <div className="grid">
          {f.cards.map((c, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={c.title} delay={(i % 3) * 120} className="grid__item">
                <article className="fcard">
                  <span className="fcard__icon"><Icon /></span>
                  <h4>{c.title}</h4>
                  <p>{c.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
