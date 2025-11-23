import { useEffect, useState } from 'preact/hooks';

// Fecha objetivo en UTC (esto podrías traerlo de una config externa luego)
const WIPE_DATE = new Date('2025-12-20T23:00:00Z').getTime();

export default function Countdown({ textLabels }) {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());
  const [isClient, setIsClient] = useState(false);

  // Evitar errores de hidratación (server vs client time)
  useEffect(() => {
    setIsClient(true);
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  function calculateTimeLeft() {
    const now = new Date().getTime();
    const distance = WIPE_DATE - now;

    if (distance < 0) return { expired: true };

    return {
      days: Math.floor(distance / (1000 * 60 * 60 * 24)),
      hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((distance % (1000 * 60)) / 1000),
    };
  }

  if (!isClient) {
    return (
      <div class="animate-pulse bg-black/60 border border-cyan-500/20 rounded-2xl h-36 w-full max-w-3xl mx-auto" />
    );
  }

  if (timeLeft.expired) {
    return (
      <div class="text-4xl text-red-400 font-bold text-center drop-shadow-[0_0_18px_rgba(255,64,64,0.65)]">
        WIPE IS LIVE!
      </div>
    );
  }

  return (
    <div class="relative isolate w-full max-w-4xl mx-auto overflow-hidden rounded-3xl border border-cyan-500/25 bg-black/70 backdrop-blur-md shadow-[0_0_35px_rgba(0,255,255,0.28)]">
      <div
        class="absolute inset-0 opacity-70"
        style="background: radial-gradient(circle at 30% 30%, rgba(0,255,255,0.18), transparent 40%), radial-gradient(circle at 70% 20%, rgba(255,89,0,0.18), transparent 35%), radial-gradient(circle at 80% 80%, rgba(0,255,128,0.15), transparent 40%);"
      ></div>
      <div class="relative">
        <div class="h-1 bg-gradient-to-r from-cyan-400 via-lime-400 to-amber-400 blur-[1px]" />
        <div class="px-6 py-7 sm:py-9">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p class="text-xs uppercase tracking-[0.3em] text-cyan-200/80 mb-2">ARC Raiders // Wipe Countdown</p>
              <h2 class="text-3xl sm:text-4xl font-black text-white drop-shadow-[0_0_18px_rgba(0,255,255,0.35)]">
                Next Reset
              </h2>
            </div>
            <div class="flex items-center gap-2 text-[11px] font-semibold uppercase text-amber-200/90">
              <span class="inline-flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(0,255,128,0.8)]" />
              Live Sync
            </div>
          </div>

          <div class="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {['days', 'hours', 'minutes', 'seconds'].map((unit) => (
              <div
                key={unit}
                class="relative overflow-hidden rounded-2xl border border-cyan-500/20 bg-gradient-to-b from-zinc-900/80 to-black/70 shadow-[0_0_18px_rgba(0,255,255,0.08)] px-4 py-5"
              >
                <div class="absolute inset-0 opacity-60 bg-[radial-gradient(circle_at_20%_20%,rgba(0,255,255,0.2),transparent_45%)]" />
                <div class="relative flex flex-col items-center gap-2">
                  <div class="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight drop-shadow-[0_0_20px_rgba(0,255,255,0.5)]">
                    {String(timeLeft[unit]).padStart(2, '0')}
                  </div>
                  <div class="text-[11px] uppercase tracking-[0.25em] text-zinc-300">{textLabels[unit]}</div>
                  <div class="h-px w-10 bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent" />
                </div>
              </div>
            ))}
          </div>

          <div class="mt-6 flex justify-between text-xs text-zinc-400">
            <span class="flex items-center gap-2">
              <span class="inline-block h-2 w-6 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(0,255,255,0.7)]" />
              Local time sync & DST aware
            </span>
            <span class="text-amber-300/80">ARC Raiders</span>
          </div>
        </div>
      </div>
    </div>
  );
}
