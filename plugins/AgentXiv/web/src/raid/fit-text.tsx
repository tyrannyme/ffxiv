import { type ReactNode, useLayoutEffect, useRef } from "react";

/** Words as large as their box allows, without breaking one. */
export function FitText({
  children,
  className,
  max,
  min = 28,
}: Readonly<{ children: ReactNode; className?: string; max: number; min?: number }>) {
  const box = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLParagraphElement>(null);
  useLayoutEffect(() => {
    const outer = box.current;
    const inner = text.current;
    if (!outer || !inner) return undefined;
    const fit = () => {
      let low = min;
      let high = max;
      while (high - low > 1) {
        const size = (low + high) / 2;
        inner.style.fontSize = `${size}px`;
        if (inner.scrollWidth <= outer.clientWidth && inner.offsetHeight <= outer.clientHeight)
          low = size;
        else high = size;
      }
      inner.style.fontSize = `${low}px`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(outer);
    void document.fonts.ready.then(fit);
    return () => observer.disconnect();
  }, [children, max, min]);
  return (
    <div className={className} ref={box}>
      <p ref={text}>{children}</p>
    </div>
  );
}
