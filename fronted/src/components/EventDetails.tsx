import { MapPin, Clock, Calendar, ExternalLink } from 'lucide-react'

export interface EventTheme {

  containerClass: string
  bodyClass: string
  contentClass: string
  contentBgClass: string

  titleClass: string
  gridClass: string
  singleGridClass: string
  multiGridClass: string
  cardClass: string
  cardTitleClass: string
  infoContainerClass: string
  infoRowClass: string
  iconClass: string
  locationNameClass: string
  addressClass: string
  buttonClass: string
  buttonText: string

}

export interface EventDetail {
  id: string
  title: string        // Ej: "Ceremonia Religiosa" o "Gran Fiesta"
  locationName: string // Ej: "Parroquia San Francisco"
  address: string      // Ej: "Av. Libertador B. O'Higgins 834, Santiago"
  time: string         // Ej: "17:00 hrs"
  date?: string        // Opcional si cambia de día
  mapUrl: string       // Enlace a Google Maps / Waze
}

export interface EventData {
  sectionTitle: string
  events: EventDetail[]
}

export interface EventsProps {
  data: EventData
  theme: EventTheme
}

export default function EventDetails({
  data,
  theme
}: EventsProps) {
  const gridLayout = data.events.length > 1 ? theme.multiGridClass : theme.singleGridClass

  return (
    <section className={theme.containerClass}>

      <div className={theme.bodyClass}>
        {/* Título de la sección */}
          {data.sectionTitle && (
            <p className={theme.titleClass}>
              {data.sectionTitle}
            </p>
          )}

        <div className={theme.contentClass}>

          <div className={theme.contentBgClass} />
          
          {/* Tarjetas dinámicas */}
          <div className={`${theme.gridClass} ${gridLayout}`}>
            {data.events.map((event) => (
              <div key={event.id} className={theme.cardClass}>
                    {/* Título del evento (Ej: Ceremonia / Recepción) */}
                    <p className={theme.cardTitleClass}>
                      {event.title}
                    </p>
                    {/* Hora, Fecha y Dirección */}
                    <div className={theme.infoContainerClass}>
                      <div className={theme.infoRowClass}>
                        <Clock className={theme.iconClass} />
                        <span>{event.time}</span>
                      </div>
                      {event.date && (
                        <div className={theme.infoRowClass}>
                          <Calendar className={theme.iconClass} />
                          <span>{event.date}</span>
                        </div>
                      )}
                      <div className={theme.infoRowClass}>
                        <MapPin className={`${theme.iconClass}`} />
                        <div>
                          <p className={theme.locationNameClass}>{event.locationName}</p>
                          <p className={theme.addressClass}>{}</p>
                        </div>
                      </div>
                    </div>
                    <button
                        className={theme.buttonClass}
                      >
                        <a
                          href={event.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span className={theme.buttonText}>Ver ubicación</span>
                        </a>
                      </button>
                </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
