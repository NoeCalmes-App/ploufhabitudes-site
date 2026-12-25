import routine from '../assets/image/art-routine.webp';
import soin from '../assets/image/art-soin.webp';
import progres from '../assets/image/art-progres.webp';

interface FeaturesProps {
  lang: 'en' | 'fr';
}

// Trois panneaux, un par écran de l'application. Chacun a sa teinte, prise dans les couleurs des habitudes,
// et son téléphone posé en bas du panneau.
export default function Features({ lang }: FeaturesProps) {
  const t = lang === 'fr'
    ? [
        { titre: 'Une routine à ta mesure', texte: "Tes habitudes, tes jours, l'heure du rappel. Ta routine, tes règles.", alt: "L'écran « Ajouter une habitude »" },
        { titre: 'Un moment pour toi', texte: 'Respire avec Plouff, lis la pensée du jour. On avance doucement, ensemble.', alt: "L'écran « Plouff & toi », avec l'exercice de respiration" },
        { titre: 'Ta série qui grandit', texte: 'Tes séries, ton taux de réussite, ton évolution. Tu vois le chemin parcouru.', alt: "L'écran des statistiques" },
      ]
    : [
        { titre: 'A routine that fits you', texte: 'Your habits, your days, your reminder time. Your routine, your rules.', alt: 'The “Add a habit” screen' },
        { titre: 'A moment for yourself', texte: 'Breathe with Plouff, read the thought of the day. Gently, together.', alt: 'The “Plouff & you” screen, with the breathing exercise' },
        { titre: 'A streak that grows', texte: 'Your streaks, your success rate, your progress. See how far you have come.', alt: 'The statistics screen' },
      ];
  const panneaux = [
    { img: routine, fond: 'bg-[#EFEAF6]', cls: 'w-[78%] sm:w-[60%] lg:w-[86%] -bottom-[34%] sm:-bottom-[30%] lg:-bottom-[38%]' },
    { img: soin, fond: 'bg-[#E4EEE7]', cls: 'w-[84%] sm:w-[62%] lg:w-[92%] -bottom-[30%] sm:-bottom-[32%] lg:-bottom-[30%]' },
    { img: progres, fond: 'bg-[#F6EFD9]', cls: 'w-[88%] sm:w-[64%] lg:w-[96%] -bottom-[30%] sm:-bottom-[32%] lg:-bottom-[34%]' },
  ];

  return (
    <section className="bg-white px-5 sm:px-6 pb-16 lg:pb-28">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
        {t.map((p, i) => (
          <article key={p.titre} className={`relative overflow-hidden rounded-[2rem] ${panneaux[i].fond} h-[500px] sm:h-[640px] lg:h-[600px] text-center lg:text-left`}>
            <div className="relative z-10 p-7 lg:p-8">
              <h3 className="font-titre font-semibold text-plouf-title text-[1.7rem] leading-tight">{p.titre}</h3>
              <p className="mt-3 text-plouf-subtitle leading-relaxed">{p.texte}</p>
            </div>
            <img
              src={panneaux[i].img}
              alt={p.alt}
              loading="lazy"
              className={`absolute left-1/2 -translate-x-1/2 max-w-none drop-shadow-[0_30px_40px_rgba(63,58,54,0.16)] ${panneaux[i].cls}`}
            />
          </article>
        ))}
      </div>
    </section>
  );
}
