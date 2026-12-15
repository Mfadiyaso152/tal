import { useEffect } from 'react';
import { motion } from 'motion/react';
import { EditorialImage } from './EditorialImage';
import type { BurstKind } from './CelebrationCanvas';
import heroFloralImg from '../assets/images/taleen_hero_floral_1797353487041.jpg';

interface HeroSectionProps {
  onCelebrate: (kind?: BurstKind, x?: number, y?: number) => void;
}

export function HeroSection({ onCelebrate }: HeroSectionProps) {
  useEffect(() => {
    const t1 = window.setTimeout(() => {
      onCelebrate('fountain', 0.5, 0.9);
    }, 300);
    const t2 = window.setTimeout(() => {
      onCelebrate('petals', 0.5, 0.12);
    }, 650);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-[#E3DACD] py-16 lg:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-stretch gap-12 px-6 lg:grid-cols-12 lg:gap-16">
        {/* Text column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-center lg:col-span-7"
        >
          <div className="space-y-6">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="h-[1px] w-20 origin-right bg-[#B68938]"
              aria-hidden="true"
            />
            <h1 className="font-serif text-4xl font-bold leading-[1.28] text-[#1C1917] sm:text-5xl lg:text-6xl">
              كل عام وأنتِ بخير يا{' '}
              <span className="text-[#B68938]">تالين</span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#6B6259] sm:text-lg">
              يومٌ لم يُخلق ليكون عادياً، بل ليكون شاهداً على أجمل أقدار العمر
              وأحلى أيامه. مرّري للأسفل بهدوء لتستمعي للموسيقى وتُفتح أمامكِ
              الرسائل وتُضاء ثم تنطفئ شموع عيدك.
            </p>
          </div>
        </motion.div>

        {/* Portrait Editorial Frame */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:col-span-5"
        >
          <EditorialImage
            src={heroFloralImg}
            alt="ورود بيضاء وشمع مضيء وشريط حريري احتفالاً بعيد ميلاد تالين"
            aspectClassName="aspect-[3/4] lg:h-full"
            className="h-full"
          />
        </motion.div>
      </div>
    </section>
  );
}
