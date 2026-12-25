import plouff from '../assets/image/plouff.webp';
import Boutiques from './Boutiques';

interface FrenchSectionProps {
  lang: 'en' | 'fr';
}

// La fin de la page : l'étang, Plouff qui sort la tête de l'eau, et les deux boutiques.
// Pas de « des milliers d'utilisateurs » : on n'écrit que ce qui est vrai.
export default function FrenchSection({ lang }: FrenchSectionProps) {
  const t = lang === 'fr'
    ? { titre: 'Prêt à faire plouf ?', texte: 'Commence petit, reste régulier. Plouff fait le reste du chemin avec toi.' }
    : { titre: 'Ready to dive in?', texte: 'Start small, stay regular. Plouff walks the rest of the way with you.' };

  return (
    <section className="relative overflow-hidden bg-plouf-etang px-5 sm:px-6 pt-20 md:pt-28">
      <svg className="absolute inset-x-0 -top-px w-full h-10 md:h-16 text-white" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d="M0 0h1440v28c-180 44-360 44-540 14S540-8 360 22 120 66 0 40z" />
      </svg>
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <h2 className="font-titre font-semibold text-plouf-title tracking-tight text-5xl md:text-7xl [text-wrap:balance]">{t.titre}</h2>
        <p className="mt-5 text-lg md:text-xl text-plouf-title/75">{t.texte}</p>
        <div className="mt-9">
          <Boutiques lang={lang} centre />
        </div>
      </div>

      <div className="relative mx-auto mt-14 h-[230px] md:h-[320px] max-w-3xl">
        {[0, 3, 6].map((d) => (
          <span key={d} className="absolute left-1/2 bottom-[-30%] w-[520px] h-[520px] -ml-[260px] rounded-full border-2 border-white/70 animate-onde" style={{ animationDelay: `${d}s` }} aria-hidden="true" />
        ))}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-[-16%] w-[300px] md:w-[400px]"><img src={plouff} alt="" width={760} height={745} loading="lazy" className="block w-full h-auto animate-flotte" /></div>
      </div>
      {/* l'eau, sur toute la largeur, devant Plouff */}
      <div className="absolute inset-x-0 bottom-0 h-16 md:h-24 bg-plouf-etang-fonce" aria-hidden="true" />
      <div className="absolute left-1/2 -translate-x-1/2 bottom-10 md:bottom-16 w-[160%] md:w-[120%] h-16 rounded-[50%] bg-plouf-etang-fonce" aria-hidden="true" />
    </section>
  );
}
