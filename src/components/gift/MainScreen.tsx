import { kitty, mochiHug, mochiDuo, flowerBasket } from "./data";
import { MusicPlayer } from "./MusicPlayer";
import { NextButton, Flowers } from "./ui";

export function MainScreen({ onNext }: { onNext: () => void }) {
  return (
    <div className="grid-paper min-h-screen w-full px-5 py-10">
      <div className="mx-auto w-full max-w-md">
        <p className="text-center text-xs font-bold tracking-[0.3em] text-pink uppercase">
          ✦ happy girlfriend&apos;s day
        </p>
        <h1 className="font-display mt-3 text-center text-3xl font-bold text-foreground sm:text-4xl">
          To My Sita🖤🖤🖤
        </h1>

        <div className="mt-4 flex justify-center">
          <span
            className="font-hand bg-primary px-8 py-2 text-lg text-primary-foreground"
            style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%, 6% 50%)" }}
          >
            to the best one ❀
          </span>
        </div>

        {/* taped polaroid */}
        <div className="relative mt-10">
          <span className="tape absolute -top-3 left-2 z-10 h-6 w-20 rotate-[-8deg] rounded-sm" />
          <span className="tape absolute -bottom-2 right-2 z-10 h-6 w-20 rotate-[-8deg] rounded-sm" />
          <div className="rotate-[-2deg] bg-card p-3 shadow-[0_18px_40px_-26px_rgba(90,40,140,0.6)]">
            <img
              src={kitty}
              alt="Cute kitty holding a pink lily"
              className="aspect-[4/3] w-full rounded-sm bg-secondary/40 object-contain"
            />
          </div>
        </div>

        <div className="card-soft mt-10 px-6 py-8 text-center">
          <p className="text-lg leading-relaxed text-muted-foreground">
            Nak na love ni motham proper gah ela express cheyalo theliyadu chala sarlu ayithe ardam kadhu
            but maybe nak ela websites chesi chupiyadam lo ochu emo anduke deni payina entha kastapadi chestha ni kosam
            Chala istam Sita nuvu ante bayata use chesi odhilese vadila ayithe kadhu.
            Love You Sita🫂🖤
          </p>
          <Flowers className="mx-auto mt-6" />
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          {[
            { src: mochiHug, alt: "Two cute cats leaning together" },
            { src: mochiDuo, alt: "Two cute cats laughing" },
            { src: flowerBasket, alt: "Basket of pink roses" },
          ].map((p) => (
            <div key={p.alt} className="rounded-lg bg-card p-2 shadow-sm">
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="aspect-square w-full object-contain"
              />
            </div>
          ))}
        </div>

        <div className="mt-6">
          <MusicPlayer />
        </div>

        <p className="font-hand mt-6 text-center text-xl leading-snug text-muted-foreground">
          <span className="text-primary">❀</span> press play — this one is permanently attached to
          memories of you.
        </p>

        <NextButton onClick={onNext}>see our album →</NextButton>
      </div>
    </div>
  );
}
