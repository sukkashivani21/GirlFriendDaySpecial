import { flowerBasket, mochiDuo } from "./data";

export function LetterScreen({ onRestart }: { onRestart: () => void }) {
  return (
    <div className="paper-lines min-h-screen w-full px-5 py-10">
      <div className="mx-auto w-full max-w-md">
        <div className="relative flex justify-center">
          <span className="tape absolute -top-1 left-8 h-8 w-24 rotate-[-10deg] rounded-sm" />
          <span className="tape absolute -top-1 right-8 h-8 w-24 rotate-[10deg] rounded-sm" />
          <h1 className="font-display bg-card px-6 py-3 text-2xl font-bold text-foreground shadow-sm">
            A Note For You
          </h1>
        </div>
        <span className="tape mt-6 flex h-8 w-32 items-center justify-center gap-2 rounded-sm">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="h-2 w-2 rounded-full bg-card/80" />
          ))}
        </span>

        <div className="font-hand mt-8 space-y-6 text-2xl leading-[2.6rem] text-card-foreground">
          <p className="text-primary">Sita,</p>
          <p>
            Nak theliyadu ela kuda evaru ana girlfriend ela gift istharu aniii but nak ayithe nachindi
            maybe not the best kani nak feelings ayithe ani endulo unnai.
          </p>
          <p>
            Manam relationship lo poyi more than 1 year chala enjoy chesina nitho thiragadam nitho undadam chala happy
            kani okati chala happy appudu unta when are happy ninu happy gah chusthe nen happy
            even chala godavalu ochinai.
          </p>
          <p>
            Love You Sita🫂🖤
            Future lo kuda manam enthe kalsi undatam ani hope chestuu.
          </p>
        </div>

        <div className="mt-10 flex items-end justify-center gap-4">
          <img
            src={flowerBasket}
            alt="Basket of roses"
            loading="lazy"
            className="w-28 rotate-[-4deg] bg-card p-2 shadow-sm"
          />
          <img
            src={mochiDuo}
            alt="Two cute cats"
            loading="lazy"
            className="w-28 rotate-[4deg] bg-card p-2 shadow-sm"
          />
        </div>

        <div className="font-hand mt-10 text-2xl text-card-foreground">
          <p>always in your corner,</p>
          <p className="mt-4 border-b-2 border-primary/40 pb-1 text-3xl text-primary italic">
            Krishna
          </p>
        </div>

        <p className="mt-12 text-center text-xs font-bold tracking-[0.3em] text-pink uppercase">
          ❀ made with love by me
        </p>

        <div className="mt-6 flex justify-center pb-10">
          <button
            type="button"
            onClick={onRestart}
            className="rounded-full border-2 border-primary/40 bg-card px-8 py-3 text-base font-bold text-primary transition-transform active:scale-95"
          >
            start over ↺
          </button>
        </div>
      </div>
    </div>
  );
}
