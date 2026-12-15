import { motion } from 'motion/react';
import { YOUTUBE_SHARE_URL } from '../hooks/useMusicPlayer';
import type { BurstKind } from './CelebrationCanvas';

interface VinylMusicSectionProps {
  isPlaying: boolean;
  ytReady: boolean;
  ytUnavailable: boolean;
  onTogglePlay: () => void;
  onCelebrate: (kind?: BurstKind, x?: number, y?: number) => void;
}

export function VinylMusicSection({
  isPlaying,
  ytReady,
  ytUnavailable,
  onTogglePlay,
  onCelebrate,
}: VinylMusicSectionProps) {
  const handleDiscClick = () => {
    if (!isPlaying) {
      onCelebrate('sparkle', 0.5, 0.45);
    }
    onTogglePlay();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleDiscClick();
    }
  };

  return (
    <section
      id="music"
      className="overflow-hidden border-b border-[#E3DACD] bg-[#F2ECE2]/65 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center"
        >
          <p className="text-xs text-[#6B6259]">٠١ · موسيقى البداية</p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl">
            أسطوانة الأغنية المهداة لتالين
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#6B6259]">
            {isPlaying
              ? 'الأسطوانة تدور الآن — اضغطي عليها في أي وقت لإيقاف الموسيقى مؤقتاً'
              : 'اضغطي على الأسطوانة لتشغيل الموسيقى الخفيفة قبل قراءة الرسائل'}
          </p>

          {/* Interactive Vinyl Turntable */}
          <div
            role="button"
            tabIndex={0}
            aria-pressed={isPlaying}
            aria-label={isPlaying ? 'إيقاف الأسطوانة الموسيقية' : 'تشغيل الأسطوانة الموسيقية'}
            onClick={handleDiscClick}
            onKeyDown={handleKeyDown}
            className="group relative mt-10 flex cursor-pointer items-center justify-center rounded-full p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B68938]"
          >
            {/* Expanding Golden Resonance Rings while playing */}
            {isPlaying && (
              <>
                <span
                  aria-hidden="true"
                  className="animate-vinyl-ring pointer-events-none absolute inset-2 rounded-full border border-[#B68938]/40"
                />
                <span
                  aria-hidden="true"
                  className="animate-vinyl-ring pointer-events-none absolute inset-2 rounded-full border border-[#B68938]/30"
                  style={{ animationDelay: '1.3s' }}
                />
                {/* Floating musical notes */}
                <span
                  aria-hidden="true"
                  className="animate-float-note pointer-events-none absolute -top-2 right-6 font-serif text-xl text-[#B68938]"
                >
                  ♪
                </span>
                <span
                  aria-hidden="true"
                  className="animate-float-note pointer-events-none absolute top-4 left-4 font-serif text-2xl text-[#B68938]"
                  style={{ animationDelay: '0.9s' }}
                >
                  ♫
                </span>
                <span
                  aria-hidden="true"
                  className="animate-float-note pointer-events-none absolute bottom-10 -right-2 font-serif text-lg text-[#9A6E24]"
                  style={{ animationDelay: '1.7s' }}
                >
                  ♪
                </span>
              </>
            )}

            {/* Turntable Base Shadow Ring */}
            <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-[#D8CEBE] bg-[#FAF7F2] p-3 shadow-[0_24px_60px_-15px_rgba(182,137,56,0.22)] sm:h-72 sm:w-72">
              {/* Spinning Vinyl Disc */}
              <div
                className={`relative flex h-full w-full items-center justify-center rounded-full shadow-inner transition-transform duration-300 group-hover:scale-[1.015] ${
                  isPlaying ? 'animate-vinyl-spin' : ''
                }`}
                style={{
                  background:
                    'radial-gradient(circle at center, #292524 0%, #1c1917 34%, #2e2a27 35%, #181614 48%, #2a2623 49%, #141210 66%, #292524 67%, #1c1917 85%, #11100e 100%)',
                }}
              >
                {/* Subtle vinyl light reflection */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full opacity-25"
                  style={{
                    background:
                      'conic-gradient(from 40deg, transparent 0deg, rgba(255,255,255,0.45) 35deg, transparent 75deg, transparent 180deg, rgba(255,255,255,0.35) 215deg, transparent 255deg)',
                  }}
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-5 rounded-full border border-white/10"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-10 rounded-full border border-white/10"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-14 rounded-full border border-white/10"
                />

                {/* Champagne Gold Center Label */}
                <div className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 border-[#E6CB8E]/60 bg-gradient-to-br from-[#D4AF63] via-[#B68938] to-[#8C6520] text-[#FAF7F2] shadow-md sm:h-26 sm:w-26">
                  <span className="font-serif text-xl font-bold tracking-wide">
                    تالين
                  </span>
                  <span className="mt-0.5 text-[10px] tracking-wide text-[#FAF7F2]/85">
                    {isPlaying ? 'تعمل الآن' : 'اضغطي للتشغيل'}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2.5 w-2.5 rounded-full border border-[#8C6520] bg-[#FAF7F2]"
                  />
                </div>
              </div>

              {/* Pivoting Brass Tonearm */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 -left-2 z-20 transition-transform duration-700 ease-out"
                style={{
                  transformOrigin: '20px 20px',
                  transform: isPlaying ? 'rotate(-16deg)' : 'rotate(-42deg)',
                }}
              >
                <svg
                  width="96"
                  height="136"
                  viewBox="0 0 96 136"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="20" cy="20" r="14" fill="#B68938" stroke="#FAF7F2" strokeWidth="2" />
                  <circle cx="20" cy="20" r="5" fill="#1C1917" />
                  <path
                    d="M20 20 L48 82 L60 112"
                    stroke="#9A6E24"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <rect
                    x="53"
                    y="108"
                    width="12"
                    height="20"
                    rx="2"
                    transform="rotate(-22 53 108)"
                    fill="#1C1917"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-[#6B6259]">
            <span>
              {ytUnavailable
                ? 'عزف بيانو هادئ'
                : ytReady
                ? 'الأغنية المهداة جاهزة'
                : 'جاري تجهيز الأسطوانة'}
            </span>
            <span aria-hidden="true">·</span>
            <a
              href={YOUTUBE_SHARE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#B68938] underline decoration-[#B68938]/40 underline-offset-4 transition-colors hover:text-[#1C1917]"
            >
              فتح الأغنية في يوتيوب
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
