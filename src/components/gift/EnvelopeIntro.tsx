type Props = { onBegin: () => void };

export function EnvelopeIntro({ onBegin }: Props) {
  return (
    <button
      type="button"
      onClick={onBegin}
      aria-label="Tap anywhere to begin"
      className="grid-paper flex min-h-screen w-full cursor-pointer flex-col items-center justify-center px-5"
    >
      <div className="animate-rise relative w-full max-w-md">
        {/* letter peeking out of the envelope */}
        <div className="animate-float relative z-20 mx-auto w-[92%] rounded-lg bg-card px-6 pt-8 pb-16 text-center shadow-[0_20px_50px_-30px_rgba(90,40,140,0.55)]">
          <span className="absolute top-4 left-4 text-lg text-primary-soft">♥</span>
          <span className="absolute top-4 right-4 text-lg text-primary-soft">♥</span>
          <p className="font-display text-3xl font-bold text-foreground">Hi Sita🖤!</p>
          <p className="font-hand mt-4 text-2xl leading-relaxed text-card-foreground">
            I made a little something
            <br />
            just for you...
          </p>
          <p className="font-hand mt-4 text-2xl font-semibold text-primary">
            happy girlfriend&apos;s day ❀
          </p>
        </div>

        {/* envelope */}
        <div className="relative z-30 -mt-12">
          <div className="relative h-56 overflow-hidden rounded-2xl border-2 border-primary/40 bg-primary-soft/70">
            <div
              className="absolute inset-x-0 top-0 h-40 border-b border-primary/20 bg-primary-soft/90"
              style={{ clipPath: "polygon(0 0, 50% 72%, 100% 0)" }}
            />
            <div className="absolute inset-x-6 bottom-8 rotate-[-4deg] border-2 border-dashed border-primary/60 px-4 py-2 text-center text-xs font-semibold tracking-[0.18em] text-primary uppercase">
              happy girlfriend&apos;s day
            </div>
            <div className="absolute bottom-14 left-1/2 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full border-2 border-card bg-primary text-2xl text-primary-foreground shadow-lg">
              ♥
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-sm tracking-[0.3em] text-muted-foreground uppercase">
          tap anywhere to begin
        </p>
      </div>
    </button>
  );
}
