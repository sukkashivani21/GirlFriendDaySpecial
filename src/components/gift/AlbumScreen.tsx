import { useState } from "react";
import { polaroids } from "./data";
import { NextButton } from "./ui";

export function AlbumScreen({ onNext }: { onNext: () => void }) {
  const [flipped, setFlipped] = useState<number[]>([]);
  const toggle = (i: number) =>
    setFlipped((f) => (f.includes(i) ? f.filter((x) => x !== i) : [...f, i]));

  return (
    <div className="grid-paper min-h-screen w-full px-5 py-10">
      <div className="mx-auto w-full max-w-md">
        <p className="text-center text-xs font-bold tracking-[0.3em] text-pink uppercase">
          ✦ our little album
        </p>
        <h1 className="font-display mt-3 text-center text-3xl font-bold text-foreground">
          pinned to the wall
        </h1>

        <div className="mt-8 grid grid-cols-2 gap-4">
          {polaroids.map((p, i) => {
            const isFlipped = flipped.includes(i);
            return (
              <button
                key={p.alt}
                type="button"
                onClick={() => toggle(i)}
                className="relative [perspective:1000px]"
                aria-label={isFlipped ? "Show photo" : "Show note"}
              >
                <span className="absolute -top-2 left-1/2 z-10 h-4 w-4 -translate-x-1/2 rounded-full bg-primary shadow-md" />
                <div
                  className="relative h-52 transition-transform duration-500 [transform-style:preserve-3d]"
                  style={{ transform: isFlipped ? "rotateY(180deg)" : undefined }}
                >
                  <div className="absolute inset-0 flex flex-col bg-card p-2 shadow-[0_14px_30px_-22px_rgba(90,40,140,0.7)] [backface-visibility:hidden]">
                    <img
                      src={p.img}
                      alt={p.alt}
                      loading="lazy"
                      className="min-h-0 flex-1 object-contain"
                    />
                    <span className="pt-1 text-center text-xs text-primary">❀</span>
                  </div>
                  <div className="paper-lines absolute inset-0 flex items-center justify-center rotate-[-1deg] p-4 shadow-[0_14px_30px_-22px_rgba(90,40,140,0.7)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <p className="font-hand text-center text-xl leading-snug text-card-foreground">
                      {p.note}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <p className="font-hand mt-8 text-center text-xl text-muted-foreground">
          tap a photo to flip it ❀
        </p>

        <NextButton onClick={onNext}>scratch to reveal →</NextButton>
      </div>
    </div>
  );
}
