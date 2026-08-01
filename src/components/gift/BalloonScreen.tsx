import balloon from "@/assets/balloon.png";

export function BalloonScreen() {
  return (
    <div className="grid-paper flex min-h-screen w-full flex-col items-center justify-center px-6">
      <h1 className="font-display animate-rise text-center text-3xl font-bold text-foreground sm:text-4xl">
        Happy Girlfriend&apos;s Day
      </h1>
      <img
        src={balloon}
        alt="Hot air balloon carrying a love letter"
        width={700}
        height={900}
        className="animate-float mt-8 w-56 sm:w-64"
      />
      <p className="font-hand mt-10 text-2xl text-muted-foreground">a delivery for you...</p>
    </div>
  );
}
