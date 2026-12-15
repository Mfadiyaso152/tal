import { useEffect, useRef, useState } from 'react';
import type { BurstKind } from './CelebrationCanvas';

interface CakeCelebrationSectionProps {
  onCelebrate: (kind?: BurstKind, x?: number, y?: number) => void;
}

const CANDLE_COUNT = 5;

export function CakeCelebrationSection({
  onCelebrate,
}: CakeCelebrationSectionProps) {
  const [litCandles, setLitCandles] = useState<boolean[]>(() =>
    Array.from({ length: CANDLE_COUNT }, () => true)
  );
  const sectionRef = useRef<HTMLElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const timeouts: number[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || startedRef.current) return;
        startedRef.current = true;
        observer.disconnect();

        for (let i = 0; i < CANDLE_COUNT; i++) {
          const t = window.setTimeout(() => {
            setLitCandles((prev) => {
              const next = [...prev];
              next[i] = false;
              return next;
            });

            onCelebrate('sparkle', 0.35 + i * 0.08, 0.5);

            if (i === CANDLE_COUNT - 1) {
              onCelebrate('fireworks', 0.5, 0.28);
              const tFountain = window.setTimeout(
                () => onCelebrate('fountain', 0.5, 0.9),
                180
              );
              const tConfetti = window.setTimeout(
                () => onCelebrate('confetti', 0.5, 0.45),
                360
              );
              const tPetals = window.setTimeout(
                () => onCelebrate('petals', 0.5, 0.12),
                620
              );
              timeouts.push(tFountain, tConfetti, tPetals);
            }
          }, 700 + i * 240);
          timeouts.push(t);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      timeouts.forEach((t) => window.clearTimeout(t));
    };
  }, [onCelebrate]);

  const litCount = litCandles.filter(Boolean).length;

  return (
    <section
      ref={sectionRef}
      id="celebration"
      className="overflow-x-clip border-b border-[#E3DACD] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-12 flex flex-col gap-3 border-b border-[#E3DACD] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs text-[#6B6259]">٠٤ · لحظة الشموع</p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl">
              شموع عيد ميلاد تالين
            </h2>
          </div>
          <p className="tabular-nums text-sm text-[#B68938]">
            {litCount === 0
              ? 'انطفأت الشموع وبدأ الاحتفال'
              : `الشموع المضاءة: ${litCount} من ${CANDLE_COUNT}`}
          </p>
        </div>

        {/* Centered Pure Auto-Extinguishing Candles Stage (cake photo removed) */}
        <div className="relative flex flex-col items-center justify-center overflow-hidden border border-[#E3DACD] bg-[#FFFFFF] px-8 py-14 shadow-[0_14px_40px_-20px_rgba(28,25,23,0.1)] sm:px-14 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-1000"
            style={{
              opacity: litCount > 0 ? 0.15 + litCount * 0.08 : 0,
              background:
                'radial-gradient(circle at 50% 38%, rgba(212,175,99,0.55) 0%, rgba(250,247,242,0) 68%)',
            }}
          />

          <div className="relative z-10 flex items-end justify-center gap-7 py-6 sm:gap-12">
            {litCandles.map((isLit, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="relative flex h-48 w-10 flex-col items-center justify-end">
                  {isLit ? (
                    <div className="relative mb-1 flex flex-col items-center">
                      <div
                        aria-hidden="true"
                        className="absolute -top-3 h-10 w-10 rounded-full bg-[#D4AF63]/40 blur-md"
                      />
                      <svg
                        viewBox="0 0 24 36"
                        className="animate-candle-flame h-9 w-5"
                        aria-hidden="true"
                      >
                        <path
                          d="M12 1C12 1 21 13 21 22C21 28.6274 16.9706 34 12 34C7.02944 34 3 28.6274 3 22C3 13 12 1 12 1Z"
                          fill="#D4AF63"
                        />
                        <path
                          d="M12 11C12 11 17 18.5 17 23.5C17 27.6421 14.7614 31 12 31C9.23858 31 7 27.6421 7 23.5C7 18.5 12 11 12 11Z"
                          fill="#FFF7DC"
                        />
                      </svg>
                    </div>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="animate-smoke-rise mb-2 h-7 w-1.5 rounded-full bg-[#6B6259]/35 blur-[2px]"
                    />
                  )}

                  {/* Wick */}
                  <div className="h-2.5 w-[2px] bg-[#57534E]" />

                  {/* Taper Candle Body */}
                  <div
                    className={`w-4.5 rounded-t-sm border transition-all duration-500 ${
                      idx % 2 === 0 ? 'h-32' : 'h-26'
                    } ${
                      isLit
                        ? 'border-[#D4AF63]/45 bg-gradient-to-b from-[#FAF7F2] via-[#EFE6D7] to-[#D9CBB5]'
                        : 'border-[#D6CFC4] bg-gradient-to-b from-[#ECE6DC] to-[#CFC6B8]'
                    }`}
                  />

                  {/* Brass Holder */}
                  <div className="h-2.5 w-8 rounded-b-sm bg-gradient-to-r from-[#8C6520] via-[#CFA75C] to-[#8C6520]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
