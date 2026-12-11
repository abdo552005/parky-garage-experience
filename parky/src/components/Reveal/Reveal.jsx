import useReveal from "../../hooks/useReveal.js";
import "./Reveal.css";

/**
 * لفّ أي عنصر بالـ Reveal وهيظهر بأنيميشن لما توصلي له بالسكرول.
 *
 * variant: "up" | "down" | "left" | "right" | "zoom" | "fade"
 * delay:   تأخير بالمللي ثانية (مفيد للـ stagger)
 */
export default function Reveal({
  as: Tag = "div",
  variant = "up",
  delay = 0,
  className = "",
  children,
  ...rest
}) {
  const [ref, visible] = useReveal();

  return (
    <Tag
      ref={ref}
      data-variant={variant}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
