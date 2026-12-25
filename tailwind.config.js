/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'plouf': {
          'background': '#fdefeb',           // Fond principal (blanc chaud)
          'background-secondary': '#fcebe4', // Fond secondaire (crème rosé)
          'title': '#3F3A36',                // Titres (gris foncé chaud)
          'subtitle': '#7A6F68',             // Sous-titres (brun doux)
          'button-bg': '#E99483',            // Boutons principaux (corail)
          'button-text': '#FFFFFF',          // Texte sur boutons
          'icon': '#FFFFFF',                 // Icônes sur boutons
          'border': '#F7E1CE',               // Bordures (beige)
          'card': '#FFFFFF',                 // Cartes (blanc pur)
          'success': '#aabfad',              // Vert progression
          'inactive': '#DADADA',             // Gris inactif
          'corail-fonce': '#D9735F',         // Mot accentué dans un titre
          'etang': '#CFE0D6',                // L'eau, claire
          'etang-fonce': '#9FBFB0',          // L'eau, plus profonde
          'moutarde': '#DCC98F',             // Habitude « moutarde » de l'app
          'lavande': '#BDB4D3',              // Habitude « lavande » de l'app
          'sable': '#EBD9BD',                // Habitude « sable » de l'app
        }
      },
      fontFamily: { titre: ['Fredoka', 'ui-rounded', 'system-ui', 'sans-serif'] },
      keyframes: {
        onde: { '0%': { transform: 'scale(.55)', opacity: '0' }, '25%': { opacity: '.9' }, '100%': { transform: 'scale(1.25)', opacity: '0' } },
        flotte: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        monte: { '0%': { transform: 'translateY(40px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        saute: { '0%,100%': { transform: 'translateY(0) rotate(0)' }, '30%': { transform: 'translateY(-22px) rotate(-4deg)' }, '60%': { transform: 'translateY(0) rotate(3deg)' }, '80%': { transform: 'translateY(-8px)' } },
        eclat: { '0%': { transform: 'scale(.3)', opacity: '.9' }, '100%': { transform: 'scale(2.1)', opacity: '0' } },
      },
      animation: { onde: 'onde 5s ease-out infinite', flotte: 'flotte 6s ease-in-out infinite', monte: 'monte .9s cubic-bezier(.2,.8,.2,1) both', saute: 'saute .8s ease-in-out', eclat: 'eclat .9s ease-out both' },
      boxShadow: {
        'soft': '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -4px rgba(0, 0, 0, 0.05)',
        'soft-lg': '0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
};
