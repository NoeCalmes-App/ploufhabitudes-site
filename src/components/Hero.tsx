import { Check, Flame } from 'lucide-react';
import art from '../assets/image/art-accueil.webp';
import Boutiques from './Boutiques';

interface HeroProps {
  lang: 'en' | 'fr';
}

// Le haut de la page : le titre, les deux boutiques, et l'application avec Plouff qui fait signe.
// Derrière le téléphone, des ondes : « plouf », c'est le bruit d'un caillou dans l'eau.
export default function Hero({ lang }: HeroProps) {
  const t = lang === 'fr'
    ? {
        titre1: ['Des habitudes', 'qui durent,'],
        titre2: 'tout en douceur.',
        texte: "Plouff, ta petite loutre, t'accompagne chaque jour. Tu coches, ta série grandit, et tu prends soin de toi.",
        serie: 'Série', jours: '12 jours', fait: 'Méditer 10 minutes',
        alt: "L'écran d'accueil de Plouff Habitudes, avec la loutre Plouff qui fait signe",
      }
    : {
        titre1: ['Habits', 'that stick,'],
        titre2: 'gently.',
        texte: 'Plouff, your little otter, keeps you company every day. Tick it off, grow your streak, and take care of yourself.',
        serie: 'Streak', jours: '12 days', fait: 'Meditate 10 minutes',
        alt: 'The Plouff Habitudes home screen, with Plouff the otter waving',
      };

  return (
    <section className="relative overflow-hidden bg-plouf-background">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 pt-10 lg:pt-16 grid grid-cols-1 lg:grid-cols-[1.05fr_.95fr] gap-6 lg:gap-10 items-center">
        <div className="relative z-10 pb-2 lg:pb-24 text-center lg:text-left animate-monte">
          <h1 className="font-titre font-bold text-plouf-title tracking-tight leading-[1.04] text-[2.6rem] sm:text-6xl xl:text-7xl ">
            {t.titre1.map((l) => <span key={l} className="block">{l}</span>)}
            <span className="block text-plouf-corail-fonce">{t.titre2}</span>
          </h1>
          <p className="mt-5 lg:mt-7 max-w-[30rem] mx-auto lg:mx-0 text-lg lg:text-xl leading-relaxed text-plouf-subtitle [text-wrap:pretty]">
            {t.texte}
          </p>
          <div className="mt-8 lg:mt-10">
            <Boutiques lang={lang} />
          </div>
        </div>

        <div className="relative h-[430px] sm:h-[540px] lg:h-[660px]">
          {/* les ondes */}
          <div className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] lg:w-[720px] lg:h-[720px]" aria-hidden="true">
            <span className="absolute inset-0 rounded-full bg-gradient-to-b from-plouf-etang/70 to-plouf-etang/10" />
            {[0, 1.6, 3.2].map((d) => (
              <span key={d} className="absolute inset-0 rounded-full border-2 border-plouf-etang-fonce/50 animate-onde" style={{ animationDelay: `${d}s` }} />
            ))}
          </div>

          {/* le décalage (-translate-x) est sur l'enveloppe : une animation remplace le transform de son élément */}
          <div className="absolute left-1/2 top-2 lg:top-0 -translate-x-1/2">
            <img
              src={art}
              alt={t.alt}
              width={896}
              height={1780}
              className="h-[560px] sm:h-[700px] lg:h-[760px] w-auto max-w-none animate-monte drop-shadow-[0_40px_60px_rgba(63,58,54,0.18)]"
              style={{ animationDelay: '.15s' }}
            />
          </div>

          {/* deux petites cartes qui flottent : ce que l'application fait, vu d'un coup d'œil */}
          <div className="hidden lg:flex absolute left-0 xl:-left-4 top-[30%] items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-soft-lg animate-flotte" aria-hidden="true">
            <span className="grid place-items-center w-10 h-10 rounded-xl bg-plouf-button-bg text-white"><Flame size={20} /></span>
            <span className="leading-tight">
              <span className="block text-xs text-plouf-subtitle">{t.serie}</span>
              <span className="block font-titre font-semibold text-plouf-title">{t.jours}</span>
            </span>
          </div>
          <div className="hidden lg:flex absolute right-0 xl:-right-10 top-[70%] items-center gap-3 rounded-2xl bg-plouf-lavande px-4 py-3 shadow-soft-lg animate-flotte" style={{ animationDelay: '1.5s' }} aria-hidden="true">
            <span className="grid place-items-center w-7 h-7 rounded-full bg-plouf-success text-white"><Check size={16} strokeWidth={3} /></span>
            <span className="font-medium text-plouf-title line-through decoration-plouf-title/40">{t.fait}</span>
          </div>
        </div>
      </div>
      {/* le bas du téléphone se fond dans la section suivante */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent pointer-events-none" aria-hidden="true" />
    </section>
  );
}
