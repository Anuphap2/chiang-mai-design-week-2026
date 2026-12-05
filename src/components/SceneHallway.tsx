import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Footprints, Sparkles, Volume2 } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { ROOM_3_HALLWAY, type GalleryPlate } from '../data/museumWalk';
import { CinemaFrame } from './CinemaFrame';

interface SceneHallwayProps {
  onSelectPlate: (plateId: string) => void;
}

/** Synthesizes a warm brass bell chime (safe Web Audio API with try/catch) */
function playBrassBellChime(
  audioCtxRef: React.MutableRefObject<AudioContext | null>
) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(0.11, now + 0.014);
    master.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);
    master.connect(ctx.destination);

    const partials = [
      { freq: 987.77, gain: 0.65, decay: 1.8 },
      { freq: 1975.53, gain: 0.24, decay: 1.25 },
      { freq: 2948.0, gain: 0.11, decay: 0.72 },
      { freq: 493.88, gain: 0.2, decay: 1.5 },
    ];

    partials.forEach((p) => {
      const osc = ctx.createOscillator();
      const partialGain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq, now);
      partialGain.gain.setValueAtTime(p.gain, now);
      partialGain.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);

      osc.connect(partialGain);
      partialGain.connect(master);

      osc.start(now);
      osc.stop(now + p.decay + 0.06);
    });
  } catch {
    // Gracefully ignore if Web Audio is blocked or unsupported
  }
}

/** Compact WASOO carbon comparison bar animated by GSAP */
function WasooCarbonBar({ compact = false }: { compact?: boolean }) {
  const rows = [
    { label: 'ดอกไม้สด', metric: '100×', width: '100%', tone: 'bg-[#161817]/22' },
    { label: 'พลาสติก', metric: '10×', width: '28%', tone: 'bg-[#161817]/40' },
    { label: 'WASOO', metric: '1×', width: '9%', tone: 'bg-[#2E5E46]' },
  ];

  return (
    <div
      className={`${
        compact ? 'mt-2 pt-2 space-y-[4px]' : 'mt-3.5 pt-3 space-y-1.5'
      } border-t border-[#161817]/10`}
      aria-label="เปรียบเทียบคาร์บอนฟุตพรินต์: ดอกไม้สด 100 เท่า, พลาสติก 10 เท่า, WASOO 1 เท่า"
    >
      {rows.map((row) => (
        <div
          key={row.label}
          className="grid grid-cols-[54px_1fr_32px] items-center gap-2 text-[10.5px] leading-[1.15]"
        >
          <span
            className={
              row.label === 'WASOO'
                ? 'font-medium text-[#2E5E46]'
                : 'text-[#5B615E]'
            }
          >
            {row.label}
          </span>
          <div className="h-[4px] w-full rounded-full bg-[#161817]/8 overflow-hidden">
            <div
              style={{ width: row.width, transformOrigin: '0% 50%' }}
              className={`wasoo-bar-fill h-full rounded-full ${row.tone} will-change-transform`}
            />
          </div>
          <span
            className={`font-display tabular-nums text-right ${
              row.label === 'WASOO'
                ? 'font-medium text-[#2E5E46]'
                : 'text-[#5B615E]/85'
            }`}
          >
            {row.metric}
          </span>
        </div>
      ))}
    </div>
  );
}

/** Awakening Cube card with GSAP shake timeline + 3 expanding 8-13Hz alpha ripple rings + brass bell */
function AwakeningCubeCard({
  plate,
  onSelect,
  compact = false,
  audioCtxRef,
}: {
  plate: GalleryPlate;
  onSelect: (plateId: string) => void;
  compact?: boolean;
  audioCtxRef: React.MutableRefObject<AudioContext | null>;
}) {
  const [isRinging, setIsRinging] = useState(false);
  const shakeRef = useRef<HTMLDivElement>(null);
  const ripplesRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const triggerChime = useCallback(() => {
    playBrassBellChime(audioCtxRef);
    setIsRinging(true);

    const reduced = prefersReducedMotion();
    if (!reduced && shakeRef.current) {
      gsap
        .timeline()
        .to(shakeRef.current, { rotation: -2.8, duration: 0.08, ease: 'power1.inOut' })
        .to(shakeRef.current, { rotation: 2.8, duration: 0.09, ease: 'power1.inOut' })
        .to(shakeRef.current, { rotation: -1.8, duration: 0.09, ease: 'power1.inOut' })
        .to(shakeRef.current, { rotation: 1.2, duration: 0.08, ease: 'power1.inOut' })
        .to(shakeRef.current, { rotation: 0, duration: 0.14, ease: 'power2.out' });
    }

    if (!reduced && ripplesRef.current) {
      const rings = ripplesRef.current.querySelectorAll('.alpha-ripple-ring');
      gsap.killTweensOf(rings);
      gsap.fromTo(
        rings,
        { scale: 0.22, opacity: 0.78 },
        {
          scale: 1.28,
          opacity: 0,
          duration: 1.25,
          stagger: 0.16,
          ease: 'power2.out',
        }
      );
    }

    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setIsRinging(false);
    }, 1500);
  }, [audioCtxRef]);

  return (
    <div className="relative">
      <div ref={shakeRef} className="relative will-change-transform">
        <CinemaFrame
          plate={plate}
          onSelect={onSelect}
          tone="limestone"
          aspectClass="aspect-[3/4]"
          compact={compact}
        />

        {/* 3 expanding concentric 8–13Hz alpha ripple rings */}
        <div
          ref={ripplesRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 aspect-[3/4] overflow-hidden flex items-center justify-center"
        >
          {[0, 1, 2].map((idx) => (
            <span
              key={idx}
              style={{ opacity: 0 }}
              className="alpha-ripple-ring absolute w-36 h-36 rounded-full border border-[#E5C9A0] shadow-[0_0_18px_rgba(229,201,160,0.38)] will-change-transform"
            />
          ))}
        </div>
      </div>

      <div className={compact ? 'mt-2' : 'mt-3'}>
        <button
          type="button"
          onClick={triggerChime}
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11.5px] font-medium transition-colors cursor-pointer ${
            isRinging
              ? 'border-[#8D6E46]/65 bg-[#8D6E46]/12 text-[#161817]'
              : 'border-[#161817]/16 bg-[#FAF9F6] text-[#161817]/88 hover:border-[#161817]/38 hover:bg-white'
          }`}
        >
          {isRinging ? (
            <Sparkles className="w-3 h-3 text-[#8D6E46] shrink-0" />
          ) : (
            <Volume2 className="w-3 h-3 text-[#5B615E] shrink-0" />
          )}
          <span>เขย่าฟังเสียงกระพรวน</span>
          {isRinging && (
            <span className="font-display tabular-nums text-[10px] text-[#8D6E46] pl-0.5">
              8–13Hz
            </span>
          )}
        </button>
      </div>
    </div>
  );
}

export function SceneHallway({ onSelectPlate }: SceneHallwayProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopStageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // DESKTOP (lg+): TRUE GSAP ScrollTrigger Pinned Horizontal Gallery + containerAnimation
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const stage = desktopStageRef.current;
        const track = trackRef.current;
        if (!stage || !track) return;

        const getTravelX = () =>
          Math.max(track.scrollWidth - window.innerWidth + 96, 0);

        const scrollTween = gsap.to(track, {
          x: () => -getTravelX(),
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: () => '+=' + Math.max(track.scrollWidth - window.innerWidth + 400, 1800),
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                gsap.set(progressBarRef.current, {
                  scaleX: Math.max(0.05, self.progress),
                });
              }
            },
          },
        });

        // Per-plate center-stage focus + inner cinema-window parallax via containerAnimation
        const plates = gsap.utils.toArray<HTMLElement>('.hallway-plate', track);
        plates.forEach((plateEl, idx) => {
          const img = plateEl.querySelector<HTMLElement>('.cinema-parallax-img');

          if (idx > 0) {
            gsap.fromTo(
              plateEl,
              { opacity: 0.55, scale: 0.94 },
              {
                opacity: 1,
                scale: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: plateEl,
                  containerAnimation: scrollTween,
                  start: 'left 96%',
                  end: 'center 52%',
                  scrub: true,
                },
              }
            );
          }

          if (img) {
            const isTopAligned = img.classList.contains('object-top');
            gsap.set(img, {
              scale: 1.12,
              transformOrigin: isTopAligned ? '50% 15%' : '50% 50%',
            });
            gsap.fromTo(
              img,
              { xPercent: -6 },
              {
                xPercent: 6,
                ease: 'none',
                scrollTrigger: {
                  trigger: plateEl,
                  containerAnimation: scrollTween,
                  start: 'left right',
                  end: 'right left',
                  scrub: true,
                },
              }
            );
          }
        });

        // WASOO carbon bar animated cleanly via containerAnimation
        const wasooEl = track.querySelector<HTMLElement>('[data-plate-id="r3-wasoo"]');
        if (wasooEl) {
          const bars = wasooEl.querySelectorAll('.wasoo-bar-fill');
          gsap.fromTo(
            bars,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.75,
              stagger: 0.12,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: wasooEl,
                containerAnimation: scrollTween,
                start: 'left 82%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });

      // MOBILE / TABLET (< lg): Vertical cinema cards with scrubbed clip-path + vertical inner parallax
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        const mobCards = gsap.utils.toArray<HTMLElement>('.hallway-mob-card', section);
        mobCards.forEach((card) => {
          const img = card.querySelector<HTMLElement>('.cinema-parallax-img');
          const cardClip = { top: 12 };
          const applyCardClip = () => {
            card.style.clipPath = `inset(${cardClip.top.toFixed(2)}% 0% 0% 0%)`;
          };
          applyCardClip();
          gsap.fromTo(
            cardClip,
            { top: 12 },
            {
              top: 0,
              ease: 'none',
              onUpdate: applyCardClip,
              scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                end: 'top 46%',
                scrub: 0.7,
              },
            }
          );
          gsap.fromTo(
            card,
            { opacity: 0.25, y: 24 },
            {
              opacity: 1,
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                end: 'top 46%',
                scrub: 0.7,
              },
            }
          );

          if (img) {
            gsap.set(img, { scale: 1.12 });
            gsap.fromTo(
              img,
              { yPercent: -6 },
              {
                yPercent: 6,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.7,
                },
              }
            );
          }
        });

        const mobWasoo = section.querySelector<HTMLElement>('.hallway-mob-wasoo');
        if (mobWasoo) {
          const bars = mobWasoo.querySelectorAll('.wasoo-bar-fill');
          gsap.fromTo(
            bars,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.75,
              stagger: 0.12,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: mobWasoo,
                start: 'top 80%',
                once: true,
              },
            }
          );
        }

        return () => {
          mobCards.forEach((card) => {
            card.style.clipPath = '';
          });
        };
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="scene-3"
      ref={sectionRef}
      aria-labelledby="scene-3-heading"
      className="relative bg-[#F3F2EE] text-[#161817]"
    >
      {/* Street-step micro-header */}
      <div className="border-t border-[#161817]/8 bg-[#F3F2EE] py-6 sm:py-8 px-5 sm:px-8 lg:px-14">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-[12px] sm:text-[13px] text-[#5B615E]">
          <div className="inline-flex items-center gap-2.5">
            <Footprints className="w-3.5 h-3.5 text-[#2E5E46] shrink-0" />
            <span className="font-display tabular-nums font-medium text-[#161817]">
              15:40 → 15:46
            </span>
            <span>· ก้าวเข้าโถงหอศิลปวัฒนธรรมเมืองเชียงใหม่ 80 ม.</span>
          </div>
          <span className="text-[11.5px] text-[#5B615E]/80">
            โซน 8 CREATE HANGZHOU &amp; ลาน Thunders Showcase
          </span>
        </div>
      </div>

      {/* DESKTOP (lg+): TRUE GSAP PINNED HORIZONTAL CORRIDOR */}
      <div
        ref={desktopStageRef}
        className="hidden lg:flex h-[100svh] w-full flex-col justify-between pt-14 pb-16 overflow-hidden bg-[#F3F2EE]"
      >
        {/* Corridor header + horizontal rail progress */}
        <div className="max-w-7xl w-full mx-auto px-12 xl:px-16 flex items-end justify-between gap-10 shrink-0 pt-1">
          <div className="space-y-1 max-w-2xl">
            <div className="flex items-baseline gap-2.5 text-[12px] text-[#5B615E]">
              <span className="font-display tabular-nums text-[#161817] font-medium">
                {ROOM_3_HALLWAY.time}
              </span>
              <span>· {ROOM_3_HALLWAY.venue}</span>
            </div>
            <h2
              id="scene-3-heading"
              className="m-0 text-[clamp(1.55rem,2.4vw,2.25rem)] font-medium tracking-[-0.025em] leading-[1.12] text-[#161817]"
            >
              {ROOM_3_HALLWAY.title}
            </h2>
            <p className="text-[13.5px] leading-[1.5] text-[#5B615E] max-w-[54ch]">
              {ROOM_3_HALLWAY.lead}
            </p>
          </div>

          <div className="flex flex-col items-end gap-1.5 pb-1 shrink-0">
            <span className="text-[11.5px] text-[#5B615E]">
              เลื่อนลงเพื่อเดินตามแนวผนัง (6 ชิ้นงาน)
            </span>
            <div className="w-40 h-[2px] bg-[#161817]/12 overflow-hidden rounded-full">
              <div
                ref={progressBarRef}
                style={{ transform: 'scaleX(0.05)', transformOrigin: '0% 50%' }}
                className="h-full w-full bg-[#161817]/75 will-change-transform"
              />
            </div>
          </div>
        </div>

        {/* Horizontal Gallery Track */}
        <div className="relative w-full overflow-hidden my-auto py-1">
          <div
            ref={trackRef}
            className="flex items-start gap-9 xl:gap-12 w-max pl-14 pr-24 will-change-transform"
          >
            {ROOM_3_HALLWAY.plates.map((plate, index) => {
              // Strictly viewport-height sized so 1280×720 AND 1440×900 have ZERO clipping!
              const widthClass =
                plate.id === 'r3-wasoo'
                  ? 'w-[clamp(185px,24vh,268px)]'
                  : plate.id === 'r3-carpenter'
                    ? 'w-[clamp(185px,24vh,268px)]'
                    : index === 0
                      ? 'w-[clamp(198px,26vh,275px)]'
                      : 'w-[clamp(190px,25vh,272px)]';

              // Subtle architectural vertical rhythm
              const rhythmClass =
                index % 2 === 1 ? 'mt-3' : 'mt-0';

              if (plate.id === 'r3-carpenter') {
                return (
                  <div
                    key={plate.id}
                    data-plate-id={plate.id}
                    className={`hallway-plate shrink-0 ${widthClass} ${rhythmClass} will-change-transform`}
                  >
                    <AwakeningCubeCard
                      plate={plate}
                      onSelect={onSelectPlate}
                      compact
                      audioCtxRef={audioCtxRef}
                    />
                  </div>
                );
              }

              return (
                <div
                  key={plate.id}
                  data-plate-id={plate.id}
                  className={`hallway-plate shrink-0 ${widthClass} ${rhythmClass} will-change-transform`}
                >
                  <CinemaFrame
                    plate={plate}
                    onSelect={onSelectPlate}
                    tone="limestone"
                    aspectClass="aspect-[3/4]"
                    compact
                  />
                  {plate.id === 'r3-wasoo' && <WasooCarbonBar compact />}
                </div>
              );
            })}
          </div>
        </div>

        {/* Corridor footer marker */}
        <div className="max-w-7xl w-full mx-auto px-12 xl:px-16 flex items-center justify-between text-[11.5px] text-[#5B615E]/80 shrink-0">
          <span>โซน 8 CREATE HANGZHOU → Thunders Showcase · งานคราฟต์หมุนเวียน</span>
          <span className="font-display tabular-nums">SCENE 03 / 05</span>
        </div>
      </div>

      {/* MOBILE / TABLET (< lg): Dedicated vertical cinema cards, zero horizontal overflow */}
      <div className="lg:hidden py-14 sm:py-20 px-5 sm:px-8 max-w-2xl mx-auto">
        <div className="space-y-2.5 mb-12">
          <div className="flex items-baseline gap-2.5 text-[12px] text-[#5B615E]">
            <span className="font-display tabular-nums text-[#161817] font-medium">
              {ROOM_3_HALLWAY.time}
            </span>
            <span>· {ROOM_3_HALLWAY.venue}</span>
          </div>
          <h2 className="text-[clamp(1.8rem,6vw,2.45rem)] font-medium tracking-[-0.025em] leading-[1.16] text-[#161817]">
            {ROOM_3_HALLWAY.title}
          </h2>
          <p className="text-[15px] leading-[1.7] text-[#5B615E]">
            {ROOM_3_HALLWAY.lead}
          </p>
        </div>

        <div className="space-y-12">
          {ROOM_3_HALLWAY.plates.map((plate) => {
            if (plate.id === 'r3-carpenter') {
              return (
                <div
                  key={plate.id}
                  className="hallway-mob-card will-change-[clip-path,transform]"
                >
                  <AwakeningCubeCard
                    plate={plate}
                    onSelect={onSelectPlate}
                    audioCtxRef={audioCtxRef}
                  />
                </div>
              );
            }

            return (
              <div
                key={plate.id}
                className={`hallway-mob-card will-change-[clip-path,transform] ${
                  plate.id === 'r3-wasoo' ? 'hallway-mob-wasoo' : ''
                }`}
              >
                <CinemaFrame
                  plate={plate}
                  onSelect={onSelectPlate}
                  tone="limestone"
                  aspectClass="aspect-[3/4]"
                />
                {plate.id === 'r3-wasoo' && <WasooCarbonBar />}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
