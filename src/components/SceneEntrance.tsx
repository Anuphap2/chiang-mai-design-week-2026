import { useLayoutEffect, useRef } from 'react';
import { ArrowDown, Maximize2 } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { MEDIA } from '../data/mediaManifest';
import { ENTRANCE_DATA } from '../data/museumWalk';

interface SceneEntranceProps {
  onOpenHeroPhoto: () => void;
}

export function SceneEntrance({ onOpenHeroPhoto }: SceneEntranceProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const titleWrapRef = useRef<HTMLDivElement>(null);
  const venueTagRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);

  const heroAsset = MEDIA[ENTRANCE_DATA.heroPlate.mediaKey];

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop pinned cinema portal
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const portal = portalRef.current;
        const portalState = { y: 18, x: 24, r: 6 };
        const applyPortalClip = () => {
          if (portal) {
            portal.style.clipPath = `inset(${portalState.y.toFixed(2)}% ${portalState.x.toFixed(2)}% ${portalState.y.toFixed(2)}% ${portalState.x.toFixed(2)}% round ${portalState.r.toFixed(2)}px)`;
          }
        };
        applyPortalClip();

        gsap.set(photoRef.current, { scale: 1.18 });
        gsap.set(venueTagRef.current, { opacity: 0, y: 18 });
        gsap.set(scrimRef.current, { opacity: 0.42 });

        // Gentle opening entrance animation for hero typography
        gsap.from('.entrance-title-line', {
          yPercent: 105,
          opacity: 0,
          duration: 0.95,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'opacity',
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=140%',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          scrollCueRef.current,
          { opacity: 0, y: -12, duration: 0.2, ease: 'none' },
          0
        )
          .to(
            titleWrapRef.current,
            { yPercent: -55, opacity: 0, duration: 0.55, ease: 'power2.in' },
            0.04
          )
          .to(
            scrimRef.current,
            { opacity: 0.14, duration: 0.7, ease: 'none' },
            0.08
          )
          .fromTo(
            portalState,
            { y: 18, x: 24, r: 6 },
            {
              y: 4,
              x: 4,
              r: 2,
              duration: 0.9,
              ease: 'power2.inOut',
              onUpdate: applyPortalClip,
            },
            0
          )
          .to(
            photoRef.current,
            { scale: 1.0, duration: 0.95, ease: 'power1.out' },
            0
          )
          .to(
            venueTagRef.current,
            { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' },
            0.62
          );

        return () => {
          if (portal) portal.style.clipPath = '';
        };
      });

      // Mobile / Tablet pinned cinema portal
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        const portal = portalRef.current;
        const portalState = { y: 10, x: 8, r: 6 };
        const applyPortalClip = () => {
          if (portal) {
            portal.style.clipPath = `inset(${portalState.y.toFixed(2)}% ${portalState.x.toFixed(2)}% ${portalState.y.toFixed(2)}% ${portalState.x.toFixed(2)}% round ${portalState.r.toFixed(2)}px)`;
          }
        };
        applyPortalClip();

        gsap.set(photoRef.current, { scale: 1.16 });
        gsap.set(venueTagRef.current, { opacity: 0, y: 14 });
        gsap.set(scrimRef.current, { opacity: 0.46 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=90%',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          scrollCueRef.current,
          { opacity: 0, y: -10, duration: 0.2, ease: 'none' },
          0
        )
          .to(
            titleWrapRef.current,
            { yPercent: -48, opacity: 0, duration: 0.55, ease: 'power2.in' },
            0.05
          )
          .to(
            scrimRef.current,
            { opacity: 0.16, duration: 0.65, ease: 'none' },
            0.1
          )
          .fromTo(
            portalState,
            { y: 10, x: 8, r: 6 },
            {
              y: 4,
              x: 4,
              r: 2,
              duration: 0.88,
              ease: 'power2.inOut',
              onUpdate: applyPortalClip,
            },
            0
          )
          .to(
            photoRef.current,
            { scale: 1.0, duration: 0.92, ease: 'power1.out' },
            0
          )
          .to(
            venueTagRef.current,
            { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out' },
            0.64
          );

        return () => {
          if (portal) portal.style.clipPath = '';
        };
      });

      // Reduced motion clean fallback
      mm.add('(prefers-reduced-motion: reduce)', () => {
        if (portalRef.current) {
          portalRef.current.style.clipPath = 'inset(4% 4% 4% 4% round 2px)';
        }
        gsap.set(photoRef.current, { scale: 1 });
        gsap.set(venueTagRef.current, { opacity: 1, y: 0 });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="scene-0"
      ref={sectionRef}
      aria-label="ประตูทางเข้า Chiang Mai Design Week 2026"
      className="relative h-[100svh] w-full bg-[#FAFBF9] text-[#161817] overflow-hidden"
    >
      {/* Full-stage cinema portal window */}
      <div className="relative h-full w-full pt-12 pb-14">
        <div
          ref={portalRef}
          className="relative h-full w-full overflow-hidden bg-[#141615] will-change-[clip-path]"
        >
          <button
            type="button"
            onClick={onOpenHeroPhoto}
            aria-label="เปิดภาพถ่ายหน้าป้าย POP MARKET หอพื้นถิ่นล้านนา แบบเต็มจอ"
            className="group relative block h-full w-full cursor-zoom-in text-left"
          >
            <img
              ref={photoRef}
              src={heroAsset.src}
              alt={ENTRANCE_DATA.heroPlate.alt}
              width={heroAsset.width}
              height={heroAsset.height}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-top will-change-transform"
            />

            {/* Soft editorial scrim so opening typography is crisp & legible */}
            <div
              ref={scrimRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0F1210]/55 via-[#0F1210]/32 to-[#0F1210]/68"
            />

            {/* Quiet lightbox expand indicator in top-right of portal */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-4 right-4 sm:top-6 sm:right-6 inline-flex items-center gap-1.5 rounded-full bg-[#0D0F0E]/60 backdrop-blur-md border border-white/18 px-3 py-1.5 text-[11px] font-display tracking-[0.06em] text-[#F2F0EC]/90 opacity-80 group-hover:opacity-100 transition-opacity"
            >
              <Maximize2 className="w-3 h-3" />
              <span>ขยายภาพ</span>
            </span>
          </button>

          {/* Venue stamp locking cleanly into bottom-left corner once portal opens */}
          <div
            ref={venueTagRef}
            className="pointer-events-none absolute left-4 right-4 sm:left-8 sm:right-8 bottom-4 sm:bottom-7 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-[#F2F0EC]"
          >
            <div className="inline-flex flex-col gap-0.5 bg-[#0D0F0E]/68 backdrop-blur-md border border-white/15 px-3.5 py-2.5 rounded-sm max-w-md">
              <span className="font-display tabular-nums text-[11px] uppercase tracking-[0.12em] text-[#E5C9A0]">
                SCENE 00 · GATEWAY
              </span>
              <span className="text-[13.5px] sm:text-[14.5px] font-medium">
                หอพื้นถิ่นล้านนา · ย่านกลางเวียง · 15:07 น.
              </span>
              <span className="text-[12px] text-[#F2F0EC]/75">
                {ENTRANCE_DATA.heroPlate.placard}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Centered Editorial Title layered cleanly inside the initial framed portal */}
      <div
        ref={titleWrapRef}
        className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center"
      >
        <div className="max-w-[min(80vw,560px)] lg:max-w-[min(48vw,600px)] space-y-2.5 sm:space-y-3.5">
          <div className="line-mask">
            <span className="entrance-title-line inline-block font-display text-[11px] sm:text-[12.5px] tracking-[0.16em] uppercase text-[#F2F0EC]/95 px-3 py-1 rounded-full bg-[#0D0F0E]/55 backdrop-blur-sm border border-white/20">
              {ENTRANCE_DATA.subtitle}
            </span>
          </div>

          <h1 className="m-0">
            <span className="line-mask">
              <span className="entrance-title-line text-[clamp(2rem,4.6vw,4rem)] font-medium tracking-[-0.03em] leading-[1.08] text-[#FAFBF9] drop-shadow-[0_10px_28px_rgba(0,0,0,0.55)]">
                {ENTRANCE_DATA.title}
              </span>
            </span>
          </h1>

          <div className="line-mask">
            <span className="entrance-title-line text-[13px] sm:text-[15px] font-display tabular-nums text-[#E5C9A0] drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
              เสาร์ที่ 5 ธ.ค. 2569 · 15:07 น.
            </span>
          </div>

          <div className="line-mask pt-0.5">
            <span className="entrance-title-line text-[13px] sm:text-[14.5px] text-[#F2F0EC]/90 max-w-[36ch] mx-auto drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
              {ENTRANCE_DATA.whisper}
            </span>
          </div>
        </div>
      </div>

      {/* Quiet scroll cue at bottom above rail */}
      <div
        ref={scrollCueRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 sm:bottom-20 inset-x-0 z-20 flex justify-center"
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-[#FAFBF9]/90 border border-[#161817]/12 px-3.5 py-1.5 text-[12px] text-[#161817] shadow-sm">
          <span>{ENTRANCE_DATA.scrollCue}</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
