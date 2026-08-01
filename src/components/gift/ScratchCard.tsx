import { useEffect, useRef, useState } from "react";

type Props = { onRevealed: () => void; children: React.ReactNode };

export function ScratchCard({ onRevealed, children }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [done, setDone] = useState(false);
  const drawing = useRef(false);
  const revealedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    const g = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    g.addColorStop(0, "#c8b1ea");
    g.addColorStop(0.5, "#b39ae0");
    g.addColorStop(1, "#cbb6ef");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    for (let i = 0; i < 40; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * rect.width, Math.random() * rect.height, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "rgba(70,35,120,0.55)";
    ctx.font = "600 13px Quicksand, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("scratch", rect.width / 2, rect.height / 2 + 4);
  }, []);

  const progress = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0;
    for (let i = 3; i < data.length; i += 4 * 40) {
      if (data[i] === 0) clear++;
    }
    const ratio = clear / (data.length / (4 * 40));
    if (ratio > 0.45 && !revealedRef.current) {
      revealedRef.current = true;
      setDone(true);
      onRevealed();
    }
  };

  const scratch = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(e.clientX - rect.left, e.clientY - rect.top, 26, 0, Math.PI * 2);
    ctx.fill();
    progress();
  };

  return (
    <div className="relative h-40 overflow-hidden rounded-2xl bg-card shadow-[0_14px_30px_-22px_rgba(90,40,140,0.7)]">
      <div className="absolute inset-0 p-4">{children}</div>
      <canvas
        ref={canvasRef}
        onPointerDown={(e) => {
          drawing.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          scratch(e);
        }}
        onPointerMove={scratch}
        onPointerUp={() => {
          drawing.current = false;
        }}
        onPointerLeave={() => {
          drawing.current = false;
        }}
        className={`absolute inset-0 h-full w-full touch-none transition-opacity duration-500 ${
          done ? "pointer-events-none opacity-0" : ""
        }`}
      />
    </div>
  );
}
