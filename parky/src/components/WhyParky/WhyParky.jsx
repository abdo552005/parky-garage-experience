import { useLang } from "../../i18n/LangContext.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import "./WhyParky.css";

const BARS = ["dark", "pink", "dark"];

export default function WhyParky() {
  const { t } = useLang();
  const w = t.why;

  return (
    <section className="why" id="why">
      <div className="container">
        <Reveal as="h2">{w.title}</Reveal>
        <Reveal as="p" delay={120} className="why__sub">{w.sub}</Reveal>

        <div className="why__grid">
          {w.items.map((item, i) => (
            <Reveal key={item.title} delay={i * 150} className="why__item">
              <article className="wcard">
                <span className={`wcard__bar wcard__bar--${BARS[i]}`} />
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
