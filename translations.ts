export const translations = {
  en: {
    appTitle: 'Dice Roller Deluxe',
    appSubtitle: 'Choose your die, pick a color, and roll!',
    selectDieType: 'Select Die Type',
    selectColor: 'Select Color',
    rollButton: 'Roll the Die!',
    rolling: 'Rolling...',
    rollAriaLabel: 'Roll the die',
    footerText: 'Built with React, TypeScript, and Tailwind CSS.',
  },
  da: {
    appTitle: 'Terningruller Deluxe',
    appSubtitle: 'Vælg din terning, vælg en farve, og kast!',
    selectDieType: 'Vælg Terningtype',
    selectColor: 'Vælg Farve',
    rollButton: 'Kast Terningen!',
    rolling: 'Kaster...',
    rollAriaLabel: 'Kast terningen',
    footerText: 'Bygget med React, TypeScript og Tailwind CSS.',
  },
};

export type Locale = keyof typeof translations;
export type TranslationKey = keyof typeof translations['en'];
