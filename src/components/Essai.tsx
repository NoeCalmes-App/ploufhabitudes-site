import { useState } from 'react';
import { Check, Flame, RotateCcw } from 'lucide-react';
import plouff from '../assets/image/plouff.webp';

interface Props {
  lang: 'en' | 'fr';
}

// « Essaie » : le geste de l'application, à faire ici. Quatre habitudes à cocher, Plouff réagit à chacune,
// et à la quatrième il saute dans l'eau. Les habitudes et leurs couleurs sont celles de l'écran d'accueil.
export default function Essai({ lang }: Props) {
  const t = lang === 'fr'
    ? {
        titre: 'Essaie : coche une habitude.',
        texte: "C'est ce geste, chaque jour. Rien de plus.",
        habitudes: ['Méditation profonde', 'Méditer 10 minutes', 'Arroser les plantes', "Faire 5 minutes d'exercice"],
        details: ['15 min · à 18 h 45', 'Le matin', 'Tous les deux jours', 'Avant le petit-déjeuner'],
        bulles: ['On commence doucement…', 'Et une !', 'Tu es lancé.', "Plus qu'une…", 'Plouf ! Journée réussie.'],
        serie: 'Série : 1 jour', encore: 'Recommencer', sur: 'sur',
      }
    : {
        titre: 'Try it: tick off a habit.',
        texte: 'This one tap, every day. Nothing more.',
        habitudes: ['Deep meditation', 'Meditate 10 minutes', 'Water the plants', '5 minutes of exercise'],
        details: ['15 min · at 6:45 pm', 'In the morning', 'Every other day', 'Before breakfast'],
        bulles: ['Let’s start gently…', 'One down!', 'You’re on a roll.', 'Just one more…', 'Splash! Day complete.'],
        serie: 'Streak: 1 day', encore: 'Start again', sur: 'of',
      };
  const couleurs = ['bg-plouf-moutarde', 'bg-plouf-lavande', 'bg-plouf-sable', 'bg-plouf-success'];
  const [faites, setFaites] = useState<boolean[]>([false, false, false, false]);
  const n = faites.filter(Boolean).length;
  const fini = n === 4;

  return (
    <section className="bg-white px-6 py-16 lg:py-28">
      {/* Sur téléphone : le titre, puis Plouff, puis la liste. Sinon on coche sans voir Plouff réagir. */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-[auto_1fr] gap-x-16 gap-y-8 lg:gap-y-0 items-center">
        <div className="text-center lg:text-left lg:self-end">
          <h2 className="font-titre font-bold text-plouf-title tracking-tight leading-tight text-4xl lg:text-5xl [text-wrap:balance]">{t.titre}</h2>
          <p className="mt-4 text-lg lg:text-xl text-plouf-subtitle">{t.texte}</p>
        </div>
        <div className="order-3 lg:order-none lg:self-start">
          <ul className="lg:mt-8 space-y-3">
            {t.habitudes.map((h, i) => (
              <li key={h}>
                <button
                  type="button"
                  aria-pressed={faites[i]}
                  onClick={() => setFaites((f) => f.map((v, j) => (j === i ? !v : v)))}
                  className={`w-full flex items-center gap-4 rounded-2xl px-5 py-4 text-left transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plouf-title ${couleurs[i]} ${faites[i] ? 'opacity-70' : 'shadow-soft'}`}
                >
                  <span className="flex-1 min-w-0">
                    <span className={`block font-titre font-semibold text-lg text-plouf-title ${faites[i] ? 'line-through decoration-2 decoration-plouf-title/50' : ''}`}>{h}</span>
                    <span className="block text-sm text-plouf-title/70">{t.details[i]}</span>
                  </span>
                  <span className={`grid place-items-center w-8 h-8 rounded-full border-2 transition-colors ${faites[i] ? 'bg-white border-white text-plouf-corail-fonce' : 'border-white/90 text-transparent'}`}>
                    <Check size={18} strokeWidth={3.5} />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Plouff dans son étang */}
        <div className="relative mx-auto w-full max-w-[270px] lg:max-w-[420px] aspect-square order-2 lg:order-none lg:col-start-2 lg:row-start-1 lg:row-span-2 mt-4 mb-2 lg:my-0" aria-live="polite">
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-plouf-background to-plouf-etang overflow-hidden">
            {fini && [0, 0.18, 0.36].map((d) => (
              <span key={d} className="absolute left-1/2 top-[76%] w-64 h-16 -ml-32 -mt-8 rounded-[50%] border-[3px] border-white/90 animate-eclat" style={{ animationDelay: `${d}s` }} />
            ))}
            <div className="absolute left-1/2 -translate-x-1/2 w-[74%] transition-[bottom] duration-500" style={{ bottom: `${-6 + n * 4}%` }}>
              <img key={n} src={plouff} alt="" width={760} height={745} className={`block w-full h-auto ${n > 0 ? 'animate-saute' : ''}`} />
            </div>
            {/* l'eau, devant Plouff */}
            <div className="absolute inset-x-0 bottom-0 h-[22%] bg-plouf-etang-fonce" />
            <div className="absolute inset-x-[-10%] bottom-[17%] h-10 rounded-[50%] bg-plouf-etang-fonce" />
          </div>

          <p className="absolute -top-4 lg:-top-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-2xl bg-white px-4 lg:px-5 py-2.5 lg:py-3 font-titre font-semibold text-base lg:text-lg text-plouf-title shadow-soft-lg">
            {t.bulles[n]}
            <span className="absolute left-1/2 -bottom-2 -ml-2 w-4 h-4 rotate-45 bg-white" aria-hidden="true" />
          </p>

          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 whitespace-nowrap rounded-full bg-plouf-title px-5 py-2.5 text-white shadow-soft-lg">
            <Flame size={18} className={fini ? 'text-plouf-moutarde' : 'text-white/50'} />
            <span className="font-titre font-semibold">{fini ? t.serie : `${n} ${t.sur} 4`}</span>
            {fini && (
              <button type="button" onClick={() => setFaites([false, false, false, false])} className="ml-2 flex items-center gap-1.5 text-sm text-white/80 underline underline-offset-4 hover:text-white">
                <RotateCcw size={14} /> {t.encore}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
