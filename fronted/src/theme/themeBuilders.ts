import WeddingPalette from "./palettes"
import WeddingTypography from "./typography"
import WeddingDisplay from "./display"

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



//////////////// HERO SECTION //////////////////

export const heroSectionTheme = (p: WeddingPalette, t: WeddingTypography, d: WeddingDisplay): HeroSectionTheme => ({

    heroContainer: `${d.heroContainer} `,

    containerWrapper: `${d.heroWrapper}`,

    overlayClass: `${d.heroOverlay} `,

    imageWrapperClass: `${d.heroImageWrapper}`,

    imageClass: `${d.heroImage}`,

    wrapperTitleClass: ` ${d.heroWrapperHeaderMessage} ${p.heroBgBrideAndGroom}`,

    subtitleClass: `${d.heroHeaderMessage} ${t.heroHeaderMessage} ${p.heroHeaderMessage}  `,

    titleClass: ` ${d.herobrideAndGroom} ${t.herobrideAndGroom} ${p.herobrideAndGroom} `,

    ampersandClass: ` ${d.heroAmpersand} ${t.heroAmpersand} ${p.heroAmpersand} `,

    dateClass: `${d.heroDate} ${t.heroDate} ${p.heroDate}  `,

    messageClass:  ` ${d.heroMessage} ${t.heroMessage} ${p.heroMessage} `,


})

/////////////////// EVENTS //////////////////////

export const eventTheme = (p: WeddingPalette, t: WeddingTypography, d: WeddingDisplay): EventTheme => ({

    containerClass: ` ${d.eventContainer} ${p.eventBgContainer}    `,

    bodyClass: ` ${d.eventBody}`,

    contentClass: ` ${d.eventContent}  `,

    contentBgClass: ` ${d.eventContentBg}`,

    titleClass: ` ${d.eventTitle} ${t.eventTitle} ${p.eventTitle}  `,

    gridClass: ` ${d.eventGrid} `,

    singleGridClass: ` ${d.eventSingleGrid} `,
    multiGridClass: ` ${d.eventMultiGrid}  `,

    cardClass: ` ${d.eventCard} ${p.eventBgCard}  `,


    cardTitleClass: ` ${d.eventCardTitle} ${t.eventCardTitle} ${p.eventCardTitle}  `,

    infoContainerClass: `${d.eventCardInfo}  `,

    infoRowClass: ` ${d.eventCardInfoRow} ${t.eventCardInfo} ${p.eventCardText}`,

    iconClass: ` ${d.eventCardIcon} ${p.eventCardIcon}`,

    locationNameClass: `${d.eventCardLocationName}`,

    addressClass: `${d.eventCardAdress}`,

    buttonClass: ` ${d.eventCardButton} ${t.eventCardButton} ${p.eventCardButton}   `,
    buttonText: ` ${d.eventCardButtonText} ${t.eventCardButtonText} ${p.eventButtonText} `
})

/////////////////// GALERRY ////////////////////

export const galleryTheme = (p: WeddingPalette, t: WeddingTypography, d: WeddingDisplay): GalleryTheme => ({

  // Contenedor general de la sección
  containerClass: `${d.galleryContainer}`,

  wrapperClass: ` ${d.galleryWrapper} `,

  // Cabecera (Títulos y subtítulos con estilo editorial)
  headerContainerClass: ` ${d.galleryHeader}  `,

  titleClass: `${d.galleryHeaderTitle} ${t.galleryTitle} ${p.galleryTitle}`,

  subtitleClass: `${d.galleryHeaderMessage} ${t.gallerySubtitle} ${p.gallerySubtitle} `,

  // Contenedor principal del carrusel (activa la perspectiva 3D)
  carouselContainerClass: `${d.galleryCarouselContainer} `,

  // Pista del carrusel (mantiene el espacio y alineación)
  carouselTrackClass: ` ${d.galleryCarousel}`,

  // Tarjeta base (ancho fijo responsivo para que luzca el efecto 3D)
  cardClass: ` ${d.galleryCard}`,




  // Contenedor de la foto dentro de la tarjeta
  imageContainerClass: ` ${d.galleryImageContainer} `,


  // Imagen con zoom sutil al pasar el cursor
  imageClass: ` ${d.galleryImage} `,





  // Pie de foto (caption) elegante y centrado
  captionContainerClass: ` ${d.galleryImageCaptionContainer} `,

  captionClass: ` ${t.galleryImageText} ${p.galleryImageText}  `,


  // Botones de flecha laterales (Estilo joya flotante)
  arrowButtonClass: `
    z-30
    absolute
    hover:bg-[#FAF8F5]  p-2 rounded-full shadow-xl  bakdrop-blur-xl
    `,
})

//--------------------------------------------//
////////////////// COUNTDOWN ///////////////////
//--------------------------------------------//

export const countdownTheme = (p: WeddingPalette, t: WeddingTypography, d: WeddingDisplay): CountDownTheme => ({

    componentContainer: `${d.countdownComponentContainer} `,

    headerContainer: ` ${d.countdownHeaderContainer}  `,


    headerTitleItem: ` ${t.countdownHeaderTitleItem} ${p.countdownHeaderTitleItem} `,

    bgContentContainer: `${d.countdownBgContentContainer} `,


    contentContainer: ` ${d.countdownContentContainer} `,

    contentTitleItem: `  ${t.countdownContentTitleItem} ${p.countdownContentTitleItem} `,


    contentDateContainer: ` ${d.countdownDateContainer} `,

    contentDateContainerboxes: ` ${d.countdownDateContainerboxes} `,

    contentDateNumbersItem: `  ${t.countdownDateNumbersItem} ${p.countdownDateNumbersItem} ]`,

    contentDateNumbersLabelItem: ` ${t.countdownDateNumbersLabelItem} ${p.countdownDateNumbersLabelItem} `,

    contentDateSeparetorItem:` ${t.countdownDateSeparetorItem}   `,

})

//--------------------------------------------//
///////////////////// RSVP /////////////////////
//--------------------------------------------//


export const rsvpTheme = (p: WeddingPalette, t: WeddingTypography, d: WeddingDisplay): RSVPTheme => ({

    componentContainer: ` ${d.rsvpComponentContainer} `,

    headerContainer: ` ${d.rsvpHeaderContainer}` ,

    headerTitleText: ` ${t.rsvpHeaderTitleText} ${p.rsvpHeaderTitleText} `,

    headerMessageText: `${t.rsvpHeaderMessageText} ${p.rsvpHeaderMessageText} `,

    bgContentContainer: ` ${d.rsvpBgContentContainer}  `,

    contentContainer: ` ${d.rsvpContentContainer}  `,

    formContainer: ` ${d.rsvpFormContainer} `,

    formInputLabelText: ` ${t.rsvpFormInputLabelText} ${p.rsvpFormInputLabelText} `,

    formInputContainer: ` ${d.rsvpFormInputContainer} `,

    formInputIconItem: ` ${d.rsvpFormInputIconItem} `,

    formInputItem: ` ${d.rsvpFormInputItem} `,

    formSelectContainer: ` ${d.rsvpFormSelectContainer} `,

    formSelectSelectionText: ` ${t.rsvpSelectSelectionText} ${p.rsvpSelectSelectionText} `,

    formSubmitButtonContainer: ` ${d.rsvpFormSubmitButtonContainer}`,

    formSubmitButtonText: ` ${t.rsvpFormSubmitButtonText} ${p.rsvpFormSubmitButtonText} `,

    deadlineText: ` ${t.rsvpDeadlineText} ${p.rsvpDeadlineText } `,

    successContainer: ` ${d.rsvpSuccessContainer} `,





})


//**************************************************//
/////////////////  ADD TO CALENDAR  //////////////////
//************************************************ *//


export const addToCalendarTheme = (p: WeddingPalette, t: WeddingTypography, d: WeddingDisplay): AddToCalendarTheme => ({


    componentContainer: ` ${d.calendarComponentContainer} `,
    headerContainer: ` ${d.calendarHeaderContainer} `,
    bgContentContainer: ` ${d.calendarBgContentContainer} `,
    contentContainer: ` ${d.calendarContentContainer} `,
    contentCalendarContainer: ` ${d.calendarContentCalendarContainer} `,
    contentCalendarWeekDaysContainer: ` ${d.calendarContentCalendarWeekDaysContainer} `,
    contentCalendarDaysContainer: ` ${d.calendarContentCalendarDaysContainer} `,
    contentCalendarDaysDayContainer: ` ${d.calendarContentCalendarDaysDayContainer} `,
    contentCalendarDaysWeddingDayContainer: ` ${d.calendarContentCalendarDaysWeddingDayContainer}`,


    headerTitleText: ` ${t.calendarHeaderTitleText} ${p.calendarHeaderTitleText} `,
    headerMessageText: ` ${t.calendarHeaderMessageText} ${p.calendarHeaderMessageText} `,
    contentMonthText: ` ${t.calendarContentMonthText} ${p.calendarContentMonthText}`,
    contentCalendarWeekDaysText: ` ${t.calendarContentCalendarWeekDaysText} ${p.calendarContentCalendarWeekDaysText} `,
    contentCalendarDaysDayText: ` ${t.calendarContentCalendarDaysDayText} ${p.calendarContentCalendarDaysDayText} `,
    contentCalendarDaysWeddingDayText: ` ${t.calendarContentCalendarDaysWeddingDayText} ${p.calendarContentCalendarDaysWeddingDayText}`,



    // Día de la boda RESALTADO (Círculo brillante con resplandor)
    activeWeddingDayClass: `w-10  h-10  flex items-center justify-center     ${p.calendarActiveDay}`,

    buttonSection: ` ${d.calendarButtonSection} `,

    // Botón joya de acción
    buttonClass: `${d.calendarButton} flex-1 inline-flex items-center justify-center px-4 py-3  border border-[#DAA520]/40 rounded-xl shadow-xl text-xs uppercase tracking-wider   `,


})

export const itineraryTheme = (p: WeddingPalette, t: WeddingTypography, d: WeddingDisplay): ItineraryTheme => ({


    containerClass: `pt-6 px-6 ${p.itineraryBgContainer} mb-[50px]
     `,

    wrapperClass: ` ${p.c1}`,

    headerContainerClass: 'text-center mb-4 ',

    wrapperTitleClass:` rounded-full mb-3 `,

    titleClass: ` ${t.itineraryTitle} ${p.itineraryTitle}  `,

    subtitleClass: `${t.itinerarySubtitle} ${p.itinerarySubTitle} `,

    timelineContainerClass: 'relative pl-3 md:pl-0 ',

    lineClass: `absolute top-2 bottom-2 left-4 md:left-1/2 -translate-x-1/2 w-0.5  ${p.bgLine}`,

    itemsSpaceClass: ` ${d.itinerarySection}`,

    itemRowClass: ' relative flex flex-col items-center justify-center md:flex-row  md:items-center  ',

    // Nodo central de cristal con bordes dorados
    nodeClass:` absolute left-[65px] md:left-1/2 -translate-x-1/2 z-10 flex items-center justify-center       `,

    nodeIconClass: ` ${d.itineraryIcon}  `,

    itemWrapperClass: ` w-full md:w-1/2 pl-12 md:pl-0  `,

    evenItemAlignClass: 'md:pr-12 md:text-right',

    oddItemAlignClass: 'md:pl-12 md:ml-auto md:text-left ',



    // Tarjetas flotantes con efecto cristal
    cardClass: `${d.itineraryCard} ${p.itineraryBgCard}  `,

    wrapperCardClass: ` ${d.itineraryCardWrapper}`,

    timeBadgeClass: ` ${t.itineraryCardTitle}  `,

    timeIconClass: ` `,

    timeIconText: `${t.itineraryCardTime} ${p.itineraryCardTitle} `,

    itemTitleClass: ` ${t.itineraryCardTitle} ${p.itineraryCardText} `,

    itemDescriptionClass: `text-xs font-sans leading-relaxed font-light ${p.textMadera}`,


})



//********************************************//
////////////////// DRESS CODE //////////////////
//********************************************//

export const dressCodeTheme = (p: WeddingPalette, t: WeddingTypography, d: WeddingDisplay): DressCodeTheme => ({

    containerClass: `${d.dressCodeContainer} `,

    body: ` ${d.dressCodeBody} `,

    titleClass: ` ${d.dressCodeTitle} ${t.dressCodeHeaderTitle} ${p.dressCodeTitle} `,

    content: ` ${d.dressCodeContent} ${t.dressCodeContentText} ${p.dressCodeContentText} `,


    iconContainerClass: `  `,

    iconClass: `${t.iconSize}`,

    badgeClass: `  ${p.dressCodeCardTitle}`,

    textClass: ` ${t.dressCodeContentText} ${p.dressCodeCardText}`,



    paletteContainerClass: ` ${d.dressCodePalette} `,

    paletteTitleClass: `  ${t.dressCodePaletteTitle} ${p.dressCodePaletteTitleTextColor} `,

    paletteListClass: `flex justify-center gap-3`,
    colorCircleClass: `w-6 h-6 rounded-full  border border-stone-300`,


    warningContainerClass: `flex items-center justify-center py-2.5 px-4 rounded-xl shadow-xl bg-yellow-100/20  ${t.bodyPrimaryText}`,

    warningIconClass: `w-4 h-4 shrink-0 text-[#C5A059]`,
    warningTextClass: ` ${t.dressCodeCardWarningText}`

})


//---------------------------------------------//
/////////////////// GIFTS ///////////////////////
//---------------------------------------------//

export const giftsTheme = (p: WeddingPalette , t: WeddingTypography, d: WeddingDisplay): GiftsTheme => ({

    containerClass: `${d.giftsContainer} `,

    body: ` ${d.giftsBody}`,

    iconContainerClass: '',
    iconClass: '',

    titleClass: ` ${t.giftsHeaderTitle} ${p.giftsHeaderTitle} `,


    messageClass: ` ${p.giftsHeaderMessage} ${t.giftsHeaderMessage}`,

    gridContainerClass: `
        fixed inset-0 z-50 flex items-center justify-center
        p-4 bg-black/20 backdrop-blur-sm animate-fadeIn
        `,



    // Tarjeta de datos bancarios con efecto cristal
    bankCardClass: ` bg-red-400
        flex flex-col justify-center
        items-center  p-6 rounded-2xl shadow-xl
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



    bankHeaderClass: 'flex items-center gap-1 mb-0 ',
    bankIconClass: '',
    bankTitleClass: `${t.h4Text}`,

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


    imageContainer: ``,

    giftsImage: `${d.giftsImageButton}`,

})







export const photoSharingTheme = (p: WeddingPalette, t: WeddingTypography, d: WeddingDisplay): PhotoSharingTheme => ({

    containerClass: `py-2 px-9 mb-[50px] `,
    wrapperClass: 'max-w-xl mx-auto text-center',

    titleClass: ` ${t.photoSharingHeaderTitle} ${p.photoSharingHeaderTitle} `,

    subtitleClass: 'text-sm font-sans font-medium text-stone-600 mb-2 tracking-wide',


    photoSharingHeaderMessage: ` ${t.photoSharingHeaderMessage}`,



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
