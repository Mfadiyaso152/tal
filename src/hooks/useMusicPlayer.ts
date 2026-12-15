import { useCallback, useEffect, useRef, useState } from 'react';

export type MusicSourceMode = 'youtube' | 'ambient';

const YOUTUBE_VIDEO_ID = 'hnbALhWMLJI';
export const YOUTUBE_SHARE_URL = 'https://youtu.be/hnbALhWMLJI?si=2w8j7G0a6pSYKsWI';

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (volume: number) => void;
  destroy: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        elementId: string,
        options: {
          height: string | number;
          width: string | number;
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YTPlayerInstance }) => void;
            onStateChange?: (event: { data: number }) => void;
            onError?: () => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState?: {
        PLAYING: number;
        PAUSED: number;
        ENDED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

// Gentle warm music-box / piano chord arpeggio frequencies (F major 9 / D minor 9)
const AMBIENT_NOTES = [
  261.63, // C4
  329.63, // E4
  392.0,  // G4
  493.88, // B4
  587.33, // D5
  440.0,  // A4
  349.23, // F4
  523.25, // C5
];

export function useMusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [mode, setMode] = useState<MusicSourceMode>('youtube');
  const [volume, setVolumeState] = useState(65);
  const [ytReady, setYtReady] = useState(false);
  const [ytUnavailable, setYtUnavailable] = useState(false);

  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const ambientIntervalRef = useRef<number | null>(null);
  const noteIdxRef = useRef(0);
  const modeRef = useRef<MusicSourceMode>(mode);
  const isPlayingRef = useRef(isPlaying);

  modeRef.current = mode;
  isPlayingRef.current = isPlaying;

  // Initialize YouTube IFrame API cleanly once
  useEffect(() => {
    const containerId = 'yt-taleen-audio-host';
    let host = document.getElementById(containerId);
    if (!host) {
      host = document.createElement('div');
      host.id = containerId;
      host.style.position = 'fixed';
      host.style.width = '1px';
      host.style.height = '1px';
      host.style.opacity = '0';
      host.style.pointerEvents = 'none';
      host.style.left = '-9999px';
      document.body.appendChild(host);
    }

    const createPlayer = () => {
      if (!window.YT?.Player || ytPlayerRef.current) return;
      try {
        ytPlayerRef.current = new window.YT.Player(containerId, {
          height: '1',
          width: '1',
          videoId: YOUTUBE_VIDEO_ID,
          playerVars: {
            autoplay: 0,
            controls: 0,
            loop: 1,
            playlist: YOUTUBE_VIDEO_ID,
            playsinline: 1,
            rel: 0,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              setYtReady(true);
              event.target.setVolume(volume);
            },
            onStateChange: (event) => {
              const playingState = window.YT?.PlayerState?.PLAYING ?? 1;
              const pausedState = window.YT?.PlayerState?.PAUSED ?? 2;
              if (modeRef.current === 'youtube') {
                if (event.data === playingState) setIsPlaying(true);
                else if (event.data === pausedState) setIsPlaying(false);
              }
            },
            onError: () => {
              setYtUnavailable(true);
              if (modeRef.current === 'youtube' && isPlayingRef.current) {
                setMode('ambient');
              }
            },
          },
        });
      } catch {
        setYtUnavailable(true);
      }
    };

    if (window.YT?.Player) {
      createPlayer();
    } else {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (prevReady) prevReady();
        createPlayer();
      };

      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        script.onerror = () => setYtUnavailable(true);
        document.head.appendChild(script);
      }
    }

    return () => {
      if (ambientIntervalRef.current !== null) {
        window.clearInterval(ambientIntervalRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const stopAmbientLoop = useCallback(() => {
    if (ambientIntervalRef.current !== null) {
      window.clearInterval(ambientIntervalRef.current);
      ambientIntervalRef.current = null;
    }
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.18);
    }
  }, []);

  const playSoftNote = useCallback((freq: number) => {
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;
    if (!ctx || !master) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const oscOver = ctx.createOscillator();
    const noteGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    oscOver.type = 'triangle';
    oscOver.frequency.setValueAtTime(freq * 2, now);

    const overGain = ctx.createGain();
    overGain.gain.setValueAtTime(0.08, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.exponentialRampToValueAtTime(0.22, now + 0.06);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, now + 2.4);

    osc.connect(filter);
    oscOver.connect(overGain);
    overGain.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(master);

    osc.start(now);
    oscOver.start(now);
    osc.stop(now + 2.5);
    oscOver.stop(now + 2.5);
  }, []);

  const startAmbientLoop = useCallback(
    (vol: number) => {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }
      if (!masterGainRef.current) {
        masterGainRef.current = ctx.createGain();
        masterGainRef.current.connect(ctx.destination);
      }
      masterGainRef.current.gain.setTargetAtTime((vol / 100) * 0.45, ctx.currentTime, 0.15);

      if (ambientIntervalRef.current !== null) {
        window.clearInterval(ambientIntervalRef.current);
      }

      // Play initial chord note immediately
      playSoftNote(AMBIENT_NOTES[noteIdxRef.current % AMBIENT_NOTES.length]);
      noteIdxRef.current += 1;

      ambientIntervalRef.current = window.setInterval(() => {
        const freq = AMBIENT_NOTES[noteIdxRef.current % AMBIENT_NOTES.length];
        playSoftNote(freq);
        noteIdxRef.current += 1;
      }, 950);
    },
    [playSoftNote]
  );

  const play = useCallback(() => {
    if (mode === 'youtube' && ytReady && !ytUnavailable && ytPlayerRef.current) {
      stopAmbientLoop();
      ytPlayerRef.current.setVolume(volume);
      ytPlayerRef.current.playVideo();
      setIsPlaying(true);
    } else {
      if (mode === 'youtube' && ytUnavailable) {
        setMode('ambient');
      }
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.pauseVideo();
        } catch {
          // ignore
        }
      }
      startAmbientLoop(volume);
      setIsPlaying(true);
    }
  }, [mode, ytReady, ytUnavailable, volume, stopAmbientLoop, startAmbientLoop]);

  const pause = useCallback(() => {
    if (ytPlayerRef.current) {
      try {
        ytPlayerRef.current.pauseVideo();
      } catch {
        // ignore
      }
    }
    stopAmbientLoop();
    setIsPlaying(false);
  }, [stopAmbientLoop]);

  const togglePlay = useCallback(() => {
    if (isPlaying) pause();
    else play();
  }, [isPlaying, play, pause]);

  const switchMode = useCallback(
    (nextMode: MusicSourceMode) => {
      if (nextMode === mode) return;
      const wasPlaying = isPlaying;
      pause();
      setMode(nextMode);
      if (wasPlaying) {
        window.setTimeout(() => {
          if (nextMode === 'youtube' && ytReady && !ytUnavailable && ytPlayerRef.current) {
            ytPlayerRef.current.setVolume(volume);
            ytPlayerRef.current.playVideo();
            setIsPlaying(true);
          } else {
            startAmbientLoop(volume);
            setIsPlaying(true);
          }
        }, 60);
      }
    },
    [mode, isPlaying, pause, ytReady, ytUnavailable, volume, startAmbientLoop]
  );

  const setVolume = useCallback((nextVolume: number) => {
    const clamped = Math.max(0, Math.min(100, nextVolume));
    setVolumeState(clamped);
    if (ytPlayerRef.current) {
      try {
        ytPlayerRef.current.setVolume(clamped);
      } catch {
        // ignore
      }
    }
    if (masterGainRef.current && audioCtxRef.current && isPlayingRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        (clamped / 100) * 0.45,
        audioCtxRef.current.currentTime,
        0.1
      );
    }
  }, []);

  return {
    isPlaying,
    mode,
    volume,
    ytReady,
    ytUnavailable,
    togglePlay,
    play,
    pause,
    switchMode,
    setVolume,
  };
}
