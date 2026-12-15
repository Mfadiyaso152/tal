import { useCallback, useRef } from 'react';
import {
  CelebrationCanvas,
  type BurstKind,
  type CelebrationCanvasHandle,
} from './components/CelebrationCanvas';
import { HeroSection } from './components/HeroSection';
import { VinylMusicSection } from './components/VinylMusicSection';
import { SealedLetterSection } from './components/SealedLetterSection';
import { WishesSection } from './components/WishesSection';
import { CakeCelebrationSection } from './components/CakeCelebrationSection';
import { useMusicPlayer } from './hooks/useMusicPlayer';

export default function App() {
  const celebrationRef = useRef<CelebrationCanvasHandle | null>(null);

  const { isPlaying, ytReady, ytUnavailable, togglePlay } = useMusicPlayer();

  const handleCelebrate = useCallback(
    (kind: BurstKind = 'confetti', originXRatio = 0.5, originYRatio = 0.45) => {
      celebrationRef.current?.launchBurst(kind, originXRatio, originYRatio);
    },
    []
  );

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#FAF7F2] text-[#1C1917]">
      <CelebrationCanvas ref={celebrationRef} />

      <main>
        <HeroSection onCelebrate={handleCelebrate} />

        <VinylMusicSection
          isPlaying={isPlaying}
          ytReady={ytReady}
          ytUnavailable={ytUnavailable}
          onTogglePlay={togglePlay}
          onCelebrate={handleCelebrate}
        />

        <SealedLetterSection onCelebrate={handleCelebrate} />

        <WishesSection onCelebrate={handleCelebrate} />

        <CakeCelebrationSection onCelebrate={handleCelebrate} />
      </main>

      <footer className="py-12 text-center">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-[#6B6259] sm:flex-row">
          <p className="font-serif text-base text-[#1C1917]">
            كل عام وأنتِ بخير يا تالين
          </p>
          <p>إهداء خاص ليوم ميلادك · صُمّم بكل محبة</p>
        </div>
      </footer>
    </div>
  );
}
