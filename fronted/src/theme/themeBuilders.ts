import WeddingPalette from "./palettes"
import WeddingTypography from "./typography"

import { HeroSectionTheme } from "../components/HeroSection"
import { CountDownTheme } from "../components/Countdown"
import { EventTheme } from "../components/EventDetails"
import { RSVPTheme } from "../components/RSVP"
import { GalleryTheme } from "../components/Gallery"
import { DressCodeTheme } from "../components/DressCode"
import { AddToCalendarTheme } from "../components/AddToCalendar"
import { ItineraryTheme } from "../components/Itinerary"
import { GiftsTheme } from "../components/Gifts"
import { PhotoSharingTheme } from "../components/PhotoSharing"



export const heroSectionTheme = (p: WeddingPalette, t: WeddingTypography): HeroSectionTheme => ({

    containerClass: 'relative flex flex-col items-center justify-center text-center p-6 min-h-[100dvh] w-full overflow-hidden',
    imageWrapperClass: 'absolute inset-0 bg-cover bg-center ',
    imageClass: '',
    wrapperTitleClass: `${p.placa3} rounded-2xl`,

    titleClass: `flex flex-col sm:flex-row items-center justify-center gap-2 ${t.h1Text} ${p.c2} `,

    subtitleClass: `font-sans tracking-[0.35em] text-xs uppercase font-light mb-3`,

    ampersandClass: `${t.h2Text} ${p.c23}`,
    dateClass: `${t.h2Text} ${p.c11} border-t border-b border-[#DAA520]/30 py-1 px-6 my-3`,
    messageClass:  `${t.bodyPrimaryText} ${p.c13} `,
    overlayClass: `absolute inset-0 backdrop-blur-[0px]  `,

})




export const countdownTheme = (p: WeddingPalette, t: WeddingTypography): CountDownTheme => ({

    containerClass: `p-6  `,

    wrapperClass: `flex flex-col text-center relative `,

    wrapperTitleClass: `
    ${p.placa5} rounded-full
    `,

    titleClass: ` ${t.h2Text} ${p.c11} `,

    gridClass: `flex items-center justify-evenly`,

    cardClass: `flex flex-col items-center justify-center md:p-6 rounded-lg `,

    numberClass: `mb-1 tracking-tight ${t.numberText} ${p.c21}`,

    labelClass: `uppercase tracking-widest ${t.bodyPrimaryText} font-bold ${p.c25}  `,

    separatorClass:` text-2xl  `,

})



export const itineraryTheme = (p: WeddingPalette, t: WeddingTypography): ItineraryTheme => ({

    containerClass: `p-6 `,

    wrapperClass: 'max-w-2xl mx-auto',

    headerContainerClass: 'text-center mb-8 ',

    wrapperTitleClass:`${p.placa1} rounded-full mb-5`,

    titleClass: ` ${t.h2Text} ${p.c11} `,

    subtitleClass: `${t.bodyPrimaryText} ${p.c4}`,

    timelineContainerClass: 'relative pl-5 md:pl-0',

    lineClass: `absolute top-2 bottom-2 left-4 md:left-1/2 -translate-x-1/2 w-0.5  ${p.bgLine}`,

    itemsSpaceClass: 'space-y-10 ',

    itemRowClass: 'relative flex flex-col md:flex-row items-start md:items-center ',

    // Nodo central de cristal con bordes dorados
    nodeClass: `absolute left-6 md:left-1/2 -translate-x-1/2 z-10 flex items-center justify-center rounded-full shadow-xl  ${p.placa2}  `,

    nodeIconClass: ` ${p.c5} `,

    itemWrapperClass: `w-full md:w-1/2 pl-12 md:pl-0 `,

    evenItemAlignClass: 'md:pr-12 md:text-right',

    oddItemAlignClass: 'md:pl-12 md:ml-auto md:text-left ',


    // Tarjetas flotantes con efecto cristal
    cardClass: ``,

    wrapperCardClass: `${p.placa1} px-7 rounded-2xl`,

    timeBadgeClass: 'inline-flex items-center gap-2  ',

    timeIconClass: ` `,

    timeIconText: `${t.h3Text} ${p.c11} `,

    itemTitleClass: ` ${t.h4Text} ${p.c1} `,

    itemDescriptionClass: `text-xs font-sans leading-relaxed font-light ${p.textMadera}`,
})


export const rsvpTheme = (p: WeddingPalette, t: WeddingTypography): RSVPTheme => ({

    containerClass: `p-6 `,

    cardClass: `max-w-md mx-auto rounded-2xl shadow-xl `,

    wrapperCardClass: `p-6`,

    titleClass: `text-center mb-2 ${t.h3Text} ${p.c3} `,

    subtitleClass: `text-center ${t.h4Text} ${p.c4}`,

    deadlineClass: ` p-4 text-center mb-2 ${t.h4Text}  ${p.textMaderaCaramelo}`,

    formSpaceClass: `space-y-4`,

    labelClass: ` mb-1 ${t.h5Text} ${p.textMadera} `,

    inputContainerClass: `relative `,

    inputIconClass: `w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 `,

    inputClass: `w-full pl-9 pr-4 py-2.5 text-sm rounded-xl outline-none focus:border-[#C5A059] transition   `,


    selectClass: `w-full px-4 py-2.5 text-sm rounded-xl border border-stone-200 bg-white/70 outline-none focus:border-[#C5A059] transition`,

    buttonClass: `w-full py-3 rounded-xl text-xs uppercase tracking-[0.2em] font-medium transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer ${p.buttonPrimaryBg} ${p.c3} ${p.buttonPrimaryHover}`,

    successContainerClass: `text-center py-8 space-y-3 animate-fade-in`,
    successIconClass: `w-14 h-14 mx-auto ${p.iconColor}`,
    successTitleClass: `font-serif text-2xl font-semibold ${p.h2Text}`,
    successTextClass: `text-sm ${p.bodyPrimaryText}`,
})



export const eventTheme = (p: WeddingPalette, t: WeddingTypography): EventTheme => ({

    containerClass: `p-6 `,
    wrapperClass: ``,

    titleClass: `mb-12 text-center tracking-wide ${t.h2Text} ${p.textDorado}`,

    gridClass: `grid gap-10 `,
    singleGridClass: `max-w-xl mx-auto`,
    multiGridClass: `md:grid-cols-2`,

    cardClass: `flex flex-col justify-between rounded-2xl shadow-xl `,

    wrapperCard: `p-6 rounded-2xl`,

    cardTitleClass: `  text-center ${p.textAzulGlacial} ${t.h3Text}`,

    infoContainerClass: `space-y-4 mb-4`,

    infoRowClass: `flex items-center gap-3 ${t.bodyPrimaryText} ${p.textMadera}`,

    iconClass: ` ${t.iconSize} ${p.textDorado}`,

    locationNameClass: ``,

    addressClass: `text-xs text-stone-500 font-light mt-0.5`,

    buttonClass: `w-full py-3 px-4 rounded-xl uppercase transition-all shadow-sm flex items-center justify-center gap-2 border ${t.bodyPrimaryText} ${p.bgDoradoOpaco} ${p.textMarfil} `

})



export const galleryTheme = (p: WeddingPalette, t: WeddingTypography): GalleryTheme => ({

  // Contenedor general de la sección
  containerClass: "w-full py-12 px-4 md:px-8",
  wrapperClass: "max-w-5xl mx-auto flex flex-col items-center",

  // Cabecera (Títulos y subtítulos con estilo editorial)
  headerContainerClass: "text-center mb-8 space-y-2",
  titleClass: "font-serif text-3xl md:text-4xl text-[#6F4E37] tracking-wide",
  subtitleClass: "font-sans text-sm md:text-base text-[#6F4E37]/70 italic tracking-wider",

  // Contenedor principal del carrusel (activa la perspectiva 3D)
  carouselContainerClass: "w-full min-h-[480px] md:min-h-[520px] flex items-center justify-center relative my-4",

  // Pista del carrusel (mantiene el espacio y alineación)
  carouselTrackClass: "relative w-full max-w-sm md:max-w-md h-[420px] md:h-[460px] flex items-center justify-center",

  // Tarjeta base (ancho fijo responsivo para que luzca el efecto 3D)
  cardClass: "w-[260px] sm:w-[300px] h-full absolute transition-all duration-700 ease-out select-none",

  // Estilo interno de la tarjeta flotante (Textura de papel, bordes dorados y sombra profunda)
  wrapperCardClass: "bg-[#FAF8F5]/95 backdrop-blur-md rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(111,78,55,0.2)] border border-[#DAA520]/30 flex flex-col transition-all duration-500",

  // Contenedor de la foto dentro de la tarjeta
  imageContainerClass: "w-full h-[320px] sm:h-[360px] overflow-hidden relative",

  // Imagen con zoom sutil al pasar el cursor
  imageClass: "w-full h-full object-cover transition-transform duration-700 hover:scale-105",

  // Pie de foto (caption) elegante y centrado
  captionContainerClass: "p-3 bg-[#FAF8F5] text-center border-t border-[#DAA520]/10",
  captionClass: "font-serif text-xs md:text-sm text-[#6F4E37] italic",

  // Botones de flecha laterales (Estilo joya flotante)
  arrowButtonClass: `hover:bg-[#FAF8F5]  p-1 rounded-full shadow-xl  bakdrop-blur-xl transition-all duration-300 hover:scale-110 flex items-center justify-center cursor-pointer`,
})


export const dressCodeTheme = (p: WeddingPalette, t: WeddingTypography): DressCodeTheme => ({

    containerClass: `p-4  `,
    wrapperClass: `max-w-xl mx-auto text-center`,

    titleClass: ` ${t.h2Text} mb-4 `,

    cardClass: ` rounded-2xl shadow-xl `,
    wrapperCardClass: ` relative z-10 p-8 `,


    iconContainerClass: `p-3  `,
    iconClass: `${t.iconSize}`,

    badgeClass: `${t.h4Text} inline-block uppercase tracking-[0.2em] mb-5 `,

    textClass: ` leading-relaxed mb-6 ${t.bodyPrimaryText}`,

    paletteContainerClass: `mb-6`,

    paletteTitleClass: ` ${t.h5Text} uppercase mb-4`,

    paletteListClass: `flex justify-center gap-3`,
    colorCircleClass: `w-8 h-8 rounded-full shadow-sm border border-stone-300`,

    warningContainerClass: `flex items-center justify-center py-2.5 px-4 rounded-xl shadow-xl bg-yellow-100/20  ${t.bodyPrimaryText}`,

    warningIconClass: `w-4 h-4 shrink-0 text-[#C5A059]`,
    warningTextClass: `font-sans tracking-wide`

})



export const addToCalendarTheme = (p: WeddingPalette, t: WeddingTypography): AddToCalendarTheme => ({


    containerClass: " p-6  ",

    wrapperClass: "",

    // Tarjeta de papel marfil con textura y borde dorado
    calendarCardClass: `relative w-full rounded-2xl shadow-xl`,
    wrapperCalendarCardClass: `relative z-10 p-2 rounded-2xl   `,

    headerMonthClass: `text-center mb-6 border-b border-[#DAA520]/20 ${t.h4Text}  `,

    gridWeekDaysClass: `grid grid-cols-7 text-center mb-2  `,

    gridHeaderClass: ` uppercase  ${t.h5Text}`,

    gridDaysClass: `grid grid-cols-7  `,
    // Celda de día normal
    dayCellClass: `w-6 h-6 flex items-center justify-center rounded-full hover:bg-[#DAA520]/10 ${t.bodyPrimaryText} `,

    // Día de la boda RESALTADO (Círculo brillante con resplandor)
    activeWeddingDayClass: "w-8 h-8 flex items-center justify-center bg-gradient-to-r from-[#E5884B] to-[#D97736] shadow-[0_0_12px_rgba(229,136,75,0.6)] animate-pulse scale-110 rounded-full",

    // Botón joya de acción
    buttonClass: `flex-1 inline-flex items-center justify-center px-4 py-3 hover:bg-[#FAF8F5]/80  border border-[#DAA520]/40 rounded-xl shadow-xl text-xs uppercase tracking-wider transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer  `,


})








export const giftsTheme = (p: WeddingPalette , t: WeddingTypography): GiftsTheme => ({

    containerClass: `py-20 px-6 ${p.cremaSuave}`,
    wrapperClass: 'max-w-2xl mx-auto text-center',

    iconContainerClass: '',
    iconClass: 'w-6 h-6 text-[#C5A059]',

    titleClass: `${t.h2Text}`,

    subtitleClass: `${t.h4Text}`,

    messageClass: `${t.bodyPrimaryText}`,

    gridContainerClass: `
        fixed inset-0 z-50 flex items-center justify-center
        p-4 bg-black/20 backdrop-blur-sm animate-fadeIn
        `,



    // Tarjeta de datos bancarios con efecto cristal
    bankCardClass: `
        flex flex-col justify-center
        items-center  p-4 rounded-2xl shadow-xl
        border relative
    `,

    xButtonClass: `
        top-3 right-3 absolute
        w-7 h-7
        rounded-full
        bg-[#FAF8F5]/90 backdrop-blur-sm
        border border-[#DAA520]/40
        text-[#6F4E37]
        flex items-center justify-center
        text-sm font-sans font-light
        shadow-sm
        active:scale-95 transition-all duration-200
        cursor-pointer select-none
    `,



    bankHeaderClass: 'flex items-center gap-2 mb-4 ',
    bankIconClass: '',
    bankTitleClass: `${t.h3Text}`,

    bankContentGridClass: `flex flex-col gap-6 items-center`,
    bankInfoListClass: `space-y-2 ${t.bodyPrimaryText}`,
    bankInfoLabelClass: `${t.h5Text} `,

    qrContainerClass: '',
    qrImageClass: 'w-32 h-32 object-contain rounded-lg mb-2',
    qrCaptionClass: 'text-[10px] text-stone-500 font-medium tracking-wider uppercase',

    // Botón principal de copiar datos bancarios
    buttonClass: 'mt-6 w-full py-3 px-4 rounded-xl text-xs uppercase tracking-[0.2em] font-semibold transition flex items-center justify-center gap-2 bg-[#5C4033] text-amber-50 hover:bg-[#432F25] shadow-sm border border-amber-200/20 cursor-pointer',

    secondaryOptionsContainerClass: 'flex flex-col sm:flex-row gap-4 justify-center',

    // Caja de Lluvia de Sobres (cristal sutil)
    envelopeBoxClass: 'flex-1 p-5 rounded-xl border border-[#E5DFD5] bg-white/40 backdrop-blur-md text-center shadow-sm',
    envelopeIconClass: 'w-5 h-5 mx-auto text-[#C5A059] mb-1.5',
    envelopeTitleClass: 'text-xs font-semibold uppercase tracking-[0.15em] text-[#5C4033]',
    envelopeTextClass: 'text-xs text-stone-500 font-light mt-1',

    // Caja de tienda externa (cristal sutil interactivo)
    externalRegistryBoxClass: 'flex-1 p-5 rounded-xl border border-[#E5DFD5] bg-white/40 backdrop-blur-md hover:bg-white/70 transition text-center flex flex-col justify-center items-center shadow-sm cursor-pointer',
    externalRegistryTitleClass: 'text-xs font-semibold uppercase tracking-[0.15em] text-[#5C4033]',
    externalRegistryTextClass: 'text-xs text-stone-500 font-light mt-1',
    externalRegistryIconClass: 'w-3.5 h-3.5 text-[#C5A059]',

    imigeClass: ` ${p.bgEnvelope} w-full aspect-[4/3] shadow-xl rounded-xl cursor-pointer
        animate-subtle-bounce
        transition-transform duration-200 active:scale-95 select-none
    `,

    wrapperImageClass: ` flex items-center justify-center absolute inset-0
        bg-[linear-gradient(145deg,_rgba(204,150,138,0.3)_10%,_transparent_65%)]
        animate-[pulse_3s_ease-in-out_infinite]
    `,
})

export const photoSharingTheme = (p: WeddingPalette): PhotoSharingTheme => ({

    containerClass: `py-20 px-6 `,
    wrapperClass: 'max-w-xl mx-auto text-center',

    iconContainerClass: 'p-3.5 rounded-full bg-[#E5DFD5]/50 text-[#5C4033] shadow-sm',
    iconClass: '',

    titleClass: 'font-serif italic text-3xl md:text-5xl text-[#5C4033] mb-2 font-bold tracking-wide',
    subtitleClass: 'text-sm font-sans font-medium text-stone-600 mb-2 tracking-wide',
    descriptionClass: 'text-sm font-sans text-stone-600 font-light leading-relaxed mb-8 max-w-md mx-auto',

    // Tarjeta con efecto cristal
    cardClass: 'p-6 md:p-8 rounded-2xl bg-white/50 backdrop-blur-md border border-t-white/80 border-l-white/60 border-r-white/30 border-b-white/20 shadow-xl shadow-stone-900/10 space-y-5',

    // Botón principal de subir al álbum
    buttonAlbumClass: 'w-full py-3.5 px-4 rounded-xl text-xs uppercase tracking-[0.2em] font-semibold transition flex items-center justify-center gap-2 bg-[#5C4033] text-amber-50 hover:bg-[#432F25] shadow-sm border border-amber-200/20 cursor-pointer',
    albumHelperTextClass: 'text-[11px] text-stone-500 font-light mt-2',

    // Divisor
    dividerContainerClass: 'flex items-center gap-4 my-3',
    dividerLineClass: 'flex-1 h-px bg-[#E5DFD5]',
    dividerTextClass: 'text-xs uppercase tracking-[0.15em] text-[#C5A059] font-medium',

    // Hashtag de Instagram
    instagramWrapperClass: 'text-center',
    instagramLabelClass: 'text-xs font-semibold uppercase tracking-[0.15em] text-[#5C4033] mb-3',
    instagramBadgeClass: 'inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/70 backdrop-blur-sm border border-[#E5DFD5] text-[#5C4033] font-mono text-sm md:text-base font-semibold tracking-wide shadow-xs',
    instagramIconClass: 'w-4 h-4 text-[#C5A059]',
})

/*


*/
