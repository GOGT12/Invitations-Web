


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

import Footer from "../components/Footer";

import WeddingPalette from "../theme/palettes";
import WeddingTypography from "../theme/typography";
import WeddingDisplay from "../theme/display";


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
  display: WeddingDisplay
  data: any
}


export default function ClassicTemplate({palette,typography,display,data}:ClassicTemplateProps){

  const heroThemex = heroSectionTheme(palette,typography, display)

  const countdownThemex = countdownTheme(palette, typography, display)

  const eventThemex = eventTheme(palette, typography, display)

  const rsvpThemex = rsvpTheme(palette, typography, display)

  const galleryThemex = galleryTheme(palette, typography, display)

  const dressThemex = dressCodeTheme(palette, typography, display)

  const addToCalendarThemex = addToCalendarTheme(palette, typography, display)

  const itineraryThemex = itineraryTheme(palette, typography, display)

  const giftsThemex = giftsTheme(palette, typography, display)

  const photoSharingThemex = photoSharingTheme(palette, typography, display)

  return (

    <main className='relative/'>

      <div className= {`${palette.bgWedding2}`}


      >

      </div>


      <div>

        <HeroSection
          data={data.hero}
          theme={heroThemex}
        />
        <EventDetails
          data={data.events}
          theme={eventThemex}
        />
        <Gallery
          data={data.gallery}
          theme={galleryThemex}
        />
        <Countdown
          data={data.countdown}
          theme={countdownThemex}
        />
        <RSVP
          data={data.rsvp}
          theme={rsvpThemex}
        />
        <AddToCalendar
          data={data.addToCalendar}
          theme={addToCalendarThemex}
        />
        <div className={` ${palette.bgWedding}
          border border-[#AD9C89]/50
          ring-1 ring-white/60 ring-offset-1 ring-offset-[#EBEBE7]
          shadow-[0_15px_35px_rgba(110,44,58,0.12),0_5px_15px_rgba(173,156,137,0.15)]
        `}>
          <Itinerary
          data={data.itinerary}
          theme={itineraryThemex}
          />
          <DressCode
            data={data.dressCode}
            theme={dressThemex}
          />
        </div>
        <Gifts
          data={data.gifts}
          theme={giftsThemex}
        />
        <PhotoSharing
          data={data.photoSharing}
          theme={photoSharingThemex}
        />
        <Footer/>

      </div>


    </main>


  )
}
