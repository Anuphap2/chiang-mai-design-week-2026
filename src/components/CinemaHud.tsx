import { BookOpen } from 'lucide-react';

export interface SceneStop {
  id: string;
  code: string;
  shortTitle: string;
  venue: string;
  timeMinutes: number; // minutes since 00:00 (e.g., 15:07 = 907, 17:35 = 1055)
  timeLabel: string;
}

export const CINEMA_STOPS: SceneStop[] = [
  {
    id: 'scene-0',
    code: '00',
    shortTitle: 'หน้างาน',
    venue: 'หอพื้นถิ่นล้านนา',
    timeMinutes: 15 * 60 + 7,
    timeLabel: '15:07',
  },
  {
    id: 'scene-1',
    code: '01',
    shortTitle: 'POP MARKET',
    venue: 'หอพื้นถิ่นล้านนา',
    timeMinutes: 15 * 60 + 15,
    timeLabel: '15:15',
  },
  {
    id: 'scene-2',
    code: '02',
    shortTitle: 'พลิก-สตาด',
    venue: 'ลานสามกษัตริย์',
    timeMinutes: 15 * 60 + 40,
    timeLabel: '15:40',
  },
  {
    id: 'scene-3',
    code: '03',
    shortTitle: 'หอศิลปฯ',
    venue: 'โซน 8 & Thunders',
    timeMinutes: 15 * 60 + 56,
    timeLabel: '15:56',
  },
  {
    id: 'scene-4',
    code: '04',
    shortTitle: 'ลำลอง ลำปาง',
    venue: 'หอประวัติศาสตร์ฯ',
    timeMinutes: 16 * 60 + 9,
    timeLabel: '16:09',
  },
  {
    id: 'scene-5',
    code: '05',
    shortTitle: 'TCDC กลิ่น',
    venue: 'TCDC เชียงใหม่',
    timeMinutes: 17 * 60 + 35,
    timeLabel: '17:35',
  },
];

interface CinemaHudProps {
  activeSceneIndex: number;
  isEpilogueActive: boolean;
  clockText: string;
  isDark: boolean;
  progressRef: React.RefObject<HTMLDivElement | null>;
  onScrollTo: (targetId: string) => void;
}

export function CinemaHud({
  activeSceneIndex,
  isEpilogueActive,
  clockText,
  isDark,
  progressRef,
  onScrollTo,
}: CinemaHudProps) {
  const activeStop = CINEMA_STOPS[activeSceneIndex] ?? CINEMA_STOPS[0];

  return (
    <>
      {/* TOP MINIMAL CINEMA HUD */}
      <header
        aria-label="แถบสถานะการเดินชมงาน"
        className={`pointer-events-none fixed top-0 inset-x-0 z-40 transition-colors duration-500 ${
          isDark ? 'text-[#F2F0EC]' : 'text-[#161817]'
        }`}
      >
        <div
          className={`h-12 px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-4 border-b transition-colors duration-500 backdrop-blur-md ${
            isDark
              ? 'bg-[#0D0F0E]/72 border-white/10'
              : 'bg-[#FAFBF9]/78 border-[#161817]/8'
          }`}
        >
          {/* Left: festival identity */}
          <button
            type="button"
            onClick={() => onScrollTo('scene-0')}
            className="pointer-events-auto inline-flex items-center gap-2 text-left cursor-pointer group"
            aria-label="กลับขึ้นด้านบน CMDW 2026"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ${
                isDark ? 'bg-[#E5C9A0]' : 'bg-[#B83B32]'
              }`}
            />
            <span className="font-display text-[12px] sm:text-[12.5px] font-medium tracking-[0.04em] group-hover:opacity-75 transition-opacity">
              CMDW 2026 · เชียงใหม่
            </span>
          </button>

          {/* Right: live ticking afternoon clock + current scene */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 text-[12px] sm:text-[12.5px] min-w-0">
            <span
              className={`hidden sm:inline truncate max-w-[200px] transition-colors duration-500 ${
                isDark ? 'text-[#A3A09A]' : 'text-[#5B615E]'
              }`}
            >
              {isEpilogueActive ? 'สมุดบันทึกหลังเดินจบ' : activeStop.shortTitle}
            </span>
            <span
              aria-hidden="true"
              className={`hidden sm:inline-block h-3 w-px transition-colors duration-500 ${
                isDark ? 'bg-white/15' : 'bg-[#161817]/15'
              }`}
            />
            <span
              className={`font-display tabular-nums font-medium tracking-[0.03em] shrink-0 transition-colors duration-500 ${
                isDark ? 'text-[#E5C9A0]' : 'text-[#161817]'
              }`}
            >
              {clockText} น.
            </span>
          </div>
        </div>

        {/* Hairline continuous scroll progress bar */}
        <div
          className={`h-[1.5px] w-full overflow-hidden transition-colors duration-500 ${
            isDark ? 'bg-white/8' : 'bg-[#161817]/6'
          }`}
        >
          <div
            ref={progressRef}
            style={{ transform: 'scaleX(0)', transformOrigin: '0% 50%' }}
            className={`h-full w-full will-change-transform transition-colors duration-500 ${
              isDark ? 'bg-[#E5C9A0]/80' : 'bg-[#161817]/65'
            }`}
          />
        </div>
      </header>

      {/* BOTTOM ULTRA-MINIMAL FROSTED SCENE RAIL */}
      <nav
        aria-label="เลือกฉากการเดินชมงาน"
        className="pointer-events-none fixed bottom-3 sm:bottom-4 inset-x-0 z-40 flex justify-center px-3"
      >
        <div
          className={`pointer-events-auto inline-flex items-center gap-1 sm:gap-1.5 rounded-full border px-2.5 sm:px-3.5 py-1.5 backdrop-blur-xl transition-all duration-500 shadow-[0_14px_36px_-14px_rgba(0,0,0,0.28)] ${
            isDark
              ? 'bg-[#141715]/84 border-white/14 text-[#F2F0EC]'
              : 'bg-[#FAFBF9]/86 border-[#161817]/12 text-[#161817]'
          }`}
        >
          {/* 6 clickable scene dots */}
          <div className="flex items-center gap-0.5 sm:gap-1">
            {CINEMA_STOPS.map((stop, idx) => {
              const isActive = !isEpilogueActive && activeSceneIndex === idx;
              return (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => onScrollTo(stop.id)}
                  aria-label={`ไปยังฉาก ${stop.shortTitle} (${stop.timeLabel})`}
                  aria-current={isActive ? 'step' : undefined}
                  title={`${stop.timeLabel} · ${stop.shortTitle}`}
                  className={`group relative flex items-center gap-1.5 rounded-full px-2 py-1.5 transition-all duration-300 cursor-pointer ${
                    isActive
                      ? isDark
                        ? 'bg-white/12 text-[#F2F0EC]'
                        : 'bg-[#161817]/8 text-[#161817]'
                      : isDark
                        ? 'text-[#A3A09A] hover:text-[#F2F0EC]'
                        : 'text-[#5B615E] hover:text-[#161817]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`rounded-full transition-all duration-300 ${
                      isActive
                        ? isDark
                          ? 'w-4 h-1.5 bg-[#E5C9A0]'
                          : 'w-4 h-1.5 bg-[#161817]'
                        : isDark
                          ? 'w-1.5 h-1.5 bg-white/32 group-hover:bg-white/70'
                          : 'w-1.5 h-1.5 bg-[#161817]/28 group-hover:bg-[#161817]/65'
                    }`}
                  />
                  {isActive && (
                    <span className="hidden md:inline text-[11.5px] font-medium whitespace-nowrap pr-0.5">
                      {stop.shortTitle}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <span
            aria-hidden="true"
            className={`mx-1 h-4 w-px transition-colors duration-500 ${
              isDark ? 'bg-white/15' : 'bg-[#161817]/12'
            }`}
          />

          {/* Epilogue booklet jump button */}
          <button
            type="button"
            onClick={() => onScrollTo('epilogue')}
            aria-current={isEpilogueActive ? 'step' : undefined}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-1 text-[11.5px] sm:text-[12px] font-medium transition-colors duration-300 cursor-pointer whitespace-nowrap ${
              isEpilogueActive
                ? isDark
                  ? 'bg-[#E5C9A0] text-[#0D0F0E]'
                  : 'bg-[#161817] text-[#FAFBF9]'
                : isDark
                  ? 'text-[#F2F0EC]/85 hover:bg-white/10'
                  : 'text-[#161817]/85 hover:bg-[#161817]/8'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span>สมุดบันทึก</span>
          </button>
        </div>
      </nav>
    </>
  );
}
