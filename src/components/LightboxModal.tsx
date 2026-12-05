import { useEffect, useLayoutEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Clock, MapPin, X } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import type { LightboxImage } from '../types/lightbox';

interface LightboxModalProps {
  images: LightboxImage[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxModal({
  images,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && images[activeIndex] !== undefined;
  const currentImage = isOpen ? images[activeIndex] : null;
  const hasMultiple = images.length > 1;

  const backdropRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && hasMultiple) {
        onNavigate((activeIndex + 1) % images.length);
      } else if (event.key === 'ArrowLeft' && hasMultiple) {
        onNavigate((activeIndex - 1 + images.length) % images.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, hasMultiple, images.length, onClose, onNavigate]);

  // GSAP entrance for backdrop
  useLayoutEffect(() => {
    if (!isOpen || !backdropRef.current || prefersReducedMotion()) return;
    const tween = gsap.fromTo(
      backdropRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.24, ease: 'power2.out' }
    );
    return () => {
      tween.kill();
    };
  }, [isOpen]);

  // GSAP subtle entrance when navigating between photos
  useLayoutEffect(() => {
    if (!isOpen || !stageRef.current || prefersReducedMotion()) return;
    const tween = gsap.fromTo(
      stageRef.current,
      { opacity: 0, scale: 0.96 },
      { opacity: 1, scale: 1, duration: 0.28, ease: 'power2.out' }
    );
    return () => {
      tween.kill();
    };
  }, [isOpen, currentImage?.src]);

  if (!isOpen || !currentImage || activeIndex === null) {
    return null;
  }

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-label={currentImage.title}
      data-lenis-prevent
      className="fixed inset-0 z-50 flex flex-col bg-[#0D0F0E]/95 backdrop-blur-md text-[#F2F0EC]"
      onClick={onClose}
    >
      {/* Top toolbar */}
      <div
        className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-display tabular-nums text-xs text-white/75 px-2 py-0.5 rounded-sm border border-white/15 shrink-0">
            {activeIndex + 1} / {images.length}
          </span>
          <p className="m-0 text-sm font-medium text-white/95 truncate">
            {currentImage.title}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="ปิดหน้าต่างดูภาพขยาย"
          className="inline-flex items-center justify-center w-10 h-10 rounded-sm text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Center stage */}
      <div className="relative flex-1 flex items-center justify-center px-3 sm:px-14 py-4 min-h-0">
        {hasMultiple && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((activeIndex - 1 + images.length) % images.length);
            }}
            aria-label="ภาพก่อนหน้า"
            className="absolute left-2 sm:left-4 z-10 inline-flex items-center justify-center w-11 h-11 rounded-sm bg-[#141615]/80 border border-white/15 text-white hover:bg-white/15 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <div
          ref={stageRef}
          className="relative max-w-full max-h-full flex items-center justify-center will-change-transform"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={currentImage.src}
            alt={currentImage.alt}
            loading="eager"
            decoding="async"
            className="max-w-full max-h-[68vh] sm:max-h-[72vh] w-auto h-auto object-contain rounded-xs shadow-2xl"
          />
        </div>

        {hasMultiple && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate((activeIndex + 1) % images.length);
            }}
            aria-label="ภาพถัดไป"
            className="absolute right-2 sm:right-4 z-10 inline-flex items-center justify-center w-11 h-11 rounded-sm bg-[#141615]/80 border border-white/15 text-white hover:bg-white/15 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Bottom caption bar */}
      <div
        className="px-4 sm:px-8 py-4 border-t border-white/10 bg-[#121413]/95 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-4xl mx-auto flex flex-col gap-1.5">
          <p className="m-0 text-sm sm:text-[15px] text-white/95 leading-relaxed">
            {currentImage.caption}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/65">
            {currentImage.venue && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                {currentImage.venue}
              </span>
            )}
            {currentImage.timestamp && (
              <span className="inline-flex items-center gap-1.5 font-display tabular-nums">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                {currentImage.timestamp}
              </span>
            )}
            <span className="text-white/50">{currentImage.credit}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
