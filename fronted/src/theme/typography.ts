export default interface WeddingTypography {
  // 1. Tipografía base (Familias de fuentes / Fonts)
  fontHeading: string     // Ej: 'font-serif' (para nombres y títulos elegantes)
      // Ej: 'font-sans' o 'font-light' (para lectura fluida)
  fontAccent: string      // Ej: 'font-mono' o cursivas especiales

  // 2. Jerarquía de Tamaños y Pesos (h1-h4 + cuerpo)
  h1Text: string          // Nombre de los novios (ej: 'text-4xl md:text-6xl font-serif tracking-widest')
  ampersandSize: string   // El "&" central (ej: 'text-3xl md:text-5xl font-serif italic')
  h2Text: string          // Título de sección (ej: 'text-3xl md:text-5xl font-bold tracking-wide')
  h3Text: string          // Título dentro de tarjeta (ej: 'text-xl md:text-2xl font-semibold tracking-wide')
  h4Text: string          // Etiquetas pequeñas / Badges (ej: 'text-xs uppercase tracking-[0.2em] font-semibold')
  h5Text: string

  numberText: string

  iconSize: string
  iconSize2: string


  bodyPrimaryText: string   // Texto principal explicativo (ej: 'text-sm md:text-base font-light leading-relaxed')
  bodySecondarySize: string // Notas secundarias o tenues (ej: 'text-xs font-light tracking-wide')

  // 3. Botones y Elementos interactivos
  buttonTextSize: string  // Tamaños para textos de botones (ej: 'text-xs uppercase tracking-[0.15em] font-semibold')
}


export const classicTypography: WeddingTypography = {

    h1Text: 'font-["Cormorant_Garamond"]  italic font-[500] text-[3.85rem]  md:text-7xl',
    h2Text: 'font-serif italic font-semi-bold text-[2.45rem] md:text-5xl',
    h3Text: 'font-serif italic font-semi-bold text-[1.87rem] md:text-6xl',
    h4Text: 'font-serif italic text-[1.22rem]',
    h5Text: 'font-serif italic text-[0.83rem]',

    bodyPrimaryText: 'font-sans text-[1.1rem] md:text-sm',
    numberText: 'font-serif text-[2.65rem]',
    iconSize: 'w-5 h-5 shrink-0',
    iconSize2: 'w-10 h-10 shrink-0',

}
