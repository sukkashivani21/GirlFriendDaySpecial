import { useState } from "react";
import { truths } from "./data";
import { ScratchCard } from "./ScratchCard";
import { NextButton, Flowers } from "./ui";

export function ScratchScreen({ onNext }: { onNext: () => void }) {
  const [count, setCount] = useState(0);

  return (
    <div className="grid-paper min-h-screen w-full px-5 py-10">
      <div className="mx-auto w-full max-w-md">
        <p className="text-center text-xs font-bold tracking-[0.3em] text-pink uppercase">
          ✦ six little truths
        </p>
        <h1 className="font-display mt-3 text-center text-3xl font-bold text-foreground">
          scratch these open
        </h1>
        <p className="font-hand mt-3 text-center text-xl text-primary">
          rub each one — there&apos;s something under it ❀
        </p>
        <Flowers className="mx-auto mt-4" />

        <div className="mt-6 grid grid-cols-2 gap-4">
          {truths.map((t) => (
            <ScratchCard key={t.n} onRevealed={() => setCount((c) => c + 1)}>
              <p className="text-xs font-bold tracking-widest text-pink">{t.n}</p>
              <p className="font-display mt-1 text-base font-bold text-foreground">{t.title}</p>
              <p className="mt-2 text-[13px] leading-snug text-muted-foreground">{t.body}</p>
            </ScratchCard>
          ))}
        </div>

        <p className="font-hand mt-8 text-center text-xl text-muted-foreground">
          {count} of 6 uncovered
        </p>

        <NextButton onClick={onNext}>read the letter →</NextButton>
      </div>
    </div>
  );
}
