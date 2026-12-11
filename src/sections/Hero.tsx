import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { businessConfig } from '../config/business';
import { CTAButton } from '../components/CTAButton';
import { Embers } from '../components/Embers';
import { EventTagline } from '../components/EventTagline';
import { photos, url } from '../data/images';
import { goToQuote } from '../utils/scroll';
import { usePointerLight } from '../hooks/usePointerLight';

export const Hero = () => {
  const lightRef = usePointerLight<HTMLElement>();

  return (
    <section id="inicio" ref={lightRef} className="mariano-hero ombrelle-hero">
      <div className="hero-image-wrap" aria-hidden="true">
        <img
          src={url(photos.picanhaNaBrasa, 1280)}
          alt=""
          {...({ fetchpriority: 'high' } as Record<string, string>)}
          className="ombrelle-hero-photo hero-image"
        />
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-pointer-light" aria-hidden="true" />
      <div className="hero-smoke" aria-hidden="true" />
      <Embers />

      <div className="hero-content mx-auto w-full max-w-content px-5 sm:px-8">
        <p className="hero-eyebrow">Churrasqueiro profissional • Buffet a domicílio</p>
        <h1 className="hero-title">
          A brasa é nossa.<br />
          <span>A festa é sua.</span>
        </h1>
        <p className="hero-description">
          Churrasco preparado na hora, no seu espaço. Escolha só o churrasqueiro ou o buffet completo e aproveite cada momento com seus convidados.
        </p>
        <EventTagline />
        <div className="hero-actions flex flex-col gap-3 sm:flex-row">
          <CTAButton href="#orcamento" variant="fogo" size="lg" className="btn-shine"
            onClick={(event) => { event.preventDefault(); goToQuote(); }}>
            Pedir orçamento <ArrowUpRight size={19} aria-hidden="true" />
          </CTAButton>
          <CTAButton href="#servicos" variant="outlineLight" size="lg">Conhecer os serviços</CTAButton>
        </div>
        <p className="hero-location"><MapPin size={15} aria-hidden="true" /> {businessConfig.city} e região</p>
      </div>
      <div className="hero-bottom mx-auto w-full max-w-content px-5 sm:px-8">
        <div className="hero-facts">
          <p><strong>5 anos</strong><span>de experiência</span></p>
          <p><strong>10 a 300</strong><span>convidados</span></p>
          <p><strong>Do seu jeito</strong><span>churrasqueiro ou buffet</span></p>
        </div>
        <a href="#servicos" className="hero-scroll" aria-label="Conhecer os serviços"><ArrowDown size={20} aria-hidden="true" /></a>
      </div>
    </section>
  );
};
