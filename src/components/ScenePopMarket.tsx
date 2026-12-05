import { useLayoutEffect, useRef, useState } from 'react';
import { RotateCw } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { ROOM_1_POP_MARKET } from '../data/museumWalk';
import { CinemaFrame } from './CinemaFrame';

interface ScenePopMarketProps {
  onSelectPlate: (plateId: string) => void;
}

interface GachaponSouvenir {
  id: string;
  code: string;
  label: string;
  stopHint: string;
  capsuleTop: string;
  capsuleBottom: string;
}

const GACHAPON_SOUVENIRS: GachaponSouvenir[] = [
  {
    id: 'haan',
    code: '01/04',
    label: 'ห่านปั้นมือหน้ากวน · HAAN studio',
    stopHint: '15:12 · บูธไม้หน้าหอพื้นถิ่นล้านนา',
    capsuleTop: '#C95B49',
    capsuleBottom: '#EFECE6',
  },
  {
    id: 'reflowers',
    code: '02/04',
    label: 'ดอกไม้ฝาขวด · ARCH CMU',
    stopHint: '15:40 · บุษบกสีชมพูลานสามกษัตริย์',
    capsuleTop: '#C8808A',
    capsuleBottom: '#EFECE6',
  },
  {
    id: 'carpenter',
    code: '03/04',
    label: "กระพรวนซ่อนในไม้ · 'carpenter",
    stopHint: '15:58 · หอศิลปวัฒนธรรมฯ Thunders Showcase',
    capsuleTop: '#9A7B4F',
    capsuleBottom: '#EFECE6',
  },
  {
    id: 'tcdc',
    code: '04/04',
    label: 'กลิ่นหมูกระทะในห้องมืด · TCDC',
    stopHint: '17:32 · Balance Imbalance โซน 3',
    capsuleTop: '#363A37',
    capsuleBottom: '#E5C9A0',
  },
];

function GachaponConsole({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [souvenirIndex, setSouvenirIndex] = useState<number | null>(null);
  const dialIconRef = useRef<HTMLSpanElement>(null);
  const cardSlotRef = useRef<HTMLDivElement>(null);

  const activeSouvenir =
    souvenirIndex !== null ? GACHAPON_SOUVENIRS[souvenirIndex] : null;

  const handleSpin = () => {
    const reduced = prefersReducedMotion();
    setSouvenirIndex((prev) =>
      prev === null ? 0 : (prev + 1) % GACHAPON_SOUVENIRS.length
    );

    if (!reduced && dialIconRef.current) {
      gsap.fromTo(
        dialIconRef.current,
        { rotation: 0 },
        { rotation: 360, duration: 0.72, ease: 'back.out(1.7)' }
      );
    }

    if (!reduced && cardSlotRef.current) {
      gsap.fromTo(
        cardSlotRef.current,
        { y: -16, opacity: 0, scale: 0.94 },
        { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.6)' }
      );
    }
  };

  return (
    <div
      className={`border border-[#161817]/10 bg-white/92 museum-frame ${
        compact ? 'p-4 xl:p-5' : 'p-5 sm:p-6'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <span className="block font-display text-[10.5px] uppercase tracking-[0.14em] text-[#B83B32]">
            Interactive · Maggabird
          </span>
          <h3
            className={`${
              compact ? 'text-[15px] xl:text-[16px]' : 'text-[16px] sm:text-[17px]'
            } font-medium tracking-[-0.015em] text-[#161817]`}
          >
            หมุนกาชาปอง CMDW 2026
          </h3>
          <p className="text-[12.5px] leading-[1.55] text-[#5B615E] max-w-[28ch]">
            สุ่มดู 4 ของที่ระลึกจริงที่กำลังจะได้เจอตลอดเส้นทางบ่ายนี้
          </p>
        </div>

        <button
          type="button"
          onClick={handleSpin}
          aria-label="หมุนกาชาปอง CMDW 2026"
          className="group relative shrink-0 w-13 h-13 rounded-full border border-[#161817]/18 bg-[#FAFBF9] hover:border-[#B83B32]/65 hover:bg-white transition-colors flex items-center justify-center cursor-pointer shadow-[0_8px_20px_-10px_rgba(22,24,23,0.35)] active:scale-95"
        >
          <span
            aria-hidden="true"
            className="absolute inset-1 rounded-full border border-dashed border-[#161817]/16 group-hover:border-[#B83B32]/40 transition-colors"
          />
          <span
            ref={dialIconRef}
            className="relative z-10 inline-flex text-[#161817] group-hover:text-[#B83B32] transition-colors will-change-transform"
          >
            <RotateCw className="w-5 h-5" />
          </span>
        </button>
      </div>

      {/* Souvenir capsule slot */}
      <div className="mt-4 pt-3.5 border-t border-[#161817]/8 min-h-[70px] flex items-center overflow-hidden">
        <div ref={cardSlotRef} className="w-full will-change-transform">
          {activeSouvenir ? (
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="shrink-0 w-9 h-6 rounded-full border border-[#161817]/16 overflow-hidden flex shadow-xs"
              >
                <span
                  className="w-1/2 h-full"
                  style={{ backgroundColor: activeSouvenir.capsuleTop }}
                />
                <span
                  className="w-1/2 h-full"
                  style={{ backgroundColor: activeSouvenir.capsuleBottom }}
                />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[13.5px] font-medium text-[#161817] leading-snug">
                    {activeSouvenir.label}
                  </span>
                  <span className="font-display tabular-nums text-[10.5px] text-[#5B615E]/80 shrink-0">
                    {activeSouvenir.code}
                  </span>
                </div>
                <p className="text-[11.5px] text-[#5B615E] mt-0.5">
                  {activeSouvenir.stopHint}
                </p>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleSpin}
              className="w-full flex items-center justify-between text-left text-[12.5px] text-[#5B615E] hover:text-[#161817] transition-colors cursor-pointer py-1"
            >
              <span>แตะปุ่มหมุนเพื่อเปิดแคปซูลแรก</span>
              <span className="font-display tabular-nums text-[11px] text-[#5B615E]/75">
                0/4
              </span>
            </button>
          )}
        </div>
      </div>

      {/* 4-dot collection tracker */}
      <div className="mt-3 flex items-center justify-between text-[11px] text-[#5B615E]/80">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {GACHAPON_SOUVENIRS.map((item, idx) => (
            <span
              key={item.id}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                souvenirIndex === idx
                  ? 'w-5 bg-[#B83B32]'
                  : 'w-1.5 bg-[#161817]/16'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={handleSpin}
          className="hover:text-[#161817] transition-colors cursor-pointer font-medium"
        >
          {activeSouvenir ? 'หมุนดูชิ้นถัดไป' : 'เริ่มหมุน'}
        </button>
      </div>
    </div>
  );
}

export function ScenePopMarket({ onSelectPlate }: ScenePopMarketProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopStageRef = useRef<HTMLDivElement>(null);

  const [, haanPlate, maggabirdPlate] = ROOM_1_POP_MARKET.plates;

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop pinned multi-beat staging
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const stage = desktopStageRef.current;
        if (!stage) return;

        gsap.set('.pop-mask-line', { yPercent: 110 });
        gsap.set('.pop-lead', { opacity: 0, y: 20 });
        gsap.set('.pop-card-haan', { y: 90, rotate: -3, opacity: 0 });
        gsap.set('.pop-card-magga', { y: 130, rotate: 3, opacity: 0 });
        gsap.set('.pop-gachapon', { y: 65, opacity: 0, scale: 0.96 });
        gsap.set('.pop-card-haan .cinema-parallax-img', { scale: 1.12 });
        gsap.set('.pop-card-magga .cinema-parallax-img', { scale: 1.12 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: '+=160%',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Beat 1: Masked typographic reveal
        tl.to(
          '.pop-mask-line',
          { yPercent: 0, duration: 0.34, stagger: 0.06, ease: 'power3.out' },
          0
        )
          .to('.pop-lead', { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, 0.1)
          // Beat 2: Curated layered gallery sweep
          .to(
            '.pop-card-haan',
            { y: 0, rotate: -1, opacity: 1, duration: 0.45, ease: 'power3.out' },
            0.2
          )
          .to(
            '.pop-card-haan .cinema-parallax-img',
            { scale: 1.0, duration: 0.7, ease: 'none' },
            0.22
          )
          .to(
            '.pop-card-magga',
            { y: 0, rotate: 1, opacity: 1, duration: 0.48, ease: 'power3.out' },
            0.36
          )
          .to(
            '.pop-card-magga .cinema-parallax-img',
            { scale: 1.0, duration: 0.64, ease: 'none' },
            0.38
          )
          // Beat 3: Interactive Maggabird Gachapon settles cleanly beside Maggabird photo
          .to(
            '.pop-gachapon',
            { y: 0, opacity: 1, scale: 1, duration: 0.36, ease: 'power2.out' },
            0.58
          );
      });

      // Mobile / Tablet responsive scrubbed vertical reveals
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.from('.pop-mobile-reveal', {
          y: 36,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.pop-mobile-wrap',
            start: 'top 80%',
            once: true,
          },
        });

        gsap.utils.toArray<HTMLElement>('.pop-mobile-card').forEach((card) => {
          const img = card.querySelector('.cinema-parallax-img');
          gsap.fromTo(
            card,
            { y: 46, opacity: 0.25 },
            {
              y: 0,
              opacity: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top 88%',
                end: 'top 42%',
                scrub: 0.8,
              },
            }
          );
          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.12 },
              {
                scale: 1.0,
                ease: 'none',
                scrollTrigger: {
                  trigger: card,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.8,
                },
              }
            );
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="scene-1"
      ref={sectionRef}
      aria-labelledby="scene-1-heading"
      className="relative bg-[#FAFBF9] text-[#161817]"
    >
      {/* DESKTOP PINNED MULTI-BEAT COURTYARD */}
      <div
        ref={desktopStageRef}
        className="hidden lg:flex h-[100svh] w-full flex-col justify-between pt-14 pb-16 px-12 xl:px-16 overflow-hidden"
      >
        {/* Beat 1 Header */}
        <div className="max-w-7xl w-full mx-auto flex items-end justify-between gap-10 shrink-0 pt-2">
          <div className="space-y-1">
            <div className="line-mask">
              <span className="pop-mask-line font-display tabular-nums text-[12px] tracking-[0.08em] uppercase text-[#5B615E]">
                15:07 · POP MARKET หอพื้นถิ่นล้านนา
              </span>
            </div>
            <h2
              id="scene-1-heading"
              className="m-0 font-display text-[clamp(1.9rem,3vw,2.75rem)] font-medium tracking-[-0.025em] leading-[1.08] text-[#161817]"
            >
              <span className="line-mask">
                <span className="pop-mask-line">POP MARKET</span>
              </span>
            </h2>
          </div>

          <p className="pop-lead text-[14.5px] leading-[1.6] text-[#5B615E] max-w-[44ch] pb-1">
            {ROOM_1_POP_MARKET.lead}
          </p>
        </div>

        {/* Beat 2 & 3 Layered Courtyard Staging — sized via vh so 1280×720 fits effortlessly */}
        <div className="max-w-7xl w-full mx-auto flex-1 flex items-center justify-between gap-8 xl:gap-12 min-h-0">
          {/* Left-center plane: HAAN studio */}
          <div className="pop-card-haan w-[clamp(185px,27vh,290px)] shrink-0 will-change-transform">
            <CinemaFrame
              plate={haanPlate}
              onSelect={onSelectPlate}
              tone="light"
              aspectClass="aspect-[3/4]"
              compact
            />
          </div>

          {/* Right-center plane: Maggabird */}
          <div className="pop-card-magga w-[clamp(185px,27vh,290px)] shrink-0 translate-y-3 will-change-transform">
            <CinemaFrame
              plate={maggabirdPlate}
              onSelect={onSelectPlate}
              tone="light"
              aspectClass="aspect-[3/4]"
              compact
            />
          </div>

          {/* Beat 3: Interactive Maggabird Gachapon */}
          <div className="pop-gachapon flex-1 max-w-[345px] min-w-[260px] will-change-transform">
            <GachaponConsole compact />
          </div>
        </div>

        {/* Quiet courtyard caption bar */}
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between text-[11.5px] text-[#5B615E]/80 shrink-0">
          <span>ลานกลางแจ้งหอพื้นถิ่นล้านนา · 134 บูธคราฟต์และดีไซน์</span>
          <span className="font-display tabular-nums">SCENE 01 / 05</span>
        </div>
      </div>

      {/* MOBILE / TABLET RESPONSIVE VERTICAL STACK */}
      <div className="pop-mobile-wrap lg:hidden py-16 sm:py-22 px-5 sm:px-8 max-w-2xl mx-auto">
        <div className="space-y-2.5 mb-10 pop-mobile-reveal">
          <p className="font-display tabular-nums text-[12px] tracking-[0.06em] uppercase text-[#5B615E]">
            15:07 · POP MARKET หอพื้นถิ่นล้านนา
          </p>
          <h2 className="font-display text-[clamp(1.9rem,6vw,2.6rem)] font-medium tracking-[-0.025em] leading-[1.12] text-[#161817]">
            POP MARKET
          </h2>
          <p className="text-[15px] leading-[1.7] text-[#5B615E]">
            {ROOM_1_POP_MARKET.lead}
          </p>
        </div>

        <div className="space-y-12">
          <div className="pop-mobile-card">
            <CinemaFrame
              plate={haanPlate}
              onSelect={onSelectPlate}
              tone="light"
              aspectClass="aspect-[3/4]"
            />
          </div>

          <div className="pop-mobile-card">
            <CinemaFrame
              plate={maggabirdPlate}
              onSelect={onSelectPlate}
              tone="light"
              aspectClass="aspect-[3/4]"
            />
          </div>

          <div className="pop-mobile-reveal">
            <GachaponConsole />
          </div>
        </div>
      </div>
    </section>
  );
}
