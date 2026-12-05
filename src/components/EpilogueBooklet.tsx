import { useLayoutEffect, useRef } from 'react';
import { ExternalLink } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { MEDIA } from '../data/mediaManifest';
import {
  ALL_POSTCARD_LIGHTBOX_IMAGES,
  EPILOGUE_ESSAY,
  POSTCARD_HIGHLIGHTS,
} from '../data/museumWalk';
import type { LightboxImage } from '../types/lightbox';

interface EpilogueBookletProps {
  onOpenLightbox: (images: LightboxImage[], index: number) => void;
}

export function EpilogueBooklet({ onOpenLightbox }: EpilogueBookletProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const cmdwLogo = MEDIA.officialLogoCmdw2026;
  const unescoLogo = MEDIA.officialLogoUnesco;

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('.epilogue-postcard', {
        y: 32,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.epilogue-postcards-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="epilogue"
      ref={sectionRef}
      aria-labelledby="epilogue-heading"
      className="relative bg-[#FAFBF9] text-[#161817] pt-14 sm:pt-20 pb-28 sm:pb-32"
    >
      {/* Part 1: Quiet museum postcards — Other exhibitions in CMDW 2026 */}
      <div className="mb-24 sm:mb-32">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-14 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8 sm:mb-10">
          <h2 className="m-0 text-[clamp(1.35rem,3vw,1.85rem)] font-medium tracking-[-0.02em] text-[#161817]">
            นิทรรศการอื่นในงานปี 2026
          </h2>
          <p className="m-0 text-[13.5px] text-[#5B615E]">
            ภาพโปสการ์ดบางส่วนจากโปรแกรมทางการของเทศกาลครั้งที่ 12
          </p>
        </div>

        {/* Touch-friendly horizontal postcard strip on mobile, clean 5-col grid on desktop */}
        <div className="lg:hidden w-full overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-pl-5 sm:scroll-pl-8">
          <div className="flex gap-5 px-5 sm:px-8 w-max pb-2">
            {POSTCARD_HIGHLIGHTS.map((item, idx) => {
              const asset = MEDIA[item.mediaKey];
              return (
                <figure
                  key={item.id}
                  className="m-0 snap-start shrink-0 w-[74vw] max-w-[290px]"
                >
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(ALL_POSTCARD_LIGHTBOX_IMAGES, idx)}
                    aria-label={`ดูภาพขยาย: ${item.title}`}
                    className="group block w-full bg-white p-2 border border-[#161817]/8 museum-frame cursor-zoom-in text-left"
                  >
                    <div className="aspect-[3/2] w-full overflow-hidden bg-[#ECEEE9]">
                      <img
                        src={asset.src}
                        alt={item.alt}
                        width={asset.width}
                        height={asset.height}
                        loading="eager"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </button>
                  <figcaption className="mt-3 space-y-1 px-0.5">
                    <div className="font-display text-[14px] font-medium text-[#161817]">
                      {item.title}
                    </div>
                    <p className="text-[12.5px] leading-[1.6] text-[#5B615E] m-0">
                      {item.note}
                    </p>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>

        <div className="epilogue-postcards-grid hidden lg:grid max-w-6xl mx-auto px-14 grid-cols-5 gap-6">
          {POSTCARD_HIGHLIGHTS.map((item, idx) => {
            const asset = MEDIA[item.mediaKey];
            return (
              <figure key={item.id} className="epilogue-postcard m-0 flex flex-col">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(ALL_POSTCARD_LIGHTBOX_IMAGES, idx)}
                  aria-label={`ดูภาพขยาย: ${item.title}`}
                  className="group block w-full bg-white p-2 border border-[#161817]/8 museum-frame cursor-zoom-in text-left"
                >
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#ECEEE9]">
                    <img
                      src={asset.src}
                      alt={item.alt}
                      width={asset.width}
                      height={asset.height}
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                </button>
                <figcaption className="mt-3 space-y-1 px-0.5">
                  <div className="font-display text-[14px] font-medium text-[#161817]">
                    {item.title}
                  </div>
                  <div className="text-[12px] text-[#5B615E]/85">{item.venue}</div>
                  <p className="text-[12.5px] leading-[1.6] text-[#5B615E] pt-0.5 m-0">
                    {item.note}
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Part 2: Quiet single-column exhibition catalogue essay */}
      <article className="max-w-3xl mx-auto px-5 sm:px-8">
        <div className="border-t border-[#161817]/10 pt-16 sm:pt-20">
          <header className="mb-10 sm:mb-12 space-y-3">
            <p className="m-0 text-[13.5px] text-[#5B615E]">
              {EPILOGUE_ESSAY.heading}
            </p>
            <h2
              id="epilogue-heading"
              className="m-0 text-[clamp(1.65rem,3.8vw,2.4rem)] font-medium tracking-[-0.02em] leading-[1.28] text-[#161817]"
            >
              {EPILOGUE_ESSAY.title}
            </h2>
            <p className="m-0 text-[13.5px] text-[#5B615E]">
              {EPILOGUE_ESSAY.meta}
            </p>
          </header>

          <div className="space-y-6 text-[16px] sm:text-[17px] text-[#242826] prose-thai">
            {EPILOGUE_ESSAY.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="m-0">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </article>

      {/* Part 3: Quiet museum footer */}
      <footer className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-14 mt-24 sm:mt-28">
        <div className="border-t border-[#161817]/10 pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-8">
          <div className="flex flex-wrap items-center gap-6">
            <img
              src={cmdwLogo.src}
              alt="โลโก้ Chiang Mai Design Week 2026"
              width={cmdwLogo.width}
              height={cmdwLogo.height}
              loading="eager"
              decoding="async"
              className="h-7 sm:h-8 w-auto object-contain opacity-90"
            />
            <span aria-hidden="true" className="h-6 w-px bg-[#161817]/12" />
            <span className="inline-flex items-center bg-[#161817] px-3 py-1.5 rounded-md">
              <img
                src={unescoLogo.src}
                alt="โลโก้ UNESCO Creative Cities Network Chiang Mai"
                width={unescoLogo.width}
                height={unescoLogo.height}
                loading="eager"
                decoding="async"
                className="h-6 sm:h-7 w-auto object-contain"
              />
            </span>
          </div>

          <div className="space-y-1.5 sm:text-right">
            <a
              href={EPILOGUE_ESSAY.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[13.5px] text-[#161817] hover:opacity-70 transition-opacity underline underline-offset-4 decoration-[#161817]/25"
            >
              <span>chiangmaidesignweek.com/cmdw2026</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
            <p className="m-0 text-[12.5px] text-[#5B615E]">
              บันทึกการเดินชมงานเทศกาลออกแบบเชียงใหม่ ครั้งที่ 12 · 5 ธันวาคม 2569
            </p>
          </div>
        </div>
      </footer>
    </section>
  );
}
