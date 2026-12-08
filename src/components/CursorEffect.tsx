import { useEffect, useRef } from "react";

export default function CursorEffect() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    const trail = Array.from({ length: 7 }, () => ({ x: -100, y: -100 }));
    let raf = 0;

    const onMove = (event: PointerEvent) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      document.body.classList.add("cursor-ready");
    };

    const onOver = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      ring.classList.toggle(
        "is-hovering",
        Boolean(target?.closest("a, button, input, textarea, [role='tab'], .tilt-card"))
      );
    };

    const onLeave = () => {
      document.body.classList.remove("cursor-ready");
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      let leaderX = mouseX;
      let leaderY = mouseY;
      trail.forEach((point, index) => {
        point.x += (leaderX - point.x) * (0.34 - index * 0.025);
        point.y += (leaderY - point.y) * (0.34 - index * 0.025);
        const el = trailRefs.current[index];
        if (el) {
          el.style.transform = `translate3d(${point.x}px, ${point.y}px, 0) scale(${1 - index * 0.09})`;
          el.style.opacity = `${0.42 - index * 0.045}`;
        }
        leaderX = point.x;
        leaderY = point.y;
      });
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.body.classList.remove("cursor-ready");
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot no-print" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring no-print" aria-hidden="true" />
      {Array.from({ length: 7 }, (_, index) => (
        <span
          key={index}
          ref={(element) => {
            trailRefs.current[index] = element;
          }}
          className="cursor-trail no-print"
          aria-hidden="true"
        />
      ))}
    </>
  );
}