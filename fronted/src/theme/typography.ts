export default interface WeddingTypography {


    heroHeaderMessage: string
    herobrideAndGroom: string
    heroAmpersand: string
    heroDate: string
    heroMessage: string


    countdownHeaderTitleItem: string
    countdownContentTitleItem: string
    countdownTitle: string
    countdownDateNumbersItem: string
    countdownDateNumbersLabelItem: string
    countdownDateSeparetorItem: string


    eventTitle: string
    eventCardTitle: string
    eventCardInfo: string
    eventCardInfoRow: string
    eventCardButton: string
    eventCardButtonText: string

    itineraryTitle: string
    itinerarySubtitle: string
    itineraryCardTime: string
    itineraryCardTitle: string

    galleryTitle: string
    gallerySubtitle: string
    galleryImageText: string

    //******************************************//
    ///////////////// RSVP ///////////////////////
    //******************************************//



    rsvpHeaderTitleText: string
    rsvpHeaderMessageText: string
    rsvpDeadlineText: string
    rsvpFormInputLabelText: string
    rsvpSelectSelectionText: string
    rsvpFormSubmitButtonText: string


    //*******************************************//
    ////////////////// CALENDAR ///////////////////
    //*******************************************//

    calendarHeaderTitleText: string
    calendarHeaderMessageText: string
    calendarContentMonthText: string
    calendarContentCalendarWeekDaysText: string
    calendarContentCalendarDaysDayText: string
    calendarContentCalendarDaysWeddingDayText: string

    //********************************************//
    ///////////////// DRESS CODE //////////////////
    //********************************************//

    dressCodeHeaderTitle: string
    dressCodeContentText: string
    dressCodeCardWarningText: string

    dressCodePaletteContainer: string
    dressCodePaletteTitle: string


    giftsHeaderTitle: string
    giftsHeaderMessage: string

    //////////// PHOTO SHARING /////////////

    photoSharingHeaderTitle: string
    photoSharingHeaderMessage: string






}


export const classicTypography: WeddingTypography = {


  //////////////// HERO SECTION //////////////////

  heroHeaderMessage: `


    tracking-[0.25em]
    text-[clamp(12px,3.5vw,16px)]/
    text-[18px]/
    text-[4.55vw]
    sm:text-[25px]/
    sm:text-[2.9vw]


  `,

  herobrideAndGroom: `

    font-["Cormorant_Garamond"] italic font-medium
    tracking-[-0.020em]
    text-[clamp(58px,18.2vw,105px)]/
    text-[72px]/
    text-[18.3vw]
    sm:text-[100px]/
    sm:text-[11.74vw]

  `,

  heroAmpersand: `


    italic font-light
    text-[clamp(30px,10.4vw,52px)]/
    text-[36px]/
    text-[9.2vw]
    sm:text-[50px]/
    sm:text-[5.87vw]

    font-medium


  `,

  heroDate: `

    font-["Cormorant_Garamond"]
    tracking-[0.12em]
    text-[clamp(22px,6.6vw,35px)]/
    text-[24px]/
    text-[6.3vw]
    leading-tight
    sm:text-[33.3px]/
    sm:text-[3.92vw]

    font-medium


  `,

  heroMessage: `

    font-sans

    text-[clamp(15px,3.83vw,17px)]/
    text-[14.5px]/
    text-[3.7vw]
    sm:text-[20px]/
    sm:text-[2.35vw]

    text-center
    font-medium
    tracking-wide
    leading-relaxed

  `,

  //-----------------------------------------//
  ////////////////// EVENTS ///////////////////
  //-----------------------------------------//


  eventTitle: `

    font-["Cormorant_Garamond"]
    italic
    text-[36px]/
    text-[9.2vw]

    leading-[1.3]
    text-center
    whitespace-pre-line

  `,

  eventCardTitle: `


    font-["Cormorant_Garamond"]
    tracking-[3px]
    text-[24px]/
    text-[6.1vw]

  `,

  eventCardInfo: `

    font-sans font-light/
    text-[13px]/
    text-[3.4vw]


    font-medium
    tracking-wide
    leading-relaxed
  `,

  eventCardInfoRow: `

  `,

  eventCardButton: `

  `,

  eventCardButtonText: `


    font-["Cormorant_Garamond"] font-medium
    tracking-[2px]

    text-[18px]/
    text-[4.55vw]
    md:text-3xl
    leading-tight

  `,

  //-------------------------------------------//
  /////////////////  GALLERY  //////////////////
  //------------------------------------------//


  galleryTitle: `

    font-["Cormorant_Garamond"]
    italic
    text-[36px]/
    text-[9.2vw]
    text-center

  `,

  gallerySubtitle: `

    font-sans italic
    text-[13px]/
    text-[3.7vw]

    text-center
    font-medium
    tracking-wide
    leading-relaxed

  `,

  galleryImageText: `
    text-[3.4vw]

    text-center
    font-medium
    tracking-wide
    leading-relaxed
  `,



//-----------------------------------------//
//////////////// COUNTDOWN //////////////////
//-----------------------------------------//

  countdownHeaderTitleItem: `

    font-["Cormorant_Garamond"]
    italic
    text-[36px]/
    text-[9.2vw]

    text-center
  `,


  countdownContentTitleItem: `

    font-["Cormorant_Garamond"]
    tracking-[3px]
    text-[29px]/
    text-[7.37vw]

    text-center

  `,



  countdownDateNumbersItem: `

    font-["Cormorant_Garamond"]
    text-[6.1vw]

    leading-none



  `,


  countdownDateNumbersLabelItem: `

    font-sans
    tracking-[0.06em]
    text-[3.7vw]

    font-medium

  `,

  countdownDateSeparetorItem: `

    font-["Cormorant_Garamond"]


  `,


  //******************************************//
  /////////////////// RSVP /////////////////////
  //******************************************//


  rsvpHeaderTitleText: `

    font-["Cormorant_Garamond"]
    italic
    text-[9.2vw]
    text-center

  `,
  rsvpHeaderMessageText: `

    font-sans
    text-[3.7vw]
    text-center
    font-medium
    tracking-wide
    leading-relaxed

  `,

  rsvpDeadlineText: `

    font-sans
    text-[3.7vw]
    text-center
    font-medium
    tracking-wide
    leading-relaxed

  `,

  rsvpFormInputLabelText: `

    font-sans
    text-[3.7vw]
    font-medium
    tracking-wide
    leading-relaxed

  `,

  rsvpSelectSelectionText: `

    font-sans
    text-[3.7vw]
    font-medium
    tracking-wide
    leading-relaxed
    text-start
    w-full

  `,

  rsvpFormSubmitButtonText: `

    font-["Cormorant_Garamond"] font-medium
    tracking-[0.5vw]
    text-[4.55vw]

  `,


  //********************************************//
  ////////////////// CALENDAR ///////////////////
  //*******************************************//


  calendarHeaderTitleText: `
    font-["Cormorant_Garamond"]
    italic
    text-[9.2vw]
    text-center
  `,
  calendarHeaderMessageText: `
    font-sans
    text-[3.7vw]
    text-center
    font-medium
    tracking-wide
    leading-relaxed
  `,
  calendarContentMonthText: `
    text-center
    font-["Cormorant_Garamond"]
    tracking-[0.7vw]
    text-[5vw]
  `,
  calendarContentCalendarWeekDaysText: `
    font-sans
    text-[3.7vw]
    text-center
    font-medium
    tracking-wide
    leading-relaxed

  `,
  calendarContentCalendarDaysDayText: `
    font-sans
    text-[3.7vw]
    text-center
    font-medium
    tracking-wide
    leading-relaxed

  `,
  calendarContentCalendarDaysWeddingDayText: `

    font-sans
    text-[3.7vw]
    text-center
    font-medium
    tracking-wide
    leading-relaxed



  `,



  //********************************************//
  ////////////////// ITINERARY //////////////////
  //*******************************************//


  itineraryTitle:`
    font-["Cormorant_Garamond"]
    italic
    text-[36px]/
    text-[9.2vw]
  `,


  itinerarySubtitle: `
    font-sans
    text-[14px]/
    text-[3.7vw]
    text-center
  `,


  itineraryCardTime: `
    font-sans
    text-[14px]/
    text-[3.7vw]
    text-center
  `,

  itineraryCardTitle:`
    font-sans
    text-[14px]/
    text-[3.7vw]
    text-center
  `,





  /////////////// DRESS CODE //////////////////

  dressCodeHeaderTitle: `
    font-["Cormorant_Garamond"]
    italic
    text-[36px]/
    text-[9.2vw]
  `,

  dressCodeContentText: `

    font-sans
    text-[14px]/
    text-[3.7vw]


    text-center
    font-medium
    tracking-wide
    leading-relaxed


  `,



  dressCodePaletteTitle: `

    font-sans
    font-semibold
    text-[14px]/
    text-[3.7vw]
    uppercase

  `,


  dressCodeCardWarningText: `
    font-sans
    text-[14px]/
    text-[3.7vw]
    text-center
  `,

  ///////////////// GIFTS /////////////////////

  giftsHeaderTitle: `

    font-["Cormorant_Garamond"]
    italic
    text-[36px]/
    text-[9.2vw]

  `,

  giftsHeaderMessage: `

    font-sans
    text-[14px]/
    text-[3.7vw]

    text-center
    font-medium
    tracking-wide
    leading-relaxed

  `,

  //////////////// PHOTO SHARING ///////////////

  photoSharingHeaderTitle: `

    font-["Cormorant_Garamond"]
    italic
    text-[36px]/
    text-[9.2vw]
  `,

  photoSharingHeaderMessage: `

    font-sans
    text-[14px]/
    text-[3.7vw]
    text-center

  `,

}
