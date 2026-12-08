import { useEffect, useRef } from "react";

interface AmbientCanvasProps {
  theme: "dark" | "light";
}

type Point3D = {
  x: number;
  y: number;
  z: number;
  size: number;
  tone: number;
};

export default function AmbientCanvas({ theme }: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const points: Point3D[] = [];
    const count = window.innerWidth < 768 ? 58 : 110;
    let width = 0;
    let height = 0;
    let raf = 0;
    let angle = 0;

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = Math.PI * (3 - Math.sqrt(5)) * i;
      points.push({
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
        size: 0.8 + Math.random() * 1.5,
        tone: i % 4,
      });
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.ty = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const onPointerLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };

    const rotate = (point: Point3D, ax: number, ay: number) => {
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = point.x * cosY - point.z * sinY;
      const z1 = point.x * sinY + point.z * cosY;
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      return {
        x: x1,
        y: point.y * cosX - z1 * sinX,
        z: point.y * sinX + z1 * cosX,
      };
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      if (!reduceMotion) angle += 0.0028;

      const cx = width * (width < 900 ? 0.5 : 0.68);
      const cy = height * 0.48;
      const sphereRadius = Math.min(width, height) * (width < 768 ? 0.31 : 0.34);
      const palette =
        theme === "dark"
          ? ["154,162,255", "112,216,202", "255,125,145", "168,239,114"]
          : ["101,103,217", "37,142,155", "239,106,120", "87,166,87"];

      const projected = points.map((point) => {
        const rotated = rotate(
          point,
          angle * 0.7 + pointer.y * 0.28,
          angle + pointer.x * 0.38
        );
        const perspective = 3.2 / (3.2 - rotated.z);
        return {
          x: cx + rotated.x * sphereRadius * perspective,
          y: cy + rotated.y * sphereRadius * perspective,
          z: rotated.z,
          size: point.size * perspective,
          tone: point.tone,
        };
      });

      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          const threshold = width < 768 ? 46 : 62;
          if (distance < threshold && Math.abs(a.z - b.z) < 0.55) {
            const alpha = (1 - distance / threshold) * (theme === "dark" ? 0.18 : 0.12);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${palette[a.tone]},${alpha})`;
            ctx.lineWidth = 0.65;
            ctx.stroke();
          }
        }
      }

      projected
        .slice()
        .sort((a, b) => a.z - b.z)
        .forEach((point) => {
          const depth = (point.z + 1) / 2;
          const alpha = 0.2 + depth * 0.7;
          ctx.beginPath();
          ctx.arc(point.x, point.y, Math.max(0.5, point.size), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${palette[point.tone]},${alpha})`;
          ctx.shadowColor = `rgba(${palette[point.tone]},0.8)`;
          ctx.shadowBlur = depth * 12;
          ctx.fill();
          ctx.shadowBlur = 0;
        });

      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, sphereRadius * 1.25);
      glow.addColorStop(
        0,
        theme === "dark" ? "rgba(154,162,255,0.055)" : "rgba(101,103,217,0.04)"
      );
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      if (!reduceMotion) raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("mouseleave", onPointerLeave);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}