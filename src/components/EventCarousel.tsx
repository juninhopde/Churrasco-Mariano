import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import grelha from '../assets/eventos/evento-1.webp';
import preparo from '../assets/eventos/evento-2.webp';
import churrasqueiro from '../assets/eventos/evento-3.webp';
import carnes from '../assets/eventos/evento-4.webp';
import bastidores from '../assets/eventos/evento-5.webp';
import sobremesa from '../assets/eventos/evento-6.webp';

const slides = [
  { src: grelha, alt: 'Cortes de carne bovina sobre a grelha de uma churrasqueira de tijolos', caption: 'Cortes bovinos na grelha' },
  { src: preparo, alt: 'Churrasqueiro mostrando uma peça embalada ao lado da churrasqueira acesa', caption: 'Bastidores do preparo' },
  { src: churrasqueiro, alt: 'Churrasqueiro de avental e luvas junto à grelha', caption: 'O churrasqueiro em ação' },
  { src: carnes, alt: 'Carnes e pedaços de frango assando juntos na grelha', caption: 'Carnes assadas na hora' },
  { src: bastidores, alt: 'Churrasqueiro mostrando um dos cortes ao lado da churrasqueira de tijolos', caption: 'Preparando os cortes' },
  { src: sobremesa, alt: 'Pedaços de abacaxi grelhado em uma tábua, com cobertura cremosa', caption: 'Abacaxi na brasa de sobremesa' },
] as const;

const control = 'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-creme/30 text-creme transition-colors hover:border-dourado hover:text-dourado focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado';

export const EventCarousel = () => {
  const [active, setActive] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const slide = slides[active];
  const step = (direction: number) => setActive(i => (i + direction + slides.length) % slides.length);

  return (
    <section
      id="mais-eventos"
      aria-labelledby="mais-eventos-title"
      className="mt-12 scroll-mt-28 overflow-hidden rounded-lg border border-dourado/30 bg-carvao text-creme"
      onKeyDown={e => {
        if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          step(e.key === 'ArrowLeft' ? -1 : 1);
        }
      }}
    >
      <header className="px-5 py-6 sm:px-7">
        <h3 id="mais-eventos-title" className="font-display text-2xl text-creme sm:text-3xl">Mais eventos</h3>
        <p className="mt-1 text-sm text-creme/75">Da churrasqueira à sobremesa, veja fotos reais do evento.</p>
      </header>
      <figure className="border-y border-creme/10">
        <div
          className="relative aspect-[4/3] max-h-[34rem] select-none overflow-hidden bg-[#100c0a] [touch-action:pan-y_pinch-zoom] sm:aspect-video"
          onTouchStart={e => {
            const point = e.touches[0];
            touch.current = e.touches.length === 1 && point ? { x: point.clientX, y: point.clientY } : null;
          }}
          onTouchCancel={() => { touch.current = null; }}
          onTouchEnd={e => {
            const start = touch.current;
            touch.current = null;
            const end = e.changedTouches[0];
            if (!start || !end || e.touches.length) return;
            const dx = end.clientX - start.x;
            const dy = end.clientY - start.y;
            if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.4) step(dx < 0 ? 1 : -1);
          }}
        >
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            loading={active === 0 ? 'lazy' : 'eager'}
            decoding="async"
            draggable={false}
            className="ombrelle-photo-swap absolute inset-0 h-full w-full object-contain"
          />
        </div>
        <figcaption aria-live="polite" aria-atomic="true" className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-creme/10 px-5 py-3 sm:px-7">
          <span className="text-sm font-semibold text-creme">{slide.caption}</span>
          <span className="text-sm tabular-nums text-creme/75">Foto {active + 1} de {slides.length}</span>
        </figcaption>
      </figure>
      <div className="flex items-center justify-between gap-1 px-3 py-2 sm:px-7" role="group" aria-label="Controles das fotos do evento">
        <button type="button" aria-label="Foto anterior" className={control} onClick={() => step(-1)}>
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="flex flex-wrap items-center justify-center">
          {slides.map(({ src }, i) => (
            <button
              key={src}
              type="button"
              aria-label={`Ir à foto ${i + 1}`}
              aria-current={active === i ? 'true' : undefined}
              onClick={() => setActive(i)}
              className="inline-flex h-11 w-6 items-center justify-center rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-dourado sm:w-9"
            >
              <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full border border-dourado ${active === i ? 'bg-dourado' : 'bg-transparent'}`} />
            </button>
          ))}
        </div>
        <button type="button" aria-label="Próxima foto" className={control} onClick={() => step(1)}>
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
};
