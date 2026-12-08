import { useEffect, useRef, useState } from 'react';
import { Instagram } from 'lucide-react';
import { businessConfig } from '../config/business';
import { galleryImages } from '../data/gallery';
import { Section } from '../components/Section';
import { SectionTitle } from '../components/SectionTitle';
import { AppImage } from '../components/AppImage';
import { EventCarousel } from '../components/EventCarousel';
import { Lightbox } from '../components/Lightbox';
import { CTAButton } from '../components/CTAButton';
import { goToQuote } from '../utils/scroll';

const spanClasses: Record<string, string> = {
  big: 'sm:col-span-2 sm:row-span-2',
  tall: 'sm:row-span-2',
  wide: 'sm:col-span-2',
  small: '',
};

export const Gallery = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const photoStrip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      (CSS.supports('animation-timeline: view()') && CSS.supports('animation-range: entry 0% entry 100%')) ||
      !('IntersectionObserver' in window)
    ) return;

    const photos = photoStrip.current?.querySelectorAll<HTMLButtonElement>('.ombrelle-shot');
    if (!photos?.length) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio < 0.35) continue;
        entry.target.classList.add('ombrelle-shot-entered');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.35 });
    photos.forEach((photo) => observer.observe(photo));
    return () => observer.disconnect();
  }, []);

  if (galleryImages.length === 0) return null;

  return (
    <Section id="galeria" tone="branco" className="ombrelle-gallery">
      <SectionTitle
        title="Nossos churrascos"
        subtitle="Fotos reais dos nossos eventos. Toque em uma foto para ampliar."
      />

      {/* Mobile: rolagem horizontal. Desktop: grid assimétrico. */}
      <div ref={photoStrip} className="-mx-5 no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 sm:mx-0 sm:grid sm:auto-rows-[170px] sm:grid-cols-4 sm:overflow-visible sm:px-0 sm:pb-0">
        {galleryImages.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setOpenIndex(index)}
            aria-label={`Ampliar foto: ${image.photo.alt}`}
            className={`ombrelle-shot group relative w-[78vw] shrink-0 snap-center overflow-hidden rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado sm:w-auto ${spanClasses[image.span]}`}
          >
            <span className="ombrelle-shot-matte block h-full">
              <span className="ombrelle-shot-photo block h-full">
                <AppImage
                  photo={image.photo}
                  width={image.span === 'big' ? 900 : 500}
                  aspect="h-full min-h-[170px]"
                  className="transition-transform duration-500 group-hover:scale-[1.04] motion-reduce:transform-none"
                />
              </span>
              <span aria-hidden="true" className="ombrelle-shot-glint pointer-events-none absolute inset-0" />
            </span>
          </button>
        ))}
      </div>

      <EventCarousel />

      <div className="mt-8 flex flex-col gap-5 rounded-lg border border-dourado/30 bg-carvao px-5 py-6 text-creme sm:px-7 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h3 className="font-display text-xl text-creme">Acompanhe nossos churrascos</h3>
          <p className="mt-1 text-sm text-creme/75">Veja os bastidores, os pratos e os próximos eventos.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          {businessConfig.instagram && (
            <CTAButton href={businessConfig.instagram} external variant="dourado">
              <Instagram className="h-5 w-5" aria-hidden="true" />
              Siga @marianochurrasco
            </CTAButton>
          )}
          <CTAButton
            href="#orcamento"
            onClick={(e) => {
              e.preventDefault();
              goToQuote();
            }}
            variant="outlineLight"
          >
            Quero um assim
          </CTAButton>
        </div>
      </div>

      <Lightbox images={galleryImages} index={openIndex} onClose={() => setOpenIndex(null)} onChange={setOpenIndex} />
    </Section>
  );
};
