import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap, prefersReducedMotion, ScrollTrigger } from './lib/gsap';
import { CINEMA_STOPS, CinemaHud } from './components/CinemaHud';
import { SceneEntrance } from './components/SceneEntrance';
import { ScenePopMarket } from './components/ScenePopMarket';
import { SceneReflowers } from './components/SceneReflowers';
import { SceneHallway } from './components/SceneHallway';
import { SceneLamlong } from './components/SceneLamlong';
import { SceneDarkScent } from './components/SceneDarkScent';
import { EpilogueBooklet } from './components/EpilogueBooklet';
import { LightboxModal } from './components/LightboxModal';
import {
  ALL_WALK_LIGHTBOX_IMAGES,
  getWalkLightboxIndex,
} from './data/museumWalk';
import type { LightboxImage } from './types/lightbox';

const START_MINUTES = 15 * 60 + 7; // 15:07
const END_MINUTES = 17 * 60 + 35; // 17:35

function formatMinutes(totalMinutes: number): string {
  const clamped = Math.max(START_MINUTES, Math.min(END_MINUTES, Math.round(totalMinutes)));
  const hh = Math.floor(clamped / 60);
  const mm = clamped % 60;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const lastClockRef = useRef<string>('15:07');

  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isEpilogueActive, setIsEpilogueActive] = useState(false);
  const [isDarkHud, setIsDarkHud] = useState(false);
  const [clockText, setClockText] = useState('15:07');

  const [lightboxState, setLightboxState] = useState<{
    images: LightboxImage[];
    activeIndex: number | null;
  }>({
    images: [],
    activeIndex: null,
  });

  const isLightboxOpen =
    lightboxState.activeIndex !== null &&
    lightboxState.images[lightboxState.activeIndex] !== undefined;

  // Lenis + gsap.ticker + ScrollTrigger.update integration
  useEffect(() => {
    const reduced = prefersReducedMotion();
    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    if (!reduced) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });

      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);

      tick = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // Refresh ScrollTrigger once fonts & eager images finish loading
    let refreshTimer: number | null = null;
    const scheduleRefresh = () => {
      if (refreshTimer !== null) window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 120);
    };

    const imgs = Array.from(document.querySelectorAll('img'));
    const decodeImg = (img: HTMLImageElement) => {
      if (typeof img.decode === 'function') {
        void img.decode().catch(() => {});
      }
    };
    const onImgSettled = (event: Event) => {
      const target = event.currentTarget as HTMLImageElement | null;
      if (target) decodeImg(target);
      scheduleRefresh();
    };
    imgs.forEach((img) => {
      if (img.complete) {
        decodeImg(img);
      } else {
        img.addEventListener('load', onImgSettled, { once: true });
        img.addEventListener('error', onImgSettled, { once: true });
      }
    });

    if (document.fonts && document.fonts.ready) {
      void document.fonts.ready.then(scheduleRefresh);
    }
    window.addEventListener('load', scheduleRefresh);
    scheduleRefresh();

    return () => {
      if (refreshTimer !== null) window.clearTimeout(refreshTimer);
      window.removeEventListener('load', scheduleRefresh);
      imgs.forEach((img) => {
        img.removeEventListener('load', onImgSettled);
        img.removeEventListener('error', onImgSettled);
      });
      if (tick) gsap.ticker.remove(tick);
      if (lenis) {
        lenis.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  // Pause Lenis while Lightbox is open so background never drifts
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (isLightboxOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isLightboxOpen]);

  // Global HUD telemetry ScrollTriggers: live clock (15:07 -> 17:35), scene dots & dark-chamber HUD switch
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Overall page progress + live afternoon clock
      ScrollTrigger.create({
        trigger: '#main-content',
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${Math.max(
              0.015,
              self.progress
            )})`;
          }
          // Map walk scenes (first ~84% of scroll) cleanly across 15:07 -> 17:35
          const walkProgress = Math.min(1, self.progress / 0.86);
          const mins = START_MINUTES + walkProgress * (END_MINUTES - START_MINUTES);
          const formatted = formatMinutes(mins);
          if (formatted !== lastClockRef.current) {
            lastClockRef.current = formatted;
            setClockText(formatted);
          }
        },
      });

      // Active scene tracking for 6 scenes
      CINEMA_STOPS.forEach((stop, idx) => {
        const el = document.getElementById(stop.id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 45%',
          end: 'bottom 45%',
          onEnter: () => {
            setActiveSceneIndex(idx);
            setIsEpilogueActive(false);
          },
          onEnterBack: () => {
            setActiveSceneIndex(idx);
            setIsEpilogueActive(false);
          },
        });
      });

      // Dark HUD auto-switch specifically inside Scene 5 (TCDC Dark Olfactory Chamber)
      const scene5El = document.getElementById('scene-5');
      if (scene5El) {
        ScrollTrigger.create({
          trigger: scene5El,
          start: 'top 32%',
          end: 'bottom 28%',
          onEnter: () => setIsDarkHud(true),
          onLeave: () => setIsDarkHud(false),
          onEnterBack: () => setIsDarkHud(true),
          onLeaveBack: () => setIsDarkHud(false),
        });
      }

      // Epilogue active state
      const epilogueEl = document.getElementById('epilogue');
      if (epilogueEl) {
        ScrollTrigger.create({
          trigger: epilogueEl,
          start: 'top 45%',
          end: 'bottom bottom',
          onEnter: () => setIsEpilogueActive(true),
          onLeaveBack: () => setIsEpilogueActive(false),
        });
      }
    });

    return () => ctx.revert();
  }, []);

  const handleScrollTo = useCallback((targetId: string) => {
    if (targetId === 'scene-0') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.2 });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return;
    }
    const target = document.getElementById(targetId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0, duration: 1.2 });
    } else {
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }, []);

  const handleOpenLightbox = useCallback(
    (images: LightboxImage[], index: number) => {
      setLightboxState({ images, activeIndex: index });
    },
    []
  );

  const handleSelectWalkPlate = useCallback((plateId: string) => {
    setLightboxState({
      images: ALL_WALK_LIGHTBOX_IMAGES,
      activeIndex: getWalkLightboxIndex(plateId),
    });
  }, []);

  const handleOpenHeroPhoto = useCallback(() => {
    setLightboxState({
      images: ALL_WALK_LIGHTBOX_IMAGES,
      activeIndex: 0,
    });
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxState((prev) => ({ ...prev, activeIndex: null }));
  }, []);

  const handleNavigateLightbox = useCallback((nextIndex: number) => {
    setLightboxState((prev) => ({ ...prev, activeIndex: nextIndex }));
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFBF9] text-[#161817]">
      <a
        href="#scene-1"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-md focus:bg-[#161817] focus:text-[#FAFBF9] focus:text-sm focus:font-medium"
      >
        ข้ามไปยังฉากแรก
      </a>

      <CinemaHud
        activeSceneIndex={activeSceneIndex}
        isEpilogueActive={isEpilogueActive}
        clockText={clockText}
        isDark={isDarkHud}
        progressRef={progressBarRef}
        onScrollTo={handleScrollTo}
      />

      <main id="main-content">
        <SceneEntrance onOpenHeroPhoto={handleOpenHeroPhoto} />
        <ScenePopMarket onSelectPlate={handleSelectWalkPlate} />
        <SceneReflowers onSelectPlate={handleSelectWalkPlate} />
        <SceneHallway onSelectPlate={handleSelectWalkPlate} />
        <SceneLamlong onSelectPlate={handleSelectWalkPlate} />
        <SceneDarkScent onSelectPlate={handleSelectWalkPlate} />
        <EpilogueBooklet onOpenLightbox={handleOpenLightbox} />
      </main>

      <LightboxModal
        images={lightboxState.images}
        activeIndex={lightboxState.activeIndex}
        onClose={handleCloseLightbox}
        onNavigate={handleNavigateLightbox}
      />
    </div>
  );
}
