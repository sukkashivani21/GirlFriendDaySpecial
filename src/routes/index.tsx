import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { EnvelopeIntro } from "@/components/gift/EnvelopeIntro";
import { BalloonScreen } from "@/components/gift/BalloonScreen";
import { MainScreen } from "@/components/gift/MainScreen";
import { AlbumScreen } from "@/components/gift/AlbumScreen";
import { ScratchScreen } from "@/components/gift/ScratchScreen";
import { LetterScreen } from "@/components/gift/LetterScreen";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy Girlfriend's Day — A Little Something For You" },
      {
        name: "description",
        content:
          "A tiny handmade corner of the internet: a letter, our song, polaroids to flip and six little truths to scratch open.",
      },
      { property: "og:title", content: "Happy Girlfriend's Day — A Little Something For You" },
      {
        property: "og:description",
        content: "A letter, our song, polaroids and six little truths — made with love, just for you.",
      },
    ],
  }),
  component: Index,
});

type Step = "envelope" | "balloon" | "main" | "album" | "scratch" | "letter";

function Index() {
  const [step, setStep] = useState<Step>("envelope");

  useEffect(() => {
    if (step !== "balloon") return;
    const id = window.setTimeout(() => setStep("main"), 2800);
    return () => window.clearTimeout(id);
  }, [step]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [step]);

  return (
    <main key={step} className="animate-rise">
      {step === "envelope" && <EnvelopeIntro onBegin={() => setStep("balloon")} />}
      {step === "balloon" && <BalloonScreen />}
      {step === "main" && <MainScreen onNext={() => setStep("album")} />}
      {step === "album" && <AlbumScreen onNext={() => setStep("scratch")} />}
      {step === "scratch" && <ScratchScreen onNext={() => setStep("letter")} />}
      {step === "letter" && <LetterScreen onRestart={() => setStep("envelope")} />}
    </main>
  );
}
