import { useEffect, useRef } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { EditorialImage } from './EditorialImage';
import type { BurstKind } from './CelebrationCanvas';
import waxSealImg from '../assets/images/taleen_wax_seal_letter_1797353489264.jpg';

interface SealedLetterSectionProps {
  onCelebrate: (kind?: BurstKind, x?: number, y?: number) => void;
}

const MAIN_MESSAGE =
  'كل عام وانتي بخير يا تالين وكل عام وانتي أجمل أقداري وأحلى أيامي اليوم مو يوم عادي اليوم انولدت فيه الإنسانة اللي لها مكانة ما يشبهها أحد بقلبي أتمنى لك سنة مليانة فرح وراحة وتحقيق لكل أمنياتك وأتمنى أكون معك في كل أعياد ميلادك الجاية وأشوفك دايم سعيدة ومبسوطة يا حبيبتي انتي مو بس حبيبتي انتي أجمل شيء صار لي وأحلى صدفة بحياتي أحبك حب أكبر من كل الكلام وكل سنة وانتي حبيبتي وأغلى من كل شيء عندي يا تالين 🤍🎂';

const MESSAGE_WORDS = MAIN_MESSAGE.split(' ');

interface ScrollWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function ScrollWord({ word, progress, range }: ScrollWordProps) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {word}
    </motion.span>
  );
}

export function SealedLetterSection({ onCelebrate }: SealedLetterSectionProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const startCelebratedRef = useRef(false);
  const endCelebratedRef = useRef(false);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest > 0.08 && !startCelebratedRef.current) {
      startCelebratedRef.current = true;
      onCelebrate('petals', 0.5, 0.12);
    }
    if (latest > 0.9 && !endCelebratedRef.current) {
      endCelebratedRef.current = true;
      onCelebrate('confetti', 0.5, 0.45);
      window.setTimeout(() => {
        onCelebrate('fountain', 0.5, 0.9);
      }, 220);
    }
  });

  // Fallback for prefers-reduced-motion: ensure content stays readable
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches && !endCelebratedRef.current) {
      endCelebratedRef.current = true;
    }
  }, []);

  return (
    <section
      id="letter"
      className="overflow-x-clip border-b border-[#E3DACD]"
    >
      <div ref={trackRef} className="relative min-h-[210vh]">
        <div className="sticky top-0 flex min-h-screen items-center py-12 lg:py-16">
          <div className="mx-auto w-full max-w-6xl px-6">
            <div className="mb-8 flex flex-col gap-2 border-b border-[#E3DACD] pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs text-[#6B6259]">٠٢ · الرسالة الرئيسية</p>
                <h2 className="mt-1.5 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl">
                  رسالة من القلب إلى تالين
                </h2>
              </div>
              <p className="text-sm text-[#6B6259]">
                تتكشّف كلمات الرسالة تدريجياً مع التمرير
              </p>
            </div>

            <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Stationery photo */}
              <div className="hidden lg:col-span-5 lg:block">
                <EditorialImage
                  src={waxSealImg}
                  alt="مظروف ورقي فاخر مختوم بالشمع الذهبي وبجانبه زهور الياسمين البيضاء"
                  aspectClassName="aspect-[4/3] lg:h-full"
                  className="h-full"
                />
              </div>

              {/* Progressive Scroll-Revealed Letter Card */}
              <div className="flex flex-col justify-center lg:col-span-7">
                <article className="relative border border-[#B68938]/35 bg-[#FFFFFF] p-7 shadow-[0_14px_40px_-20px_rgba(28,25,23,0.12)] sm:p-11">
                  {/* Thin gold reading progress hairline */}
                  <motion.div
                    aria-hidden="true"
                    style={{ scaleX: lineScaleX }}
                    className="absolute top-0 right-0 left-0 h-[2px] origin-right bg-[#B68938]"
                  />

                  <div className="mb-5 flex items-center justify-between border-b border-[#E3DACD] pb-4 text-xs text-[#6B6259]">
                    <span>إلى تالين · رسالة خاصة</span>
                    <span className="font-serif text-sm text-[#B68938]">
                      عيد ميلاد سعيد
                    </span>
                  </div>

                  <p className="max-w-2xl font-serif text-xl leading-[2.05] text-[#1C1917] sm:text-2xl">
                    {MESSAGE_WORDS.map((word, index) => {
                      const total = MESSAGE_WORDS.length;
                      const start = 0.04 + (index / total) * 0.84;
                      const end = Math.min(0.98, start + (1 / total) * 2.4);
                      return (
                        <span key={index}>
                          <ScrollWord
                            word={word}
                            progress={scrollYProgress}
                            range={[start, end]}
                          />
                          {index < total - 1 ? ' ' : ''}
                        </span>
                      );
                    })}
                  </p>

                  <div className="mt-7 border-t border-[#E3DACD] pt-4 text-xs text-[#6B6259]">
                    كُلّ عام وأنتِ أجمل أقدار العمر
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
