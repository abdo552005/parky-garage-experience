import { useState } from "react";
import { useLang } from "../../i18n/LangContext.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import "./FAQ.css";

export default function FAQ() {
  const { t } = useLang();
  const [open, setOpen] = useState(null);

  return (
    <section className="faq" id="faq">
      <div className="container faq__inner">
        <Reveal as="h2">{t.faq.title}</Reveal>

        <div className="faq__list">
          {t.faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={i} delay={i * 100}>
                <div className={`faq__item ${isOpen ? "is-open" : ""}`}>
                  <button className="faq__q" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
                    <span>{item.q}</span>
                    <i className="faq__plus" aria-hidden="true" />
                  </button>
                  <div className="faq__a">
                    <p>{item.a}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
