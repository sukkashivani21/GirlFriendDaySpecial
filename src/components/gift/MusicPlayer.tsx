// import { useEffect, useState } from "react";
// import { mochiDuo } from "./data";

// export function MusicPlayer() {
//   const [playing, setPlaying] = useState(true);
//   const [t, setT] = useState(4);
//   const total = 214;

//   useEffect(() => {
//     if (!playing) return;
//     const id = window.setInterval(() => setT((v) => (v + 1) % total), 1000);
//     return () => window.clearInterval(id);
//   }, [playing]);

//   const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

//   return (
//     <div className="card-soft p-5">
//       <p className="text-xs font-bold tracking-[0.22em] text-pink uppercase">now playing</p>
//       <div className="mt-3 flex items-center gap-4">
//         <img
//           src={mochiDuo}
//           alt="Our song cover"
//           loading="lazy"
//           width={600}
//           height={600}
//           className="h-16 w-16 shrink-0 rounded-xl bg-secondary object-contain p-1"
//         />
//         <div className="min-w-0">
//           <p className="font-display truncate text-xl font-bold text-foreground">Our Song</p>
//           <p className="truncate text-sm text-muted-foreground">the one that&apos;s ours</p>
//         </div>
//       </div>
//       <div className="mt-4 flex items-center gap-3">
//         <button
//           type="button"
//           onClick={() => setPlaying((p) => !p)}
//           aria-label={playing ? "Pause" : "Play"}
//           className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform active:scale-95"
//         >
//           {playing ? (
//             <span className="flex gap-[3px]">
//               <span className="block h-4 w-[3px] rounded bg-current" />
//               <span className="block h-4 w-[3px] rounded bg-current" />
//             </span>
//           ) : (
//             <span className="ml-[2px] block border-y-[7px] border-l-[11px] border-y-transparent border-l-current" />
//           )}
//         </button>
//         <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
//           <div
//             className="h-full rounded-full bg-primary transition-[width] duration-1000 ease-linear"
//             style={{ width: `${(t / total) * 100}%` }}
//           />
//         </div>
//         <span className="shrink-0 text-sm text-muted-foreground">
//           {fmt(t)} / {fmt(total)}
//         </span>
//       </div>
//     </div>
//   );
// }
import { useEffect, useRef, useState } from "react";
import { mochiDuo } from "./data";

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setT(audio.currentTime);
    const setDuration = () => setTotal(audio.duration || 0);

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", setDuration);
    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", setDuration);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
    } else {
      audio.play();
    }
    setPlaying(!playing);
  };

  const fmt = (s: number) => {
    if (!isFinite(s)) return "0:00";
    return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
  };

  return (
    <div className="card-soft p-5">
      <audio ref={audioRef} src="/our-song.mpeg" preload="metadata" />
      <p className="text-xs font-bold tracking-[0.22em] text-pink uppercase">now playing</p>
      <div className="mt-3 flex items-center gap-4">
        <img
          src={mochiDuo}
          alt="Our song cover"
          loading="lazy"
          width={600}
          height={600}
          className="h-16 w-16 shrink-0 rounded-xl bg-secondary object-contain p-1"
        />
        <div className="min-w-0">
          <p className="font-display truncate text-xl font-bold text-foreground">Our Song</p>
          <p className="truncate text-sm text-muted-foreground">the one that&apos;s ours</p>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? "Pause" : "Play"}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform active:scale-95"
        >
          {playing ? (
            <span className="flex gap-[3px]">
              <span className="block h-4 w-[3px] rounded bg-current" />
              <span className="block h-4 w-[3px] rounded bg-current" />
            </span>
          ) : (
            <span className="ml-[2px] block border-y-[7px] border-l-[11px] border-y-transparent border-l-current" />
          )}
        </button>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-1000 ease-linear"
            style={{ width: total ? `${(t / total) * 100}%` : "0%" }}
          />
        </div>
        <span className="shrink-0 text-sm text-muted-foreground">
          {fmt(t)} / {fmt(total)}
        </span>
      </div>
    </div>
  );
}