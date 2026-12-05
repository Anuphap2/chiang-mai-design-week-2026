import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Footprints } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { ROOM_5_DARK_SCENT } from '../data/museumWalk';
import { CinemaFrame } from './CinemaFrame';

interface SceneDarkScentProps {
  onSelectPlate: (plateId: string) => void;
}

interface ScentNote {
  id: 'kaffir' | 'rain' | 'market' | 'mookratha';
  label: string;
  curatorTag: string;
  contrastPair: string;
  poeticNote: string;
  accentHex: string;
  glowRgb: string;
  pulseDuration: number;
  ringRadii: [number, number, number];
}

const SCENT_NOTES: ScentNote[] = [
  {
    id: 'kaffir',
    label: 'มะกรูด · โซน 1',
    curatorTag: 'CHAL · โต๊ะไฟและลูกบอลกลิ่นสมุนไพร',
    contrastPair: 'เปรี้ยวซ่าสดชื่น × ความสงบของห้องมืด',
    poeticNote:
      'ผิวมะกรูดสดเปิดจมูกทันทีที่ก้าวเข้าห้องมืด ก่อนความเย็นและแสงนุ่มจะค่อยๆ ถ่วงสมดุลให้หายใจช้าลง',
    accentHex: '#C9D68A',
    glowRgb: '201, 214, 138',
    pulseDuration: 4.8,
    ringRadii: [26, 48, 70],
  },
  {
    id: 'rain',
    label: 'ลมหลังฝน',
    curatorTag: 'Rémi Lantieri-Jullien · 8 กลิ่นคู่ตรงข้ามเชียงใหม่',
    contrastPair: 'ไอดินเย็นชื้น × เปลือกไม้แห้งอุ่น',
    poeticNote:
      'ความชื้นใสหลังฝนตกถูกปรุงคู่กับเปลือกไม้แห้งบนดอย เล่าบรรยากาศเชียงใหม่ช่วงฟ้าเปิดได้พอดี',
    accentHex: '#9AB6DC',
    glowRgb: '154, 182, 220',
    pulseDuration: 4.2,
    ringRadii: [24, 45, 68],
  },
  {
    id: 'market',
    label: 'ตลาดเช้า',
    curatorTag: 'Rémi Lantieri-Jullien · วัตถุดิบพื้นถิ่นภาคเหนือ',
    contrastPair: 'ขมิ้นและดอกไม้สด × อากาศโปร่งยามเช้า',
    poeticNote:
      'กลิ่นเครื่องเทศ ขมิ้น และพวงดอกไม้ยามเช้าย่านกลางเวียง ถูกจัดสัดส่วนใหม่ให้โปร่งและร่วมสมัย',
    accentHex: '#E5C9A0',
    glowRgb: '229, 201, 160',
    pulseDuration: 4.5,
    ringRadii: [28, 50, 72],
  },
  {
    id: 'mookratha',
    label: 'ควันหมูกระทะ · โซน 3',
    curatorTag: 'ฉัตรนิธิศ จันทพูน (Kenji) · สมดุลระดับโมเลกุล',
    contrastPair: 'ควันถ่านยามค่ำ × โมเลกุลหอมละมุน',
    poeticNote:
      'กลิ่นหมูกระทะคุ้นเคยข้างถนนเชียงใหม่ถูกแยกโครงสร้างโมเลกุล จนความดิบของควันไฟกลายเป็นงานออกแบบกลิ่นที่น่าทึ่ง',
    accentHex: '#DF9476',
    glowRgb: '223, 148, 118',
    pulseDuration: 3.6,
    ringRadii: [22, 44, 66],
  },
];

const SCENT_MOTES = [
  { id: 'mote-1', left: '14%', top: '16%', size: 220, blur: 78 },
  { id: 'mote-2', left: '82%', top: '26%', size: 260, blur: 90 },
  { id: 'mote-3', left: '22%', top: '54%', size: 240, blur: 84 },
  { id: 'mote-4', left: '76%', top: '72%', size: 280, blur: 96 },
];

export function SceneDarkScent({ onSelectPlate }: SceneDarkScentProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const transitionRef = useRef<HTMLDivElement>(null);
  const chamberRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const consoleGlowRef = useRef<HTMLDivElement>(null);
  const ringsGroupRef = useRef<SVGGElement>(null);
  const orbitRef = useRef<SVGGElement>(null);
  const readoutRef = useRef<HTMLDivElement>(null);
  const verseRef = useRef<HTMLDivElement>(null);

  const [activeScentId, setActiveScentId] = useState<ScentNote['id']>('kaffir');
  const activeScent =
    SCENT_NOTES.find((note) => note.id === activeScentId) ?? SCENT_NOTES[0];

  // Scroll-driven dimming, dark chamber reveals, drifting scent motes & grand poetic finale
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const reduced = prefersReducedMotion();
      if (reduced) return;

      // 1. Seamless GSAP Background Dimming (#F3F2EE -> #0D0F0E) while crossing the moat
      if (transitionRef.current) {
        gsap.fromTo(
          transitionRef.current,
          { backgroundColor: '#F3F2EE', color: '#161817' },
          {
            backgroundColor: '#0D0F0E',
            color: '#F2F0EC',
            ease: 'none',
            scrollTrigger: {
              trigger: transitionRef.current,
              start: 'top 78%',
              end: 'bottom 35%',
              scrub: 0.9,
            },
          }
        );
      }

      // 2. Ambient spotlight & drifting scent motes inside dark chamber
      if (chamberRef.current && spotlightRef.current) {
        gsap.fromTo(
          spotlightRef.current,
          { yPercent: -12, opacity: 0.1 },
          {
            yPercent: 26,
            opacity: 0.24,
            ease: 'none',
            scrollTrigger: {
              trigger: chamberRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>('.scent-mote', section).forEach((mote, i) => {
        gsap.to(mote, {
          x: i % 2 === 0 ? 28 : -28,
          y: i % 2 === 0 ? -24 : 24,
          scale: 1.12,
          opacity: 0.34,
          duration: 5.5 + i * 1.1,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      // 3. Dark chamber gallery plates emerge softly from darkness (opacity 0.2, y 60 -> 1, 0)
      gsap.utils.toArray<HTMLElement>('.dark-chamber-plate', section).forEach((el) => {
        const img = el.querySelector<HTMLElement>('.cinema-parallax-img');
        gsap.fromTo(
          el,
          { opacity: 0.2, y: 60 },
          {
            opacity: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              end: 'top 44%',
              scrub: 0.85,
            },
          }
        );
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.1, filter: 'brightness(0.75)' },
            {
              scale: 1.0,
              filter: 'brightness(1)',
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top 92%',
                end: 'top 42%',
                scrub: 0.85,
              },
            }
          );
        }
      });

      // 4. Grand Poetic Finale: GSAP scrubbed line-by-line mask reveal
      if (verseRef.current) {
        const verseLines = verseRef.current.querySelectorAll('.verse-mask-line');
        const verseAttr = verseRef.current.querySelector('.verse-attribution');

        gsap.set(verseLines, { yPercent: 112, opacity: 0.08 });
        if (verseAttr) gsap.set(verseAttr, { opacity: 0, y: 14 });

        const vtl = gsap.timeline({
          scrollTrigger: {
            trigger: verseRef.current,
            start: 'top 84%',
            end: 'center 52%',
            scrub: 0.9,
          },
        });

        vtl.to(verseLines, {
          yPercent: 0,
          opacity: 1,
          stagger: 0.28,
          duration: 0.65,
          ease: 'power2.out',
        });

        if (verseAttr) {
          vtl.to(
            verseAttr,
            { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
            0.55
          );
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // GSAP reactive animation when switching scent notes in Olfactory Contrast Console
  useEffect(() => {
    const reduced = prefersReducedMotion();

    if (spotlightRef.current) {
      gsap.to(spotlightRef.current, {
        color: activeScent.accentHex,
        duration: reduced ? 0.05 : 0.75,
        ease: 'power2.out',
      });
    }

    if (consoleGlowRef.current) {
      gsap.to(consoleGlowRef.current, {
        backgroundColor: activeScent.accentHex,
        duration: reduced ? 0.05 : 0.65,
        ease: 'power2.out',
      });
    }

    if (!reduced && readoutRef.current) {
      gsap.fromTo(
        readoutRef.current,
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.42, ease: 'power2.out' }
      );
    }

    if (reduced) return;

    const ringTweens: gsap.core.Tween[] = [];
    if (ringsGroupRef.current) {
      const circles = ringsGroupRef.current.querySelectorAll('circle');
      gsap.killTweensOf(circles);
      circles.forEach((circle, idx) => {
        const tween = gsap.fromTo(
          circle,
          { scale: 0.94, opacity: 0.28 + (2 - idx) * 0.1 },
          {
            scale: 1.07,
            opacity: 0.74 - idx * 0.14,
            duration: activeScent.pulseDuration / 2,
            delay: idx * 0.35,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            svgOrigin: '90 90',
          }
        );
        ringTweens.push(tween);
      });
    }

    let orbitTween: gsap.core.Tween | null = null;
    if (orbitRef.current) {
      gsap.killTweensOf(orbitRef.current);
      orbitTween = gsap.to(orbitRef.current, {
        rotation: 360,
        duration: activeScent.pulseDuration * 4.2,
        repeat: -1,
        ease: 'none',
        svgOrigin: '90 90',
      });
    }

    return () => {
      ringTweens.forEach((t) => t.kill());
      orbitTween?.kill();
    };
  }, [activeScent]);

  return (
    <section
      id="scene-5"
      ref={sectionRef}
      aria-labelledby="scene-5-heading"
      className="relative text-[#F2F0EC]"
    >
      {/* Seamless GSAP Dimming Moat-Crossing Threshold (#F3F2EE -> #0D0F0E) */}
      <div
        ref={transitionRef}
        className="relative py-20 sm:py-28 px-5 sm:px-8 lg:px-14 bg-[#0D0F0E]"
      >
        <div className="max-w-4xl mx-auto text-center space-y-3">
          <div className="inline-flex items-center justify-center gap-2 text-[12px] sm:text-[13px] opacity-80">
            <Footprints className="w-3.5 h-3.5 shrink-0" />
            <span className="font-display tabular-nums font-medium">
              16:17 → 17:21
            </span>
            <span>· ข้ามคูเมือง 1.2 กม. สู่ย่านช้างม่อย</span>
          </div>
          <p className="text-[clamp(1.15rem,2.6vw,1.65rem)] font-light tracking-[-0.015em] opacity-90 max-w-[34ch] mx-auto leading-relaxed">
            แดดบ่ายค่อยๆ ลดแสงลง ก่อนก้าวเข้าสู่ห้องมืดเย็นๆ ที่เล่าเรื่องเชียงใหม่ผ่านกลิ่น
          </p>
        </div>
      </div>

      {/* DARK OLFACTORY CHAMBER (#0D0F0E) */}
      <div
        ref={chamberRef}
        className="relative bg-[#0D0F0E] text-[#F2F0EC] overflow-hidden"
      >
        {/* Ambient spotlight & drifting scent motes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden cinema-grain"
        >
          <div
            ref={spotlightRef}
            style={{
              color: activeScent.accentHex,
              background:
                'radial-gradient(circle, currentColor 0%, transparent 68%)',
              opacity: 0.2,
            }}
            className="absolute left-1/2 top-[14%] -translate-x-1/2 w-[min(96vw,860px)] h-[min(96vw,860px)] rounded-full blur-3xl will-change-transform"
          />

          {SCENT_MOTES.map((mote) => (
            <div
              key={mote.id}
              style={{
                left: mote.left,
                top: mote.top,
                width: mote.size,
                height: mote.size,
                filter: `blur(${mote.blur}px)`,
                background: `radial-gradient(circle, rgba(${activeScent.glowRgb}, 0.24) 0%, rgba(${activeScent.glowRgb}, 0) 70%)`,
                opacity: 0.18,
              }}
              className="scent-mote absolute -translate-x-1/2 -translate-y-1/2 rounded-full will-change-transform transition-[background] duration-700"
            />
          ))}
        </div>

        {/* Main Chamber Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 lg:px-14 pt-10 sm:pt-14 pb-20 sm:pb-28">
          {/* Header */}
          <div className="max-w-2xl mb-16 sm:mb-22 space-y-3">
            <div className="flex items-baseline gap-3 text-[13px] text-[#A3A09A]">
              <span className="font-display tabular-nums text-[#E5C9A0] font-medium">
                {ROOM_5_DARK_SCENT.time}
              </span>
              <span>· {ROOM_5_DARK_SCENT.venue}</span>
            </div>
            <h2
              id="scene-5-heading"
              className="m-0 font-display text-[clamp(1.9rem,4.5vw,3.2rem)] font-medium tracking-[-0.025em] leading-[1.12] text-[#F2F0EC]"
            >
              {ROOM_5_DARK_SCENT.title}
            </h2>
            <p className="text-[15.5px] sm:text-[17px] leading-[1.75] text-[#B7B4AE] max-w-[48ch]">
              {ROOM_5_DARK_SCENT.lead}
            </p>
          </div>

          {/* Part 1: TCDC Lobby — Scents Asia 2026 & NAJAI STUDIO */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-10 items-start mb-20 sm:mb-28">
            <div className="dark-chamber-plate md:col-span-5 will-change-transform">
              <CinemaFrame
                plate={ROOM_5_DARK_SCENT.lobbyPlates[0]}
                onSelect={onSelectPlate}
                tone="dark"
                aspectClass="aspect-[3/4]"
              />
            </div>
            <div className="dark-chamber-plate md:col-span-5 md:col-start-8 md:mt-20 will-change-transform">
              <CinemaFrame
                plate={ROOM_5_DARK_SCENT.lobbyPlates[1]}
                onSelect={onSelectPlate}
                tone="dark"
                aspectClass="aspect-[3/4]"
              />
            </div>
          </div>

          {/* Dark Chamber Divider */}
          <div className="flex items-center gap-4 mb-16 sm:mb-22">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-[12.5px] sm:text-[13px] text-[#E5C9A0]/90 shrink-0 tracking-[0.02em]">
              เข้าสู่ห้องมืด · Balance Imbalance (กลิ่น / สมดุล / โมเลกุล)
            </span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          {/* Part 2: Backlit Dark Chamber Plates — Zone 1 & Zone 2/3 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-12 items-start">
            <div className="dark-chamber-plate md:col-span-6 will-change-transform">
              <CinemaFrame
                plate={ROOM_5_DARK_SCENT.chamberPlates[0]}
                onSelect={onSelectPlate}
                tone="dark"
                aspectClass="aspect-[3/4]"
              />
            </div>
            <div className="dark-chamber-plate md:col-span-5 md:col-start-8 md:mt-24 will-change-transform">
              <CinemaFrame
                plate={ROOM_5_DARK_SCENT.chamberPlates[1]}
                onSelect={onSelectPlate}
                tone="dark"
                aspectClass="aspect-[3/4]"
              />
            </div>
          </div>

          {/* Part 3: Interactive Olfactory Contrast Console */}
          <div className="mt-24 sm:mt-32 max-w-4xl mx-auto">
            <div className="rounded-2xl border border-white/12 bg-[#141715]/84 backdrop-blur-md p-6 sm:p-8 lg:p-10 shadow-[0_28px_70px_-26px_rgba(0,0,0,0.85)]">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                {/* Left controls & poetic balance readout */}
                <div className="md:col-span-7 space-y-5">
                  <div className="space-y-1.5">
                    <span
                      className="block font-display text-[11px] uppercase tracking-[0.14em] transition-colors duration-500"
                      style={{ color: activeScent.accentHex }}
                    >
                      Olfactory Contrast Console · TCDC
                    </span>
                    <h3 className="m-0 text-[20px] sm:text-[24px] font-medium tracking-[-0.02em] text-[#F2F0EC]">
                      ผสมโมเลกุลกลิ่นเชียงใหม่
                    </h3>
                    <p className="text-[13.5px] leading-[1.65] text-[#A3A09A]">
                      เลือกโน้ตกลิ่นจากห้องมืด เพื่อเปลี่ยนบรรยากาศแสงและคลื่นโมเลกุล
                    </p>
                  </div>

                  {/* 4 scent buttons */}
                  <div
                    role="radiogroup"
                    aria-label="เลือกโมเลกุลกลิ่นเชียงใหม่"
                    className="flex flex-wrap gap-2"
                  >
                    {SCENT_NOTES.map((note) => {
                      const selected = note.id === activeScent.id;
                      return (
                        <button
                          key={note.id}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => setActiveScentId(note.id)}
                          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[13px] transition-all duration-300 cursor-pointer ${
                            selected
                              ? 'bg-white/12 text-[#F2F0EC] border-white/35'
                              : 'bg-transparent text-[#B7B4AE] border-white/12 hover:border-white/26 hover:text-[#F2F0EC]'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="w-2 h-2 rounded-full transition-transform duration-300"
                            style={{
                              backgroundColor: note.accentHex,
                              opacity: selected ? 1 : 0.45,
                              transform: selected ? 'scale(1.2)' : 'scale(0.9)',
                            }}
                          />
                          <span>{note.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Poetic balance note */}
                  <div className="pt-3.5 border-t border-white/10 min-h-[92px]">
                    <div ref={readoutRef} className="space-y-1.5 will-change-transform">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 text-[12px]">
                        <span
                          className="font-medium"
                          style={{ color: activeScent.accentHex }}
                        >
                          {activeScent.contrastPair}
                        </span>
                        <span className="text-[#A3A09A]">{activeScent.curatorTag}</span>
                      </div>
                      <p className="text-[14px] sm:text-[14.5px] leading-[1.7] text-[#F2F0EC]/92 m-0">
                        {activeScent.poeticNote}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right: Concentric GSAP Molecular Rings */}
                <div className="md:col-span-5 flex flex-col items-center justify-center">
                  <div className="relative w-full max-w-[230px] aspect-square flex items-center justify-center">
                    <div
                      ref={consoleGlowRef}
                      aria-hidden="true"
                      style={{ backgroundColor: activeScent.accentHex }}
                      className="absolute inset-5 rounded-full blur-2xl opacity-25"
                    />

                    <svg
                      viewBox="0 0 180 180"
                      className="relative z-10 w-full h-full overflow-visible"
                      role="img"
                      aria-label={`คลื่นโมเลกุลกลิ่น ${activeScent.label}`}
                    >
                      <line
                        x1="90"
                        y1="14"
                        x2="90"
                        y2="166"
                        stroke="rgba(242, 240, 236, 0.08)"
                        strokeWidth="0.75"
                      />
                      <line
                        x1="14"
                        y1="90"
                        x2="166"
                        y2="90"
                        stroke="rgba(242, 240, 236, 0.08)"
                        strokeWidth="0.75"
                      />

                      {/* Concentric pulsing rings animated via GSAP */}
                      <g ref={ringsGroupRef}>
                        {activeScent.ringRadii.map((radius, idx) => (
                          <circle
                            key={`${activeScent.id}-ring-${idx}`}
                            cx="90"
                            cy="90"
                            r={radius}
                            fill="none"
                            stroke={activeScent.accentHex}
                            strokeWidth={idx === 0 ? 1.5 : 1}
                            strokeDasharray={idx === 1 ? '3 4' : undefined}
                            opacity={0.5 - idx * 0.1}
                          />
                        ))}
                      </g>

                      {/* Orbital molecular nodes */}
                      <g ref={orbitRef}>
                        <circle
                          cx={90 + activeScent.ringRadii[1]}
                          cy="90"
                          r="3.2"
                          fill={activeScent.accentHex}
                        />
                        <circle
                          cx="90"
                          cy={90 - activeScent.ringRadii[2]}
                          r="2.4"
                          fill="#F2F0EC"
                          opacity="0.8"
                        />
                      </g>

                      <circle
                        cx="90"
                        cy="90"
                        r="5.2"
                        fill={activeScent.accentHex}
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Part 4: Grand Poetic Finale — Scrubbed Line-by-Line Mask Reveal */}
          <div
            ref={verseRef}
            className="mt-28 sm:mt-36 mb-8 max-w-3xl mx-auto text-center px-2"
          >
            <blockquote className="m-0 space-y-3 sm:space-y-4">
              <p className="m-0 line-mask">
                <span className="verse-mask-line text-[clamp(1.25rem,3.4vw,2.05rem)] font-light leading-[1.65] tracking-[-0.01em] text-[#F2F0EC]">
                  {ROOM_5_DARK_SCENT.closingVerse.line1}
                </span>
              </p>
              <p className="m-0 line-mask">
                <span className="verse-mask-line text-[clamp(1.25rem,3.4vw,2.05rem)] font-normal leading-[1.65] tracking-[-0.01em] text-[#E5C9A0]">
                  {ROOM_5_DARK_SCENT.closingVerse.line2}
                </span>
              </p>
            </blockquote>
            <p className="verse-attribution mt-7 text-[13px] text-[#A3A09A]">
              {ROOM_5_DARK_SCENT.closingVerse.attribution}
            </p>
          </div>
        </div>

        {/* Calm return to gallery daylight (#0D0F0E -> #FAFBF9) */}
        <div
          aria-hidden="true"
          className="h-28 sm:h-40 w-full bg-gradient-to-b from-[#0D0F0E] via-[#4D504E] to-[#FAFBF9]"
        />
      </div>
    </section>
  );
}
