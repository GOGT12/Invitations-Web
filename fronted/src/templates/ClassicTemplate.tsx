


/////////////    COMPONENTES     ///////////////

import HeroSection from "../components/HeroSection";
import Countdown from "../components/Countdown";
import EventDetails from "../components/EventDetails";
import RSVP from "../components/RSVP";
import Gallery from "../components/Gallery";
import DressCode from "../components/DressCode";
import AddToCalendar from "../components/AddToCalendar";
import Itinerary from "../components/Itinerary";
import Gifts from "../components/Gifts";
import PhotoSharing from "../components/PhotoSharing";


import WeddingPalette from "../theme/palettes";
import WeddingTypography from "../theme/typography";


import {
  heroSectionTheme,
  countdownTheme,
  eventTheme,
  rsvpTheme,
  galleryTheme,
  dressCodeTheme,
  addToCalendarTheme,
  itineraryTheme,
  giftsTheme,
  photoSharingTheme

} from "../theme/themeBuilders";


export interface ClassicTemplateProps {
  palette: WeddingPalette
  typography: WeddingTypography
  data: any
}


export default function ClassicTemplate({palette,typography, data}:ClassicTemplateProps){

  const heroThemex = heroSectionTheme(palette,typography)
  const countdownThemex = countdownTheme(palette, typography)
  const eventThemex = eventTheme(palette, typography)

  const rsvpThemex = rsvpTheme(palette, typography)

  const galleryThemex = galleryTheme(palette, typography)

  const dressThemex = dressCodeTheme(palette, typography)

  const addToCalendarThemex = addToCalendarTheme(palette, typography)

  const itineraryThemex = itineraryTheme(palette, typography)
  const giftsThemex = giftsTheme(palette, typography)
  const photoSharingThemex = photoSharingTheme(palette)

  return (

    <main className={` ${palette.bgWedding2} bg-fixed`}>

      <HeroSection
        data={data.hero}
        theme={heroThemex}
      />

      <Countdown
        data={data.countdown}
        theme={countdownThemex}
      />

      <EventDetails
        data={data.events}
        theme={eventThemex}
      />


      <Itinerary
        data={data.itinerary}
        theme={itineraryThemex}
      />

      <RSVP
        data={data.rsvp}
        theme={rsvpThemex}
      />

      <AddToCalendar
        data={data.addToCalendar}
        theme={addToCalendarThemex}
      />

      <DressCode
        data={data.dressCode}
        theme={dressThemex}
      />

      <Gifts
        data={data.gifts}
        theme={giftsThemex}
      />



      <Gallery
        data={data.gallery}
        theme={galleryThemex}
      />





      {/*
      <PhotoSharing
        data={data.photoSharing}
        theme={photoSharingThemex}
      />
      */}


    </main>

  )
}
