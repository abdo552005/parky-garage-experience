import { useLang } from "../../i18n/LangContext.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import QrPlaceholder from "../QrPlaceholder/QrPlaceholder.jsx";
import { Check } from "../Icons/Icons.jsx";
import "./DownloadApp.css";

// TODO: بدّلي اللينكات دي بلينكات التطبيق الحقيقية
const IOS_URL = "https://apps.apple.com/";
const ANDROID_URL = "https://play.google.com/store";

export default function DownloadApp() {
  const { t } = useLang();
  const d = t.download;

  return (
    <section className="dl" id="download">
      <div className="container dl__inner">
        <Reveal className="dl__head">
          <h2>
            {d.titlePre} <span dir="ltr">Parky</span> {d.titlePost}
          </h2>
          <p>{d.sub}</p>
        </Reveal>

        <Reveal variant="zoom" className="dl__cardWrap">
          <img
            className="dl__phone"
            src="/download-phone.webp"
            alt=""
            aria-hidden="true"
            width="320"
            height="439"
            loading="lazy"
            decoding="async"
            draggable="false"
          />
          <div className="dl__card">
            <div className="dl__text">
              <h3>
                {d.cardPre} <span dir="ltr">Parky</span> {d.cardPost}
              </h3>
              <p>{d.cardText}</p>

              <ul>
                {d.points.map((p, i) => (
                  <Reveal as="li" variant="right" delay={250 + i * 120} key={p}>
                    <span className="dl__check"><Check width={10} height={10} /></span>
                    {p}
                  </Reveal>
                ))}
              </ul>

              <div className="dl__stores">
                <a href={IOS_URL} target="_blank" rel="noopener noreferrer" className="dl__store">{d.ios}</a>
                <a href={ANDROID_URL} target="_blank" rel="noopener noreferrer" className="dl__store">{d.android}</a>
              </div>
            </div>

            <div className="dl__qrCard">
              <h4>{d.qrTitle}</h4>
              <small>{d.qrSub}</small>
              <div className="dl__qr">
                <QrPlaceholder size={130} />
                <span className="dl__scan" />
              </div>
              <small className="dl__demo">{d.qrDemo}</small>
              <b>{d.qrAvail}</b>
            </div>
          </div>
        </Reveal>

        <Reveal as="p" delay={200} className="dl__note">{d.note}</Reveal>
      </div>
    </section>
  );
}
