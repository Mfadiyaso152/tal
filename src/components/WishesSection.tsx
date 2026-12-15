import { useRef } from 'react';
import { motion } from 'motion/react';
import type { BurstKind } from './CelebrationCanvas';

interface WishesSectionProps {
  onCelebrate: (kind?: BurstKind, x?: number, y?: number) => void;
}

const DEDICATED_MESSAGES = [
  {
    index: '٠١',
    title: 'أجمل صدفة في العمر',
    subtitle: 'كلمات من القلب · امتنان دائم',
    body: 'تالين تدريين وش أحلى شيء صار لي؟ اني عرفتك ودخلتي حياتي وصرتي جزء من أيامي وتفاصيلي والله اني محظوظ فيك وأتمنى ما يحرمني منك أبد',
  },
  {
    index: '٠٢',
    title: 'دعوة في يوم ميلادك',
    subtitle: 'بداية عام جديد · قلب أبيض',
    body: 'في يوم ميلادك أتمنى من ربي يحقق لك كل أمنياتك ويبعد عنك كل ضيقة ويكتب لك أيام حلوة تشبه قلبك وتكون هالسنة بداية لكل شيء تتمنينه',
  },
];

export function WishesSection({ onCelebrate }: WishesSectionProps) {
  const celebratedRef = useRef(false);

  const handleEnterMessages = () => {
    if (celebratedRef.current) return;
    celebratedRef.current = true;
    onCelebrate('petals', 0.5, 0.15);
  };

  return (
    <section
      id="messages"
      className="overflow-hidden border-b border-[#E3DACD] bg-[#F2ECE2]/55 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-col gap-3 border-b border-[#E3DACD] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs text-[#6B6259]">٠٣ · رسائل أخرى لتالين</p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#1C1917] sm:text-4xl">
              كلمات محفوظة في هذا اليوم
            </h2>
          </div>
          <p className="text-sm text-[#6B6259]">تظهر تباعاً عند التمرير</p>
        </div>

        <motion.div
          onViewportEnter={handleEnterMessages}
          viewport={{ once: true, amount: 0.25 }}
          className="grid gap-8 lg:grid-cols-2"
        >
          {DEDICATED_MESSAGES.map((msg, idx) => (
            <motion.article
              key={msg.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.14,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between border border-[#E3DACD] bg-[#FFFFFF] p-8 shadow-[0_12px_32px_-20px_rgba(28,25,23,0.1)] sm:p-10"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#E3DACD] pb-4">
                  <span className="font-serif text-xl text-[#B68938]">
                    {msg.index}
                  </span>
                  <span className="text-xs text-[#6B6259]">{msg.subtitle}</span>
                </div>

                <h3 className="mt-6 font-serif text-2xl font-bold text-[#1C1917]">
                  {msg.title}
                </h3>

                <p className="mt-5 font-serif text-lg leading-[2] text-[#1C1917]/95 sm:text-xl">
                  {msg.body}
                </p>
              </div>

              <div className="mt-8 border-t border-[#E3DACD] pt-4 text-xs text-[#6B6259]">
                إهداء خاص لتالين
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
