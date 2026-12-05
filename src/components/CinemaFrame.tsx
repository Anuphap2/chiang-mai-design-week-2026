import { MEDIA } from '../data/mediaManifest';
import type { GalleryPlate } from '../data/museumWalk';

interface CinemaFrameProps {
  plate: GalleryPlate;
  onSelect: (plateId: string) => void;
  tone?: 'light' | 'limestone' | 'dark';
  aspectClass?: string;
  matClassName?: string;
  compact?: boolean;
  showTimestamp?: boolean;
  imgClassName?: string;
  frameClassName?: string;
}

export function CinemaFrame({
  plate,
  onSelect,
  tone = 'light',
  aspectClass = 'aspect-[3/4]',
  matClassName,
  compact = false,
  showTimestamp = true,
  imgClassName = '',
  frameClassName = '',
}: CinemaFrameProps) {
  const asset = MEDIA[plate.mediaKey];
  const isDark = tone === 'dark';

  const matBg = isDark
    ? 'bg-[#171A18] border-white/10 museum-frame-dark'
    : tone === 'limestone'
      ? 'bg-[#FAF9F6] border-[#161817]/10 museum-frame'
      : 'bg-white border-[#161817]/9 museum-frame';

  const titleColor = isDark ? 'text-[#F2F0EC]' : 'text-[#161817]';
  const bodyColor = isDark ? 'text-[#B4B0A8]' : 'text-[#5B615E]';
  const metaColor = isDark ? 'text-[#E5C9A0]/80' : 'text-[#5B615E]/80';

  const objectPosClass =
    plate.objectPosition === 'top' ? 'object-top' : 'object-center';

  return (
    <figure className={`m-0 flex flex-col ${frameClassName}`}>
      <button
        type="button"
        onClick={() => onSelect(plate.id)}
        aria-label={`ดูภาพขยาย: ${plate.title}`}
        className={`group relative block w-full border text-left cursor-zoom-in transition-transform duration-500 ease-out hover:-translate-y-0.5 ${matBg} ${
          matClassName ?? (compact ? 'p-2' : 'p-2.5 sm:p-3')
        }`}
      >
        <div
          className={`relative w-full overflow-hidden ${aspectClass} ${
            isDark ? 'bg-[#090B0A]' : 'bg-[#E9E8E3]'
          }`}
        >
          <img
            src={asset.src}
            alt={plate.alt}
            width={asset.width}
            height={asset.height}
            loading="eager"
            decoding="async"
            className={`cinema-parallax-img w-full h-full object-cover ${objectPosClass} will-change-transform transition-transform duration-700 ease-out group-hover:scale-[1.03] ${imgClassName}`}
          />
          {/* Subtle quiet zoom cue on hover */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute right-2.5 bottom-2.5 px-2 py-0.5 text-[10px] font-display tracking-[0.08em] uppercase rounded-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
              isDark
                ? 'bg-[#0D0F0E]/80 text-[#F2F0EC] border border-white/15'
                : 'bg-white/90 text-[#161817] border border-[#161817]/10'
            }`}
          >
            ขยายดู
          </span>
        </div>
      </button>

      <figcaption className={compact ? 'mt-2.5 space-y-0.5 px-0.5' : 'mt-3.5 space-y-1 px-0.5'}>
        <div className="flex items-baseline justify-between gap-2">
          <h3
            className={`${
              compact ? 'text-[13.5px] leading-snug' : 'text-[15.5px] sm:text-[16px] leading-snug'
            } font-medium tracking-[-0.012em] ${titleColor}`}
          >
            {plate.title}
          </h3>
          {showTimestamp && (
            <span
              className={`font-display tabular-nums shrink-0 ${
                compact ? 'text-[10.5px]' : 'text-[11.5px]'
              } ${metaColor}`}
            >
              {plate.timestamp}
            </span>
          )}
        </div>
        <p
          className={`${
            compact ? 'text-[11.5px] leading-[1.48] line-clamp-2' : 'text-[13.5px] leading-[1.65]'
          } ${bodyColor}`}
        >
          {plate.placard}
        </p>
        {plate.detail && !compact && (
          <p className={`text-[12px] pt-0.5 ${metaColor}`}>{plate.detail}</p>
        )}
      </figcaption>
    </figure>
  );
}
