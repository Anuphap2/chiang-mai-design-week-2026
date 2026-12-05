import { useLayoutEffect, useRef } from 'react';
import { Footprints } from 'lucide-react';
import { gsap } from '../lib/gsap';
import { ROOM_4_LAMLONG } from '../data/museumWalk';
import { CinemaFrame } from './CinemaFrame';

interface SceneLamlongProps {
  onSelectPlate: (plateId: string) => void;
}

export function SceneLamlong({ onSelectPlate }: SceneLamlongProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopBoardRef = useRef<HTMLDivElement>(null);
  const mobileBoardRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop & Tablet (md+): Scrubbed crimson detective thread connecting all 3 plates -> dramatic stamp card
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const board = desktopBoardRef.current;
        if (!board) return;

        const path = board.querySelector<SVGPathElement>('.detective-thread-path');
        if (path) {
          const len = path.getTotalLength();
          gsap.set(path, {
            strokeDasharray: len,
            strokeDashoffset: len,
          });
          gsap.to(path, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: board,
              start: 'top 68%',
              end: 'bottom 68%',
              scrub: 0.9,
              invalidateOnRefresh: true,
            },
          });
        }

        // Pin dots pop in as thread passes each stop
        gsap.utils.toArray<HTMLElement>('.lamlong-node', board).forEach((node, idx) => {
          const img = node.querySelector<HTMLElement>('.cinema-parallax-img');
          gsap.fromTo(
            node,
            { opacity: 0.22, y: 48, rotate: idx % 2 === 0 ? -1.4 : 1.4 },
            {
              opacity: 1,
              y: 0,
              rotate: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: node,
                start: 'top 88%',
                end: 'top 48%',
                scrub: 0.75,
              },
            }
          );

          if (img) {
            gsap.fromTo(
              img,
              { scale: 1.1 },
              {
                scale: 1.0,
                ease: 'none',
                scrollTrigger: {
                  trigger: node,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.8,
                },
              }
            );
          }
        });

        // Dramatic final pinned evidence stamp: "ใครเป็นคนทำ?"
        const stamp = board.querySelector<HTMLElement>('.lamlong-question-stamp');
        if (stamp) {
          gsap.fromTo(
            stamp,
            { scale: 0.72, opacity: 0, rotate: -6, y: 36 },
            {
              scale: 1,
              opacity: 1,
              rotate: -1.5,
              y: 0,
              duration: 0.78,
              ease: 'back.out(1.6)',
              scrollTrigger: {
                trigger: stamp,
                start: 'top 82%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });

      // Mobile (< md): Vertical crimson investigation rail + stamp reveal
      mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
        const board = mobileBoardRef.current;
        if (!board) return;

        const mobPath = board.querySelector<SVGPathElement>('.detective-mob-path');
        if (mobPath) {
          const len = mobPath.getTotalLength();
          gsap.set(mobPath, {
            strokeDasharray: len,
            strokeDashoffset: len,
          });
          gsap.to(mobPath, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: board,
              start: 'top 74%',
              end: 'bottom 70%',
              scrub: 0.8,
            },
          });
        }

        gsap.utils.toArray<HTMLElement>('.lamlong-mob-node', board).forEach((node) => {
          gsap.fromTo(
            node,
            { opacity: 0.25, y: 34 },
            {
              opacity: 1,
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: node,
                start: 'top 90%',
                end: 'top 52%',
                scrub: 0.7,
              },
            }
          );
        });

        const mobStamp = board.querySelector<HTMLElement>('.lamlong-mob-stamp');
        if (mobStamp) {
          gsap.fromTo(
            mobStamp,
            { scale: 0.78, opacity: 0, rotate: -5, y: 24 },
            {
              scale: 1,
              opacity: 1,
              rotate: -1.2,
              y: 0,
              duration: 0.72,
              ease: 'back.out(1.6)',
              scrollTrigger: {
                trigger: mobStamp,
                start: 'top 84%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="scene-4"
      ref={sectionRef}
      aria-labelledby="scene-4-heading"
      className="relative bg-[#F3F2EE] text-[#161817] pb-20 sm:pb-28"
    >
      {/* Street-step micro-header */}
      <div className="border-t border-[#161817]/8 bg-[#F3F2EE] py-6 sm:py-8 px-5 sm:px-8 lg:px-14">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-[12px] sm:text-[13px] text-[#5B615E]">
          <div className="inline-flex items-center gap-2.5">
            <Footprints className="w-3.5 h-3.5 text-[#B83B32] shrink-0" />
            <span className="font-display tabular-nums font-medium text-[#161817]">
              15:58 → 16:04
            </span>
            <span>· เดินต่อ 150 ม. · หอประวัติศาสตร์ฯ โซน 9</span>
          </div>
          <span className="text-[11.5px] text-[#5B615E]/80">
            Thunders Showcase → หอประวัติศาสตร์เมืองเชียงใหม่
          </span>
        </div>
      </div>

      {/* Section Header */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-14 pt-8 sm:pt-12 mb-14 sm:mb-20">
        <div className="max-w-2xl space-y-2.5">
          <div className="flex items-center gap-2.5 text-[12.5px] text-[#B83B32]">
            <span className="w-2 h-2 rounded-full bg-[#B83B32]" />
            <span className="font-display tabular-nums font-medium uppercase tracking-[0.08em]">
              16:04 · EVIDENCE BOARD · โซน 9
            </span>
          </div>
          <h2
            id="scene-4-heading"
            className="m-0 text-[clamp(1.85rem,4.2vw,3rem)] font-medium tracking-[-0.025em] leading-[1.12] text-[#161817]"
          >
            {ROOM_4_LAMLONG.title}
          </h2>
          <p className="text-[15.5px] sm:text-[16.5px] leading-[1.72] text-[#5B615E] max-w-[48ch]">
            {ROOM_4_LAMLONG.lead}
          </p>
        </div>
      </div>

      {/* DESKTOP & TABLET (md+): RED-THREAD DETECTIVE BOARD */}
      <div
        ref={desktopBoardRef}
        className="hidden md:block relative max-w-6xl mx-auto px-8 lg:px-14"
      >
        {/* Architectural SVG Red Investigation Thread spanning all 4 evidence stops */}
        <svg
          viewBox="0 0 1000 1320"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full z-10 overflow-visible"
        >
          {/* Faint chalk reference trace */}
          <path
            d="M 275 82 C 470 110, 610 215, 725 365 C 800 480, 480 640, 290 790 C 175 885, 520 1060, 715 1135"
            fill="none"
            stroke="rgba(184, 59, 50, 0.14)"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          {/* Vivid GSAP scrubbed crimson investigation thread */}
          <path
            className="detective-thread-path"
            d="M 275 82 C 470 110, 610 215, 725 365 C 800 480, 480 640, 290 790 C 175 885, 520 1060, 715 1135"
            fill="none"
            stroke="#B83B32"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Evidence pin nodes */}
          <circle cx="275" cy="82" r="7" fill="#B83B32" stroke="#FAFBF9" strokeWidth="2.5" />
          <circle cx="725" cy="365" r="7" fill="#B83B32" stroke="#FAFBF9" strokeWidth="2.5" />
          <circle cx="290" cy="790" r="7" fill="#B83B32" stroke="#FAFBF9" strokeWidth="2.5" />
          <circle cx="715" cy="1135" r="8" fill="#B83B32" stroke="#FAFBF9" strokeWidth="2.5" />
        </svg>

        <div className="relative z-20 space-y-20 lg:space-y-24">
          {/* Stop 1: Left — fieldLamlongSign */}
          <div className="grid grid-cols-12 items-start">
            <div className="lamlong-node col-span-5 lg:col-span-5 relative will-change-transform">
              <span
                aria-hidden="true"
                className="inline-flex items-center gap-1.5 mb-2.5 px-2.5 py-0.5 rounded-xs bg-[#B83B32] text-[#FAFBF9] font-display text-[10.5px] tracking-[0.1em] uppercase"
              >
                01 · หลักฐานเริ่มต้น
              </span>
              <CinemaFrame
                plate={ROOM_4_LAMLONG.signPlate}
                onSelect={onSelectPlate}
                tone="limestone"
                aspectClass="aspect-[3/4]"
              />
            </div>
            <div className="col-span-6 col-start-7 self-center pl-4 space-y-2">
              <p className="font-display text-[11px] uppercase tracking-[0.12em] text-[#B83B32]">
                Case File · แม่น้ำวัง จ.ลำปาง
              </p>
              <p className="text-[15.5px] leading-[1.75] text-[#2B2F2D] max-w-[34ch]">
                เยาวชนลำปาง 13 คน แบ่งเป็น 8 กลุ่ม ลงพื้นที่เก็บตัวอย่างน้ำและตะกอนจริง
                ก่อนนำหลักฐานทั้งหมดมาจัดแสดงในหอประวัติศาสตร์เมืองเชียงใหม่
              </p>
            </div>
          </div>

          {/* Stop 2: Right — fieldLamlongWang */}
          <div className="grid grid-cols-12 items-start">
            <div className="col-span-5 self-center pr-4 space-y-2 text-right">
              <p className="font-display text-[11px] uppercase tracking-[0.12em] text-[#B83B32]">
                Specimen · ตะกอนในแผงยาเปล่า
              </p>
              <p className="text-[15px] leading-[1.75] text-[#2B2F2D] ml-auto max-w-[32ch]">
                กิ่งไม้ เศษพลาสติก และดินตะกอนจากแม่น้ำวังถูกผนึกลงช่องแผงยาเปล่า
                เหมือนบันทึกอาการป่วยของสายน้ำทีละเม็ด
              </p>
            </div>
            <div className="lamlong-node col-span-5 col-start-7 relative will-change-transform">
              <span
                aria-hidden="true"
                className="inline-flex items-center gap-1.5 mb-2.5 px-2.5 py-0.5 rounded-xs bg-[#B83B32] text-[#FAFBF9] font-display text-[10.5px] tracking-[0.1em] uppercase"
              >
                02 · หลักฐานจากลำน้ำ
              </span>
              <CinemaFrame
                plate={ROOM_4_LAMLONG.wangPlate}
                onSelect={onSelectPlate}
                tone="limestone"
                aspectClass="aspect-[3/4]"
              />
            </div>
          </div>

          {/* Stop 3: Left — fieldLamlongStory & Stop 4: Right — Dramatic Question Stamp */}
          <div className="grid grid-cols-12 items-end gap-8">
            <div className="lamlong-node col-span-5 relative will-change-transform">
              <span
                aria-hidden="true"
                className="inline-flex items-center gap-1.5 mb-2.5 px-2.5 py-0.5 rounded-xs bg-[#B83B32] text-[#FAFBF9] font-display text-[10.5px] tracking-[0.1em] uppercase"
              >
                03 · คำให้การริมน้ำ
              </span>
              <CinemaFrame
                plate={ROOM_4_LAMLONG.storyPlate}
                onSelect={onSelectPlate}
                tone="limestone"
                aspectClass="aspect-[3/4]"
              />
            </div>

            {/* Stop 4: Terminating Pinned Yellow Evidence Card */}
            <div className="col-span-6 col-start-7 pb-8 flex justify-center">
              <div className="lamlong-question-stamp relative w-full max-w-[360px] bg-[#F7E8A4] text-[#161817] p-7 sm:p-8 border border-[#161817]/15 shadow-[0_24px_48px_-22px_rgba(22,24,23,0.34)] will-change-transform">
                {/* Crimson pushpin head */}
                <span
                  aria-hidden="true"
                  className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-[#B83B32] border-2 border-[#FAFBF9] shadow-md"
                />
                <span className="block font-display text-[11px] uppercase tracking-[0.14em] text-[#8A2B24] mb-3">
                  FINAL PIN · บทสรุปบนโต๊ะเรื่องเล่า
                </span>
                <p className="text-[clamp(1.85rem,3vw,2.5rem)] font-semibold tracking-[-0.025em] leading-[1.15] text-[#161817] m-0">
                  “ใครเป็นคนทำ?”
                </p>
                <p className="mt-4 text-[13.5px] leading-[1.65] text-[#35332A]">
                  คำถามสั้นๆ บนกระดาษโน้ตสีเหลืองปลายเส้นด้ายแดง ที่ชวนให้คนเดินผ่านหยุดยืนอ่านเงียบๆ
                  นานกว่าทุกห้องในบ่ายวันนั้น
                </p>
                <div className="mt-4 pt-3 border-t border-[#161817]/15 flex items-center justify-between text-[11.5px] text-[#4C493C]">
                  <span>นายตอง อายุ 66 ปี · ริมน้ำวัง</span>
                  <span className="font-display tabular-nums">16:09 น.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE (< md): VERTICAL RED-THREAD RAIL */}
      <div
        ref={mobileBoardRef}
        className="md:hidden relative max-w-xl mx-auto px-5 sm:px-8 pl-10"
      >
        <svg
          viewBox="0 0 12 1000"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-2 bottom-6 w-3 h-[calc(100%-32px)] overflow-visible"
        >
          <path
            d="M 6 0 L 6 1000"
            fill="none"
            stroke="rgba(184, 59, 50, 0.16)"
            strokeWidth="2"
            strokeDasharray="5 5"
          />
          <path
            className="detective-mob-path"
            d="M 6 0 L 6 1000"
            fill="none"
            stroke="#B83B32"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>

        <div className="space-y-12">
          {[
            { tag: '01 · หลักฐานเริ่มต้น', plate: ROOM_4_LAMLONG.signPlate },
            { tag: '02 · หลักฐานจากลำน้ำ', plate: ROOM_4_LAMLONG.wangPlate },
            { tag: '03 · คำให้การริมน้ำ', plate: ROOM_4_LAMLONG.storyPlate },
          ].map((item) => (
            <div key={item.plate.id} className="lamlong-mob-node relative">
              <span
                aria-hidden="true"
                className="absolute -left-[25px] top-1.5 w-3 h-3 rounded-full bg-[#B83B32] ring-4 ring-[#F3F2EE]"
              />
              <span className="inline-block mb-2 px-2 py-0.5 rounded-xs bg-[#B83B32] text-[#FAFBF9] font-display text-[10px] tracking-[0.08em]">
                {item.tag}
              </span>
              <CinemaFrame
                plate={item.plate}
                onSelect={onSelectPlate}
                tone="limestone"
                aspectClass="aspect-[3/4]"
              />
            </div>
          ))}

          {/* Mobile terminating evidence stamp */}
          <div className="lamlong-mob-stamp relative bg-[#F7E8A4] text-[#161817] p-6 border border-[#161817]/15 shadow-[0_18px_36px_-18px_rgba(22,24,23,0.32)] will-change-transform">
            <span
              aria-hidden="true"
              className="absolute -left-[25px] top-6 w-3.5 h-3.5 rounded-full bg-[#B83B32] ring-4 ring-[#F3F2EE]"
            />
            <span className="block font-display text-[10.5px] uppercase tracking-[0.12em] text-[#8A2B24] mb-2">
              FINAL PIN · ปลายเส้นด้ายแดง
            </span>
            <p className="text-[1.75rem] font-semibold tracking-[-0.02em] leading-[1.18] text-[#161817] m-0">
              “ใครเป็นคนทำ?”
            </p>
            <p className="mt-3 text-[13.5px] leading-[1.65] text-[#35332A]">
              โน้ตสีเหลืองเล็กๆ ปลายเส้นด้ายแดงบนโต๊ะเรื่องเล่าของนายตอง อายุ 66 ปี ริมแม่น้ำวัง
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
