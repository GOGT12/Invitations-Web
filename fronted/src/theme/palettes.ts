
export default interface WeddingPalette {


  textMarfil: string
  textDorado: string
  textAzulGlacial: string
  textMaderaCaramelo: string
  textMadera: string


  bgDoradoOpaco: string
  bgCremaSuave: string
  bgMarfil: string
  bgLine: string

  bgPapiro: string
  bgCeramic: string
  bgMarcoDorado: string
  bgDressAndSuit: string
  bgEnvelope: string
  bgClock: string
  bgWedding: string
  bgWedding2: string
  bgWeddingClock: string


  borderDorado: string
  borderAzulGlacial: string

  c1: string
  c2: string
  c3: string
  c4: string
  c5: string
  c6: string
  c7: string
  c8: string



  heroBgBrideAndGroom: string
  heroHeaderMessage: string
  herobrideAndGroom: string
  heroAmpersand: string
  heroDate: string
  heroMessage: string


  //////////////////// COUNTDOWN //////////////////

  countdownHeaderTitleItem: string
  countdownContentTitleItem: string
  countdownTitle: string
  countdownDateNumbersItem: string
  countdownDateNumbersLabelItem: string
  countdownDateSeparetorItem: string


  ////////////////// EVENTS ////////////////////


  eventBgContainer: string
  eventTitle: string // ceremonia y recepcion
  eventBgCard: string
  eventCardWrapper: string
  eventCardTitle: string
  eventCardIcon: string
  eventCardText: string
  eventCardButton: string
  eventButtonText: string

  itineraryBgContainer: string
  itineraryBgNode: string
  itineraryBgCard: string
  itineraryTitle: string
  itinerarySubTitle: string
  itineraryLine: string
  itineraryNodeIcon: string
  itineraryCardTime: string
  itineraryCardTitle: string
  itineraryCardText: string

  //************************************//
  ///////////////// RSVP ////////////////
  //************************************//


  rsvpHeaderTitleText: string
  rsvpHeaderMessageText: string
  rsvpDeadlineText: string
  rsvpFormInputLabelText: string
  rsvpSelectSelectionText: string
  rsvpFormSubmitButtonText: string


  rsvpHeaderTitle: string
  rsvpHeaderMessage: string
  rsvpDeadline: string
  rsvpFormInputLabel: string
  rsvpFormButton: string

  //*****************************************//
  //////////////// CALENDAR //////////////////
  //*****************************************//


  calendarHeaderTitleText: string
  calendarHeaderMessageText: string
  calendarContentMonthText: string
  calendarContentCalendarWeekDaysText: string
  calendarContentCalendarDaysDayText: string
  calendarContentCalendarDaysWeddingDayText: string


  calendarButtonText: string

  //*****************************************//
  //////////////// DRESS CODE /////////////////
  //*****************************************//

  dressCodeTitle: string
  dressCodeCardTitle: string
  dressCodeContentText: string
  dressCodePaletteTitleTextColor: string
  dressCodeWarningText: string

  giftsHeaderTitle: string
  giftsHeaderMessage: string
  giftsCardBankTitle: string
  giftsCardBankLabel: string
  giftsCardBanktext: string
  giftsCardBankButton: string

  galleryTitle: string
  gallerySubtitle: string
  galleryImageText: string

  //******************************************//
  ////////////// PHOTO SHARING /////////////////
  //******************************************//

  photoSharingHeaderTitle: string






  placa1: string
  placa2: string
  placa3: string
  placa4: string
  placa5: string
  placa6: string


}

/*

PLACAAAA






*/




export const classicChampagne: WeddingPalette = {




  c4: `
    bg-[linear-gradient(100deg,#0F2F38_0%,#1A5C6A_20%,#2D8698_40%,#4AA8BA_50%,#2D8698_60%,#1A5C6A_80%,#0F2F38_100%)]
    bg-clip-text text-transparent [text-shadow:0_1px_1px_rgba(255,255,255,0.5)]

  `,


  c5: `

    bg-[linear-gradient(100deg,#8B3A4A_0%,#B76E79_20%,#E8A0B0_40%,#FFB3C6_50%,#E8A0B0_60%,#B76E79_80%,#8B3A4A_100%)]
    bg-clip-text text-transparent [text-shadow:0_1px_1px_rgba(255,255,255,0.5)]

  `,

   c6:`

    bg-[linear-gradient(100deg,#7A2E26_0%,#B94A3A_18%,#E86A56_38%,#FF8A75_50%,#FFB0A3_52%,#E86A56_62%,#B94A3A_82%,#7A2E26_100%)]
    bg-clip-text text-transparent
    [text-shadow:0_1px_1px_rgba(255,255,255,0.6),0_2px_10px_rgba(232,106,86,0.25)]
  `,

  c7:`


    bg-[linear-gradient(180deg,#4A5A4A_0%,#6B7F6B_22%,#8FA68F_40%,#C5D9C5_48%,#D4E8D4_50%,#8FA68F_60%,#5A6B5A_85%,#3E4A3E_100%)]
    bg-clip-text text-transparent
    [text-shadow:0_1px_1px_rgba(255,255,255,0.9),0_2px_10px_rgba(107,127,107,0.25)]

  `,

   c8: `

    bg-[linear-gradient(100deg,#2F3D30_0%,#4A5A4A_20%,#6B7F6B_40%,#8FA68F_50%,#6B7F6B_60%,#4A5A4A_85%,#2F3D30_100%)]
    bg-clip-text text-transparent [text-shadow:0_1px_1px_rgba(255,255,255,0.5)]

  `,

// este se ve bien  #6E2C3A rosa oscuro


  //******************************************//
  /////////////// HERO SECTION ////////////////
  //*****************************************//

  heroBgBrideAndGroom: `bg-transparent `, // ya no necesitas placa oscura, el burdeos ya contrasta con el marfil
  heroHeaderMessage: `text-[#58592E] `,
  herobrideAndGroom: `text-[#8C5F27]`, // Rojo
  heroAmpersand: `text-[#73203E]`, // Dorado
  heroDate: `text-[#73203E] border-[#8C5F27]`, // Verde
  heroMessage: `text-stone-600`, // Negro

  //***************************************//
  //////////////// EVENTS //////////////////
  //**************************************//

  eventTitle: `

    text-[#8C5F27]

  `,


  eventCardTitle: `
    text-[#8C5F27]

  `,


  eventCardIcon: `

    text-stone-600

  `,

  eventCardText: `
    text-stone-600
  `,

  eventCardButton:`

  `,

  eventButtonText: `
    text-[#8C5F27]
  `,

  //*********************************************//
  //////////////////   GALLERY   //////////////////
  //*********************************************//

  galleryTitle: `
    text-[#8C5F27]

  `,

  gallerySubtitle: `
    text-stone-600
  `,

  galleryImageText: `
    text-stone-600
  `,

  //*******************************************//
  ////////////////// COUNTDOWN //////////////////
  //******************************************//


  countdownHeaderTitleItem: `
    text-[#8C5F27]
  `,

  countdownContentTitleItem: `
    text-[#58592E]
  `,

  countdownDateNumbersItem: `
    text-[#8C5F27]
  `,

  countdownDateNumbersLabelItem: `
    text-[#73203E]
    [text-shadow:0_1px_0_rgba(255,255,255,0.8)]/
  `,

  countdownDateSeparetorItem: `
    text-[#B8860B]
  `,


  //*******************************************//
  //////////////////// RSVP /////////////////////
  //*******************************************//

  rsvpHeaderTitleText: `
    text-[#8C5F27]
  `,

  rsvpHeaderMessageText: `
    text-stone-600
  `,

  rsvpDeadlineText: `
    text-[#73203E]
  `,

  rsvpFormInputLabelText: `
    text-stone-600
  `,

  rsvpSelectSelectionText: `
    text-stone-600
  `,

  rsvpFormSubmitButtonText: `

  `,

  //****************************************//
  //////////////// CALENDAR //////////////////
  //****************************************//


  calendarHeaderTitleText: ` text-[#8C5F27] `,
  calendarHeaderMessageText: ` `,
  calendarContentMonthText: ` text-[#58592E] `,
  calendarContentCalendarWeekDaysText: ` text-[#8C5F27] `,
  calendarContentCalendarDaysDayText: ` text-stone-600 `,
  calendarContentCalendarDaysWeddingDayText: ` text-stone-600 `,


  //***************************************//
  //////////////// ITINERARY ////////////////
  //***************************************//

  itineraryBgContainer: `


  `,

  itineraryTitle: `
    text-[#8C5F27]
  `,
  itinerarySubTitle: `

    text-black

  `,


  itineraryCardTitle: `


    text-[#58592E]

  `,

  itineraryCardText: `
    text-black
  `,


  //******************************************/
  //////////////// DRESS CODE /////////////////
  //*****************************************//

  dressCodeTitle: `
    text-[#8C5F27]
  `,

  dressCodeCardTitle: `
    text-red-400
    bg-red-100
  `,

  dressCodeContentText: `
    text-stone-600
  `,

  dressCodePaletteTitleTextColor: `

    text-[#8C5F27]
  `,

  //******************************************//
  /////////////////// GIFTS ////////////////////
  //******************************************//

  giftsHeaderTitle: `
    text-[#8C5F27]

  `,

  giftsHeaderMessage: `
    text-stone-600
  `,


  //******************************************//
  //////////////// PHOTO SHARING //////////////
  //*****************************************//

  photoSharingHeaderTitle: `

    text-[#8C5F27]

  `,















  placa1: `
    bg-[linear-gradient(100deg,rgba(112,124,102,0.18)_0%,rgba(91,139,163,0.18)_30%,rgba(216,177,175,0.18)_65%,rgba(173,156,137,0.18)_100%)]
    backdrop-blur-xl
    border border-white/60

  `,

  placa2:`
    bg-[linear-gradient(100deg,rgba(112,124,102,0.26)_0%,rgba(112,124,102,0.20)_30%,rgba(138,154,130,0.20)_42%,rgba(91,139,163,0.14)_62%,rgba(216,177,175,0.12)_82%,rgba(173,156,137,0.10)_100%)]
    backdrop-blur-xl
    border border-white/60



  `,


  placa4: `

    bg-[linear-gradient(135deg,rgba(112,124,102,0.50)_0%,rgba(91,139,163,0.45)_28%,rgba(127,160,171,0.40)_48%,rgba(216,177,175,0.45)_72%,rgba(173,156,137,0.35)_100%)]
    backdrop-blur-md
    border border-white/40


  `,




















  bgClock: `


    relative overflow-hidden
    before:absolute before:inset-0
    before:bg-[url('/images/clock.jpg')]
    before:bg-[size:110%] before:bg-center before:bg-no-repeat
    before:opacity-5


  `,

  bgWeddingClock:`

    relative overflow-hidden
    before:absolute before:inset-0
    before:bg-[url('/images/weddingClock.jpg')]
    before:bg-[size:100%] before:bg-center before:bg-no-repeat
    before:mix-blend-multiply
    before:opacity-0

  `,

  bgWedding: `

    bg-[url('/textures/wedding9.jpg')]
    bg-[size:120%] bg-center

  `,

  bgWedding2: `

    fixed inset-0 -z-10
    bg-[url('/textures/wedding6.jpg')]
    bg-[size:125%]
    bg-center bg-no-repeat


  `,



  bgCremaSuave: "bg-[#FAF8F5]/30",

  bgPapiro: "bg-[url('/textures/papiro.webp')] bg-cover bg-center bg-no-repeat",

  bgCeramic: `bg-[url('/textures/ceramic.jpg')] bg-cover bg-center bg-no-repeat`,



  // Creamos una clase que unifique las dos capas en una sola propiedad de tema:
  bgMarcoDorado: `
    relative overflow-hidden
    bg-[#FAF8F5]/50
    before:absolute before:inset-0
    before:bg-[url('/images/marcoDoradoWhite.jpg')]
    before:bg-cover before:bg-center
    before:bg-no-repeat
    before:mix-blend-multiply
    before:opacity-95
  `,

  bgEnvelope: `

    relative overflow-hidden

    bg-[url('/textures/wedding17.jpg')]
    bg-[size:110%] bg-center bg-no-repeat
    absolute before:inset-0



  `,




  bgDressAndSuit: "relative overflow-hidden before:absolute before:inset-0 before:bg-[url('/images/dressAndSuit.png')] before:bg-[size:115%] before:bg-center before:bg-no-repeat before:opacity-25 before:mix-blend-multiply ",


  bgMarfil: 'bg-[#FAF8F5]',

  bgLine: `

    bg-[linear-gradient(180deg,#FFFFFF_2%,#B8860B_25%,#B8860B_50%,#B8860B_50%,#B8860B_30%,#B8860B_25%,#FFFFFF_100%)]
    text-transparent
    [text-shadow:0_1px_1px_rgba(255,255,255,0.8),0_2px_10px_rgba(167,147,112,0.3)]

  `,


}
