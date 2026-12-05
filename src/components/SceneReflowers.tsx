import { useLayoutEffect, useRef } from 'react';
import { Footprints } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { ROOM_2_REFLOWERS } from '../data/museumWalk';
import { CinemaFrame } from './CinemaFrame';

interface SceneReflowersProps {
  onSelectPlate: (plateId: string) => void;
}

const RECYCLE_STEPS = [
  { num: '01', title: 'พวงมาลัยวัด', sub: 'เก็บขยะพลาสติกจากวัดในเมือง' },
  { num: '02', title: 'หลอมฝาขวด', sub: 'อัดขึ้นรูปเป็นลายหินอ่อน' },
  { num: '03', title: 'ดอกไม้ใหม่ในบุษบก', sub: 'แขวนประดับโครงไม้ไผ่สีชมพู' },
];

export function SceneReflowers({ onSelectPlate }: SceneReflowersProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopStageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop Pinned Split-Screen Choreography
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const stage = desktopStageRef.current;
        if (!stage) return;

        const svgLine = stage.querySelector<SVGPathElement>('.reflowers-svg-path');
        const pathLen = svgLine ? svgLine.getTotalLength() : 320;
        if (svgLine) {
          gsap.set(svgLine, {
            strokeDasharray: pathLen,
            strokeDashoffset: pathLen,
          });
        }

        const pavilionClipEl = stage.querySelector<HTMLElement>('.reflowers-pavilion-clip');
        const pavilionClipState = { top: 100 };
        const applyPavilionClip = () => {
          if (pavilionClipEl) {
            pavilionClipEl.style.clipPath = `inset(${pavilionClipState.top.toFixed(2)}% 0% 0% 0%)`;
          }
        };
        applyPavilionClip();

        gsap.set('.reflowers-pavilion-wrap', { x: 165 });
        gsap.set('.reflowers-pavilion-wrap .cinema-parallax-img', { scale: 1.14 });
        gsap.set('.reflowers-token-wrap', {
          opacity: 0,
          y: 78,
          scale: 0.85,
          rotate: -8,
        });
        gsap.set('.reflowers-step-node', { opacity: 0.25, y: 12 });
        gsap.set('.reflowers-maker-note', { opacity: 0, y: 14 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: '+=180%',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Beat 1: Pink bamboo pavilion wipes dramatically open + slow cinematic zoom
        tl.fromTo(
          pavilionClipState,
          { top: 100 },
          {
            top: 0,
            duration: 0.42,
            ease: 'power2.inOut',
            onUpdate: applyPavilionClip,
          },
          0
        )
          .to(
            '.reflowers-pavilion-wrap .cinema-parallax-img',
            { scale: 1.0, duration: 0.52, ease: 'power1.out' },
            0
          )
          // Beat 2: Pavilion shifts smoothly left while token macro flower rises, zooms & tilts in
          .to(
            '.reflowers-pavilion-wrap',
            { x: 0, duration: 0.42, ease: 'power2.inOut' },
            0.38
          )
          .to(
            '.reflowers-token-wrap',
            {
              opacity: 1,
              y: 0,
              scale: 1,
              rotate: 0,
              duration: 0.44,
              ease: 'power3.out',
            },
            0.44
          )
          .to(
            '.reflowers-maker-note',
            { opacity: 1, y: 0, duration: 0.26, ease: 'power2.out' },
            0.5
          );

        if (svgLine) {
          tl.to(
            svgLine,
            { strokeDashoffset: 0, duration: 0.36, ease: 'none' },
            0.56
          );
        }

        tl.to(
          '.reflowers-step-node',
          {
            opacity: 1,
            y: 0,
            duration: 0.22,
            stagger: 0.1,
            ease: 'power2.out',
          },
          0.56
        );

        return () => {
          if (pavilionClipEl) pavilionClipEl.style.clipPath = '';
        };
      });

      // Mobile / Tablet smooth vertical scrubbed reveal
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        const mobLine = section.querySelector<SVGPathElement>('.reflowers-mob-svg-path');
        if (mobLine) {
          const len = mobLine.getTotalLength();
          gsap.set(mobLine, { strokeDasharray: len, strokeDashoffset: len });
          gsap.to(mobLine, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: '.reflowers-mob-timeline',
              start: 'top 82%',
              end: 'bottom 58%',
              scrub: 0.8,
            },
          });
        }

        const mobPavilionEl = section.querySelector<HTMLElement>('.reflowers-mob-pavilion');
        if (mobPavilionEl) {
          const mobClip = { top: 18 };
          const applyMobClip = () => {
            mobPavilionEl.style.clipPath = `inset(${mobClip.top.toFixed(2)}% 0% 0% 0%)`;
          };
          applyMobClip();
          gsap.fromTo(
            mobClip,
            { top: 18 },
            {
              top: 0,
              ease: 'none',
              onUpdate: applyMobClip,
              scrollTrigger: {
                trigger: mobPavilionEl,
                start: 'top 88%',
                end: 'top 38%',
                scrub: 0.8,
              },
            }
          );
          gsap.fromTo(
            mobPavilionEl,
            { opacity: 0.2 },
            {
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: mobPavilionEl,
                start: 'top 88%',
                end: 'top 38%',
                scrub: 0.8,
              },
            }
          );
        }

        gsap.fromTo(
          '.reflowers-mob-token',
          { y: 54, rotate: -6, scale: 0.9, opacity: 0.15 },
          {
            y: 0,
            rotate: 0,
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.reflowers-mob-token',
              start: 'top 88%',
              end: 'top 42%',
              scrub: 0.8,
            },
          }
        );

        return () => {
          if (mobPavilionEl) mobPavilionEl.style.clipPath = '';
        };
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="scene-2"
      ref={sectionRef}
      aria-labelledby="scene-2-heading"
      className="relative bg-[#FAFBF9] text-[#161817]"
    >
      {/* Street-step micro-header */}
      <div className="border-t border-[#161817]/8 bg-[#FAFBF9] py-6 sm:py-8 px-5 sm:px-8 lg:px-14">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-[12px] sm:text-[13px] text-[#5B615E]">
          <div className="inline-flex items-center gap-2.5">
            <Footprints className="w-3.5 h-3.5 text-[#C06E7B] shrink-0" />
            <span className="font-display tabular-nums font-medium text-[#161817]">
              15:07 → 15:40
            </span>
            <span>· ข้ามถนน 120 ม. สู่ลานสามกษัตริย์</span>
          </div>
          <span className="text-[11.5px] text-[#5B615E]/80">
            หอพื้นถิ่นล้านนา → ลานอนุสาวรีย์สามกษัตริย์
          </span>
        </div>
      </div>

      {/* DESKTOP PINNED SPLIT-STAGE TRANSFORMATION */}
      <div
        ref={desktopStageRef}
        className="hidden lg:flex h-[100svh] w-full flex-col justify-between pt-14 pb-16 px-12 xl:px-16 overflow-hidden bg-gradient-to-b from-[#FAFBF9] via-[#FAF7F6] to-[#F3F2EE]"
      >
        {/* Header */}
        <div className="max-w-7xl w-full mx-auto flex items-end justify-between gap-10 shrink-0 pt-2">
          <div className="space-y-1">
            <span className="block font-display tabular-nums text-[12px] tracking-[0.08em] uppercase text-[#A45C68]">
              15:40 · ลานอนุสาวรีย์สามกษัตริย์ · RE-FLOWERS
            </span>
            <h2
              id="scene-2-heading"
              className="m-0 text-[clamp(1.85rem,2.9vw,2.65rem)] font-medium tracking-[-0.025em] leading-[1.1] text-[#161817]"
            >
              {ROOM_2_REFLOWERS.title}
            </h2>
          </div>
          <p className="text-[14px] leading-[1.6] text-[#5B615E] max-w-[46ch] pb-0.5">
            {ROOM_2_REFLOWERS.lead}
          </p>
        </div>

        {/* Center Split Stage */}
        <div className="max-w-7xl w-full mx-auto flex-1 grid grid-cols-12 gap-8 xl:gap-12 items-center min-h-0">
          {/* Left: Pink bamboo pavilion (starts centered, shifts left) */}
          <div className="reflowers-pavilion-wrap col-span-5 flex justify-center will-change-transform">
            <div className="reflowers-pavilion-clip w-[clamp(205px,31vh,315px)] will-change-[clip-path]">
              <CinemaFrame
                plate={ROOM_2_REFLOWERS.pavilionPlate}
                onSelect={onSelectPlate}
                tone="light"
                aspectClass="aspect-[3/4]"
                compact
              />
            </div>
          </div>

          {/* Right: Macro recycled plastic bottle-cap flower + 3-step SVG timeline */}
          <div className="col-span-7 flex flex-col justify-center gap-5 xl:gap-6">
            <div className="flex items-center gap-7 xl:gap-9">
              <div className="reflowers-token-wrap w-[clamp(178px,24vh,255px)] shrink-0 will-change-transform">
                <CinemaFrame
                  plate={ROOM_2_REFLOWERS.tokenPlate}
                  onSelect={onSelectPlate}
                  tone="light"
                  aspectClass="aspect-[3/4]"
                  compact
                />
              </div>

              <div className="reflowers-maker-note space-y-2.5 max-w-[30ch]">
                <span className="inline-block font-display text-[10.5px] uppercase tracking-[0.14em] text-[#A45C68] px-2.5 py-0.5 rounded-full border border-[#C8808A]/35 bg-[#C8808A]/8">
                  Material Alchemy
                </span>
                <p className="text-[14.5px] font-medium text-[#161817] leading-snug">
                  {ROOM_2_REFLOWERS.maker}
                </p>
                <p className="text-[13px] leading-[1.65] text-[#5B615E]">
                  หยิบเศษพลาสติกและพวงมาลัยเหลือทิ้งจากวัดมาคัดสี หลอมอัดเป็นเฟืองดอกไม้ลายหินอ่อน
                  คืนชีวิตให้โครงบุษบกไม้ไผ่กลางลาน
                </p>
              </div>
            </div>

            {/* Animated 3-Step SVG Timeline */}
            <div className="border-t border-[#161817]/10 pt-4">
              <svg
                viewBox="0 0 600 22"
                className="w-full h-5 overflow-visible mb-2"
                aria-hidden="true"
              >
                <path
                  d="M 16 11 L 584 11"
                  fill="none"
                  stroke="rgba(22,24,23,0.12)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <path
                  className="reflowers-svg-path"
                  d="M 16 11 L 584 11"
                  fill="none"
                  stroke="#B86B77"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="16" cy="11" r="4.5" fill="#B86B77" />
                <circle cx="300" cy="11" r="4.5" fill="#B86B77" />
                <circle cx="584" cy="11" r="4.5" fill="#B86B77" />
              </svg>

              <div className="grid grid-cols-3 gap-4">
                {RECYCLE_STEPS.map((step) => (
                  <div key={step.num} className="reflowers-step-node">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display tabular-nums text-[10.5px] font-medium text-[#A45C68]">
                        {step.num}
                      </span>
                      <span className="text-[13px] font-medium text-[#161817]">
                        {step.title}
                      </span>
                    </div>
                    <p className="text-[11.5px] text-[#5B615E] mt-0.5 leading-snug">
                      {step.sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom quiet marker */}
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between text-[11.5px] text-[#5B615E]/80 shrink-0">
          <span>Thunders Showcase · ลานอนุสาวรีย์สามกษัตริย์</span>
          <span className="font-display tabular-nums">SCENE 02 / 05</span>
        </div>
      </div>

      {/* MOBILE / TABLET VERTICAL SCRUBBED TRANSFORMATION */}
      <div className="lg:hidden py-14 sm:py-20 px-5 sm:px-8 max-w-2xl mx-auto bg-gradient-to-b from-[#FAFBF9] to-[#F3F2EE]">
        <div className="space-y-2.5 mb-10">
          <p className="font-display tabular-nums text-[12px] tracking-[0.06em] uppercase text-[#A45C68]">
            15:40 · ลานอนุสาวรีย์สามกษัตริย์
          </p>
          <h2 className="text-[clamp(1.85rem,6vw,2.5rem)] font-medium tracking-[-0.025em] leading-[1.15] text-[#161817]">
            {ROOM_2_REFLOWERS.title}
          </h2>
          <p className="text-[15px] leading-[1.7] text-[#5B615E]">
            {ROOM_2_REFLOWERS.lead}
          </p>
          <p className="text-[12.5px] font-medium text-[#A45C68]">
            {ROOM_2_REFLOWERS.maker}
          </p>
        </div>

        <div className="space-y-12">
          <div className="reflowers-mob-pavilion will-change-[clip-path,opacity]">
            <CinemaFrame
              plate={ROOM_2_REFLOWERS.pavilionPlate}
              onSelect={onSelectPlate}
              tone="light"
              aspectClass="aspect-[3/4]"
            />
          </div>

          {/* Mobile 3-step SVG process timeline */}
          <div className="reflowers-mob-timeline relative pl-7 py-2 space-y-5">
            <svg
              viewBox="0 0 12 180"
              preserveAspectRatio="none"
              className="absolute left-1 top-2 bottom-2 w-3 h-[calc(100%-16px)] overflow-visible"
              aria-hidden="true"
            >
              <path
                d="M 6 0 L 6 180"
                fill="none"
                stroke="rgba(22,24,23,0.12)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <path
                className="reflowers-mob-svg-path"
                d="M 6 0 L 6 180"
                fill="none"
                stroke="#B86B77"
                strokeWidth="2"
              />
            </svg>
            {RECYCLE_STEPS.map((step) => (
              <div key={step.num} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full bg-[#B86B77] ring-4 ring-[#F7F5F2]"
                />
                <div className="flex items-baseline gap-2">
                  <span className="font-display tabular-nums text-[11px] font-medium text-[#A45C68]">
                    {step.num}
                  </span>
                  <span className="text-[14.5px] font-medium text-[#161817]">
                    {step.title}
                  </span>
                </div>
                <p className="text-[13px] text-[#5B615E] mt-0.5">{step.sub}</p>
              </div>
            ))}
          </div>

          <div className="reflowers-mob-token will-change-transform">
            <CinemaFrame
              plate={ROOM_2_REFLOWERS.tokenPlate}
              onSelect={onSelectPlate}
              tone="light"
              aspectClass="aspect-[3/4]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
