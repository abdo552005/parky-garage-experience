/**
 * عربية SVG مجسّمة (منظور علوي مع سُمك للجسم). مقدمة العربية ناحية اليمين.
 *
 * id        : اسم فريد (بيستخدم في الـ gradients)
 * body      : لون الهيكل (فاتح)    bodyDark : لون الهيكل (غامق / ظل)
 * type      : "sedan" | "suv"
 */

// شكل الهيكل الخارجي (مصدر واحد للـ fill والـ clip)
const BODY =
  "M24 14C60 8 140 8 176 12C198 15 212 28 214 42L214 58C212 72 198 85 176 88" +
  "C140 92 60 92 24 86C12 84 6 72 6 60L6 40C6 28 12 16 24 14Z";

const SHAPES = {
  sedan: {
    // الإزاز كله (الزجاج الأمامي + الجانبي + الخلفي)
    glass:
      "M41 22C54 17 112 16 138 20C152 24 159 34 159 44L159 56C159 66 152 76 138 80" +
      "C112 84 54 83 41 78C35 70 35 30 41 22Z",
    // السقف
    roof: "M57 27C70 24 104 24 118 27C124 33 124 67 118 73C104 76 70 76 57 73C53 65 53 35 57 27Z",
    wheelsX: [40, 150],
  },
  suv: {
    glass:
      "M34 21C50 16 118 15 142 19C156 23 162 34 162 44L162 56C162 66 156 77 142 81" +
      "C118 85 50 84 34 79C29 70 29 30 34 21Z",
    roof: "M45 26C62 23 118 23 132 26C138 32 138 68 132 74C118 77 62 77 45 74C41 66 41 34 45 26Z",
    wheelsX: [38, 152],
  },
};

export default function Car({
  id,
  body = "#ffffff",
  bodyDark = "#cfc8cc",
  type = "sedan",
  className = "",
}) {
  const s = SHAPES[type] ?? SHAPES.sedan;
  const u = (n) => `${n}-${id}`;
  const [rearX, frontX] = s.wheelsX;

  return (
    <svg viewBox="0 0 220 114" className={`car-svg ${className}`} aria-hidden="true">
      <defs>
        {/* لون الهيكل: فاتح من فوق وغامق من تحت */}
        <linearGradient id={u("body")} x1="0" y1="0" x2="0.15" y2="1">
          <stop offset="0" stopColor={body} />
          <stop offset="1" stopColor={bodyDark} />
        </linearGradient>
        {/* لمعة الضوء على الهيكل */}
        <linearGradient id={u("shine")} x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0.06" />
          <stop offset="1" stopColor="#000" stopOpacity="0.14" />
        </linearGradient>
        {/* الزجاج */}
        <linearGradient id={u("glass")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a5d73" />
          <stop offset="0.5" stopColor="#141c26" />
          <stop offset="1" stopColor="#0a1017" />
        </linearGradient>
        {/* انعكاس على الزجاج */}
        <linearGradient id={u("refl")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.22" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={u("lamp")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#ffe9a6" />
        </linearGradient>
        <clipPath id={u("clip")}>
          <path d={BODY} />
        </clipPath>
      </defs>

      <g transform="translate(0 6)">
        {/* ---------- العجلات ---------- */}
        <g fill="#0b0607">
          <rect x={rearX} y="-3" width="30" height="14" rx="5" />
          <rect x={frontX} y="-3" width="30" height="14" rx="5" />
          <rect x={rearX} y="95" width="30" height="14" rx="5" />
          <rect x={frontX} y="95" width="30" height="14" rx="5" />
        </g>
        <g fill="#2a2024">
          <rect x={rearX + 4} y="-1" width="22" height="3" rx="1.5" />
          <rect x={frontX + 4} y="-1" width="22" height="3" rx="1.5" />
        </g>

        {/* ---------- سُمك الهيكل (الجانب السفلي) ---------- */}
        <path d={BODY} transform="translate(0 8)" fill={bodyDark} />
        <path d={BODY} transform="translate(0 8)" fill="#000" opacity="0.38" />

        {/* ---------- سطح الهيكل ---------- */}
        <path d={BODY} fill={`url(#${u("body")})`} />

        <g clipPath={`url(#${u("clip")})`}>
          <rect x="0" y="0" width="220" height="100" fill={`url(#${u("shine")})`} />
          {/* خطوط الكبوت */}
          <path d="M162 20C180 25 196 33 206 44" fill="none" stroke="#000" strokeOpacity="0.14" strokeWidth="1.3" />
          <path d="M162 80C180 75 196 67 206 56" fill="none" stroke="#000" strokeOpacity="0.14" strokeWidth="1.3" />
          {/* خطوط الشنطة */}
          <path d="M20 30C14 38 14 62 20 70" fill="none" stroke="#000" strokeOpacity="0.14" strokeWidth="1.3" />
          {/* حافة الكتف المضيئة */}
          <path d="M30 15C70 10 140 10 174 14" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M30 85C70 90 140 90 174 86" fill="none" stroke="#000" strokeOpacity="0.16" strokeWidth="1.5" strokeLinecap="round" />
        </g>

        {/* ---------- المرايات ---------- */}
        <g>
          <ellipse cx="146" cy="6" rx="8" ry="4" fill={bodyDark} />
          <ellipse cx="146" cy="5.4" rx="6.5" ry="2.8" fill={body} />
          <ellipse cx="146" cy="94" rx="8" ry="4" fill={bodyDark} />
          <ellipse cx="146" cy="93.4" rx="6.5" ry="2.8" fill={body} />
        </g>

        {/* ---------- الزجاج ---------- */}
        <path d={s.glass} fill={`url(#${u("glass")})`} />
        <path d={s.glass} fill={`url(#${u("refl")})`} />
        <path d={s.glass} fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="1" />

        {/* ---------- السقف ---------- */}
        <path d={s.roof} transform="translate(0 2.5)" fill="#000" opacity="0.28" />
        <path d={s.roof} fill={`url(#${u("body")})`} />
        <path d={s.roof} fill={`url(#${u("shine")})`} />
        <path d={s.roof} fill="none" stroke="#000" strokeOpacity="0.12" strokeWidth="1" />
        {type === "suv" && (
          <g stroke="#000" strokeOpacity="0.35" strokeWidth="2.2" strokeLinecap="round">
            <path d="M58 33L120 33" />
            <path d="M58 67L120 67" />
          </g>
        )}

        {/* ---------- الكشافات الأمامية ---------- */}
        <path d="M193 19C203 21 211 28 213 38L205 38C203 32 199 28 192 26Z" fill={`url(#${u("lamp")})`} />
        <path d="M193 81C203 79 211 72 213 62L205 62C203 68 199 72 192 74Z" fill={`url(#${u("lamp")})`} />
        {/* ---------- الكشافات الخلفية ---------- */}
        <path d="M8 31C8 25 11 20 17 17L19 23C15 25 13 28 13 32Z" fill="#ff3b57" />
        <path d="M8 69C8 75 11 80 17 83L19 77C15 75 13 72 13 68Z" fill="#ff3b57" />
        <path d="M8 31C8 25 11 20 17 17L18 20C13 23 11 27 11 31Z" fill="#ffd5dc" opacity="0.7" />
      </g>
    </svg>
  );
}
