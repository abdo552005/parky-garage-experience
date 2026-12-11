import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useLang } from "../../i18n/LangContext.jsx";
import GuardRequestHeader from "../../components/GuardRequestHeader/GuardRequestHeader.jsx";
import Reveal from "../../components/Reveal/Reveal.jsx";
import { Check } from "../../components/Icons/Icons.jsx";
import "../../components/JoinForm/JoinForm.css";
import "../../components/SuccessCards/SuccessCards.css";
import "./GuardRequest.css";

const initial = {
  ownerName: "",
  ownerPhone: "",
  email: "",
  garageName: "",
  guardName: "",
  guardPhone: "",
  nationalId: "",
  shift: "",
  startDate: "",
};

function Field({ id, label, full, children }) {
  return (
    <div className={`field ${full ? "field--full" : ""}`}>
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
  );
}

export default function GuardRequest() {
  const { t } = useLang();
  const g = t.guardPage;
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onNationalId = (e) =>
    setForm({ ...form, nationalId: e.target.value.replace(/\D/g, "").slice(0, 14) });

  const onSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    // TODO: اربطي هنا الـ API الحقيقي
    timer.current = setTimeout(() => setStatus("sent"), 900);
  };

  return (
    <>
      <GuardRequestHeader />

      <section className="join">
        <div className="container join__inner">
          <Reveal variant="right" className="join__text">
            <h2>{g.heroTitle}</h2>
            <p>{g.heroText}</p>
            <small className="greq__hint">{g.hint}</small>
          </Reveal>

          {status === "sent" ? (
            <Reveal variant="zoom" className="greq__done">
              <div className="success__card">
                <span className="success__icon"><Check width={16} height={16} /></span>
                <h4>{g.doneTitle}</h4>
                <p>{g.doneText}</p>
                <Link to="/" className="btn btn--pink btn--sm">{g.back}</Link>
              </div>
            </Reveal>
          ) : (
            <Reveal variant="left">
              <form className="join__card" onSubmit={onSubmit}>
                <h3>{g.formTitle}</h3>
                <p className="join__lead">{g.lead}</p>

                <div className="join__grid">
                  <Field id="ownerName" label={g.ownerName.l}>
                    <input id="ownerName" name="ownerName" value={form.ownerName} onChange={onChange} placeholder={g.ownerName.p} required />
                  </Field>
                  <Field id="ownerPhone" label={g.ownerPhone.l}>
                    <input id="ownerPhone" name="ownerPhone" type="tel" dir="ltr" value={form.ownerPhone} onChange={onChange} placeholder={g.ownerPhone.p} required />
                  </Field>

                  <Field id="email" label={g.email.l}>
                    <input id="email" name="email" type="email" dir="ltr" value={form.email} onChange={onChange} placeholder={g.email.p} required />
                  </Field>
                  <Field id="garageName" label={g.garage.l}>
                    <input id="garageName" name="garageName" value={form.garageName} onChange={onChange} placeholder={g.garage.p} required />
                  </Field>

                  <Field id="guardName" label={g.guardName.l} full>
                    <input id="guardName" name="guardName" value={form.guardName} onChange={onChange} placeholder={g.guardName.p} required />
                  </Field>

                  <Field id="guardPhone" label={g.guardPhone.l}>
                    <input id="guardPhone" name="guardPhone" type="tel" dir="ltr" value={form.guardPhone} onChange={onChange} placeholder={g.guardPhone.p} required />
                  </Field>
                  <Field id="nationalId" label={g.nationalId.l}>
                    <input
                      id="nationalId"
                      name="nationalId"
                      inputMode="numeric"
                      dir="ltr"
                      value={form.nationalId}
                      onChange={onNationalId}
                      placeholder={g.nationalId.p}
                      pattern="[0-9]{14}"
                      title={g.nationalId.title}
                      required
                    />
                  </Field>

                  <Field id="shift" label={g.shift.l}>
                    <select id="shift" name="shift" value={form.shift} onChange={onChange} required>
                      <option value="" disabled>{g.shift.p}</option>
                      <option value="morning">{g.shifts.morning}</option>
                      <option value="evening">{g.shifts.evening}</option>
                      <option value="full">{g.shifts.full}</option>
                    </select>
                  </Field>
                  <Field id="startDate" label={g.startDate.l}>
                    <input id="startDate" name="startDate" type="date" value={form.startDate} onChange={onChange} required />
                  </Field>
                </div>

                <button className="btn btn--pink btn--block join__submit" disabled={status === "sending"}>
                  {status === "sending" ? <span className="spinner" aria-label={g.sending} /> : g.submit}
                </button>

                <small className="join__note">{g.note}</small>
              </form>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
