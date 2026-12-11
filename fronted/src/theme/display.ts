

export default interface WeddingDisplay {

    heroContainer: string
    heroWrapper: string
    heroOverlay: string
    heroImageWrapper: string
    heroImage: string
    heroWrapperHeaderMessage: string
    heroHeaderMessage: string
    herobrideAndGroom: string
    heroAmpersand: string
    heroDate: string
    heroMessage: string

    //***********************************************//
    ////////////////// COUNTDOWN //////////////////////
    //***********************************************//

    countdownComponentContainer: string
    countdownHeaderContainer: string
    countdownBgContentContainer: string
    countdownContentContainer: string

    countdownContentTitle: string
    countdownDateContainer: string
    countdownDateContainerboxes: string
    countdownNumbers: string
    countdownNumbersLabel: string
    countdownSeparators: string

    eventContainer: string
    eventBody: string
    eventContent: string
    eventContentBg: string

    eventTitle: string
    eventGrid: string
    eventSingleGrid: string
    eventMultiGrid: string
    eventCard: string
    eventWrapperCard: string
    eventCardTitle: string
    eventCardInfo: string
    eventCardInfoRow: string
    eventCardIcon: string
    eventCardLocationName: string
    eventCardAdress: string
    eventCardButton: string
    eventCardButtonText: string

    galleryContainer: string
    galleryWrapper: string
    galleryHeader: string
    galleryHeaderTitle: string
    galleryHeaderMessage: string
    galleryCarouselContainer: string
    galleryCarousel: string
    galleryCard: string
    galleryImageContainer: string
    galleryImage: string
    galleryImageCaptionContainer: string



    //******************************************//
    ///////////////// ITINERARY /////////////////
    //*****************************************//

    itinerarySection: string
    itineraryCard: string
    itineraryCardWrapper: string
    itineraryIcon: string


    //**********************************//
    /////////////   RSVP   ///////////////
    //**********************************//

    rsvpComponentContainer: string
    rsvpHeaderContainer: string
    rsvpBgContentContainer: string
    rsvpContentContainer: string
    rsvpFormContainer: string
    rsvpFormInputContainer: string
    rsvpFormInputIconItem: string
    rsvpFormInputItem: string
    rsvpFormSelectContainer: string
    rsvpFormSubmitButtonContainer: string
    rsvpSuccessContainer: string



  //***************************************//
  ////////////// DRESS CODE /////////////////
  //***************************************//

    dressCodeContainer: string
    dressCodeBody: string
    dressCodeTitle: string

    dressCodeContent: string
    dressCodePalette: string


  //****************************************//
  ///////////////  CALENDAR   ////////////////
  //****************************************//

    calendarComponentContainer: string
    calendarHeaderContainer: string
    calendarBgContentContainer: string
    calendarContentContainer: string
    calendarContentCalendarContainer: string
    calendarContentCalendarWeekDaysContainer: string
    calendarContentCalendarDaysContainer: string
    calendarContentCalendarDaysDayContainer: string
    calendarContentCalendarDaysWeddingDayContainer: string


    calendarButtonSection: string
    calendarButton: string

  //*******************************************//
  /////////////////// GIFTS /////////////////////
  //*******************************************//

  giftsContainer: string
  giftsBody: string
  giftsImageButton: string

}


export const classic: WeddingDisplay = {


  //////////////  HERO SECTION  ////////////////

  heroContainer: `

    min-h-[100svh]
    flex flex-col
    items-center
    justify-center


  `,

  heroWrapper: `

    flex flex-col items-center
    gap-[6.11vw]
    gap-6/


  `,

  heroOverlay: `

  `,

  heroImageWrapper:`

  `,
  heroImage:`

  `,

  heroWrapperHeaderMessage: `

  `,


  heroHeaderMessage: `

    bg-red-200/

  `,

  herobrideAndGroom: `

    grid
    grid-cols-1
    text-center
    leading-[1.25]
    bg-red-200/



  `,
  heroAmpersand: `

    leading-none
    place-self-center


  `,

  heroDate: `

    bg-red-200/

    flex justify-center
    border-y/
    w-[35vw]

  `,
  heroMessage: `


    bg-red-200/
    flex/ justify-center/
    max-w-[500px]/
    w-[270px]/
    w-[68vw]



  `,





  //*******************************************//
  ///////////////////  EVENTS  //////////////////
  //*******************************************//


  eventContainer: `


    mb-[25.4vw]

    bg-red-100/
    px-[11vw]



  `,

  eventBody: `


    flex flex-col
    gap-[9vw]

  `,

  eventTitle: `


  `,

  eventContent: `

    relative
    py-[22vw]
    px-[7vw]
    place-self-center
    w-[65vw]
    rounded-full

    border border-[#8C5F27]/80
    ring-1 ring-[#8C5F27]/80 ring-offset-1 ring-offset-[#8C5F27]/50
    shadow-xl


  `,

  eventContentBg: `

    absolute inset-0
    rounded-full

    bg-[url('/textures/wedding6.jpg')]
    bg-contain bg-center

    opacity-60
    [mix-blend-mode:multiply]
    [-webkit-transform:translateZ(0)]




  `,


  eventGrid: `


    flex flex-col
    gap-[6vw]

  `,

  eventSingleGrid: `  `,


  eventMultiGrid: ` `,


  eventCard: `

    isolate

    flex flex-col
    gap-[2vw]

    items-center
    py-[1.5vw]

    bg-[#F2EDE4]
    shadow-xl
    rounded-[40px]


    border border-[#AD9C89]/50
    ring-1 ring-white/60 ring-offset-1 ring-offset-[#EBEBE7]
    shadow-[0_15px_35px_rgba(110,44,58,0.12),0_5px_15px_rgba(173,156,137,0.15)]



  `,



  eventCardInfo: ` w-[32vw] space-y-1  `,

  eventCardInfoRow: `

    flex gap-2
    items-center
    bg-green-100/

  `,

  eventCardIcon: `w-[4.3vw] h-[4.3vw] shrink-0`,

  eventCardButton: `


    p-3/
    w-[160px]
    rounded-2xl
    cursor-pointer
    transition-transform duration-700
    hover:scale-105 active:scale-95
    shadow-xl/


  `,

  eventCardButtonText: `



  `,


  //*******************************************//
  ///////////////////  GALLERY  /////////////////
  //*******************************************//


  galleryContainer: `

    mb-[25.4vw]

    flex flex-col

    items-center

  `,


  galleryHeader: `

    w-[78vw]
    flex flex-col
    gap-[6vw]

  `,


  galleryCarouselContainer: `

    overflow-hidden
    flex
    items-center
    w-full
    h-[85vw]


  `,

  galleryCarousel: `

    relative
    w-full
    h-full
    [perspective:1200px]
    [transform-style:preserve-3d]


  `,


  galleryCard: `

    absolute
    left-1/2 top-1/2
    h-fit

    rounded-2xl
    overflow-hidden
    border border-[#DAA520]/30

  `,

  galleryImageContainer: `
    relative h-[60vw] w-[55vw] overflow-hidden rounded-2xl
  `,

  galleryImage: `
    w-full h-full object-cover hover:scale-105
  `,


  galleryImageCaptionContainer: `

    p-1 text-center border-t border-[#DAA520]/10

  `,





  //*******************************************//
  /////////////////  COUNTDOWN  /////////////////
  //*******************************************//


  countdownComponentContainer: `

   mb-[25.4vw]
   flex flex-col
   items-center
   gap-[8vw]

  `,

  countdownHeaderContainer: `

    w-[78vw]
    flex flex-col
    gap-[6vw]

  `,


  countdownBgContentContainer: `

    relative
    rounded-full

    border border-[#AD9C89]/50
    ring-1 ring-white/60 ring-offset-1 ring-offset-[#EBEBE7]
    shadow-xl

    before:absolute before:inset-0
    before:bg-[url('/textures/wedding10.jpg')]
    before:bg-[size:125%] before:bg-center before:bg-no-repeat
    before:mix-blend-multiply
    before:opacity-90
    before:rounded-full

  `,

  countdownContentContainer: `

    bg-red-100/

    w-[78vw]
    py-[2vw]
    px-[3vw]/
    rounded-full



  `,


  countdownDateContainer: `


    flex  items-center justify-center
    w-full


  `,

  countdownDateContainerboxes: `

    flex flex-col items-center justify-center
    flex-1
    min-w-[40px] md:min-w-[110px]
    py-2 md:py-6
    rounded-2xl

  `,

  countdownNumbers: `

  `,

  countdownNumbersLabel: `
    flex items-center justify-center
    mt-2 md:mt-3
    text-center
  `,
  countdownSeparators: `
    flex items-center justify-center
    self-start
    pt-4 md:pt-6
    px-1
  `,

  //*******************************************//
  ////////////////////  RSVP  ///////////////////
  //*******************************************//


  rsvpComponentContainer:`

    mb-[25.4vw]

    flex flex-col
    items-center
    gap-[8vw]


  `,

  rsvpHeaderContainer: `

    w-[78vw]
    flex flex-col
    gap-[6vw]


  `,

  rsvpBgContentContainer: `


    relative

    border border-[#AD9C89]/50
    ring-1 ring-white/60 ring-offset-1 ring-offset-[#EBEBE7]
    shadow-xl

    before:absolute before:inset-0
    before:bg-[url('/textures/wedding9.jpg')]
    before:bg-[size:125%] before:bg-center before:bg-no-repeat
    before:mix-blend-multiply
    before:opacity-90


  `,

  rsvpContentContainer: `

    w-[71.2vw]
    py-[3vw]
    px-[4vw]

    rounded-2xl

    flex flex-col
    gap-[6vw]
    items-center

  `,

  rsvpFormContainer: `

    flex flex-col
    gap-[4vw]

  `,


  rsvpFormInputContainer: `

    p-[1vw]
    flex
    gap-[2vw]
    w-full

    bg-stone-100
    rounded-xl


  `,

  rsvpFormInputIconItem: `

    w-[6vw] h-[6vw]
    text-stone-600
  `,

  rsvpFormInputItem: `

    w-full
    bg-stone-100
    placeholder:text-[3.7vw]
    border border-stone-100 border-2
    focus:outline-none
    focus:border-[#A64E77]
    rounded-lg

  `,

  rsvpFormSelectContainer: `

    bg-stone-100
    p-[1.5vw]
    w-full
    text-[3.7vw]
    text-black
    rounded-xl
    focus:outline-none



  `,

  rsvpFormSubmitButtonContainer: ``,

  rsvpSuccessContainer: ``,




  //********************************************//
  ////////////////   CALENDAR   /////////////////
  //*******************************************//


  calendarComponentContainer: `

    mb-[25.4vw]
    flex flex-col
    items-center
    gap-[8vw]

  `,

  calendarHeaderContainer: `

    w-[78vw]
    flex flex-col
    gap-[6vw]

  `,

  calendarBgContentContainer: `


    relative
    rounded-2xl
    border border-[#AD9C89]/50
    ring-1 ring-white/60 ring-offset-1 ring-offset-[#EBEBE7]
    shadow-xl

    before:absolute before:inset-0
    before:bg-[url('/textures/wedding9.jpg')]
    before:bg-[size:125%] before:bg-center before:bg-no-repeat
    before:mix-blend-multiply
    before:opacity-70
    before:rounded-2xl

  `,

  calendarContentContainer: `


    w-[71.2vw]
    py-[3vw]
    px-[4vw]

    rounded-2xl

    flex flex-col
    gap-[5vw]


  `,

  calendarContentCalendarContainer: `

    isolate
    bg-white rounded-xl
    flex flex-col
    p-[2vw]

  `,

  calendarContentCalendarWeekDaysContainer: `

    grid grid-cols-7

  `,

  calendarContentCalendarDaysContainer: `
    grid grid-cols-7
  `,

  calendarContentCalendarDaysDayContainer: `

  `,

  calendarContentCalendarDaysWeddingDayContainer: `

    bg-red-300/
    shrink-0
    scale-125
    absolute/
    flex items-center justify-center

    bg-[url('/svg/heart.svg')]
    bg-[size:90%] bg-center bg-no-repeat
    animate-pulse
  `,



  calendarButtonSection: `

    text-center
    flex flex-col
    gap-3
    w-[71.2vw]
    bg-red-200/

  `,

  calendarButton: `

    w-full
    relative
    bg-[#FAFAFA]/


    border border-[#AD9C89]/50
    ring-1 ring-white/60 ring-offset-1 ring-offset-[#EBEBE7]
    shadow-[0_15px_35px_rgba(110,44,58,0.12),0_5px_15px_rgba(173,156,137,0.15)]/
    transition-all duration-300


    before:absolute before:inset-0
    before:bg-[url('/textures/wedding9.jpg')]
    before:bg-[size:100%] before:bg-center
    before:mix-blend-multiply
    before:rounded-2xl
    before:opacity-50

  `,


  //*****************************************//
  ///////////////  ITINERARY  /////////////////
  //*****************************************//


  itinerarySection: `
    space-y-4
  `,

  itineraryCard: `


    bg-red-100/
    rounded-[30px]
    w-[200px] ml-auto
    backdrop-blur-xs
    shadow-xl
    border border-black


  `,

  itineraryCardWrapper: `

    px-0
    py-2


  `,

  itineraryIcon: `
    h-[55px] w-[55px]
  `,


  //******************************************//
  ////////////////  DRESS CODE  ////////////////
  //******************************************//

  dressCodeContainer: `

    p-9
    mb-[25.4vw]/

  `,

  dressCodeBody:`

    flex flex-col
    items-center
    gap-[6.11vw]

  `,

  dressCodeTitle: `


  `,

  dressCodeContent: `

    w-[71.2vw]
    bg-stone-100/

    flex flex-col
    gap-[5vw]
    items-center

  `,

  dressCodePalette: `
    flex flex-col
    gap-[3vw]
  `,

  //*****************************************//
  ////////////////// GIFTS ////////////////////
  //*****************************************//

  giftsContainer: `

    px-[8.9vw]
    mb-[25.4vw]

  `,

  giftsBody: `

  flex flex-col
  items-center
  gap-[6.11vw]

  `,

  giftsImageButton: `

   h-20 w-20

   place-self-center

  `,

}
