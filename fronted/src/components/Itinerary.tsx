import React from 'react'
import { Clock, Church, Heart, GlassWater, Utensils, Music, Sparkles, Camera } from 'lucide-react'




export interface ItineraryTheme {
  containerClass: string
  wrapperClass: string
  headerContainerClass: string
  wrapperTitleClass: string
  titleClass: string
  subtitleClass: string
  timelineContainerClass: string
  lineClass: string
  itemsSpaceClass: string
  itemRowClass: string
  nodeClass: string
  nodeIconClass: string
  itemWrapperClass: string
  evenItemAlignClass: string
  oddItemAlignClass: string
  cardClass: string
  wrapperCardClass: string
  timeBadgeClass: string
  timeIconClass: string
  timeIconText: string
  itemTitleClass: string
  itemDescriptionClass: string
}

export interface ItineraryItem {
  id: string
  time: string          // Ej: "18:30" o "18:30 hrs"
  title: string         // Ej: "Cóctel de Bienvenida"
  description?: string  // Ej: "Música en vivo y bocadillos en la terraza"
  iconType?: string     // Ej: "ceremony", "coctel", "dinner", "party", "photos"
}

export interface ItineraryData {
  sectionTitle?: string
  subtitle?: string
  items: ItineraryItem[]
}

export interface ItineraryProps {
  data: ItineraryData
  theme: ItineraryTheme
}

export default function Itinerary({
  data,
  theme
}: ItineraryProps) {

  // Mapeo opcional de iconos populares para las actividades
  const iconMap: Record<string, React.ReactNode> = {
    ceremony: <img src='/public/svg/rings.svg' className={`${theme.nodeIconClass}`} />,
    coctel: <img src='/public/svg/arch.svg' className={`${theme.nodeIconClass}`} />,
    dinner: <img src='/public/svg/cutlery.svg' className={`${theme.nodeIconClass}`} />,
    party: <img src='/public/svg/weddingParty.svg' className={`${theme.nodeIconClass}`} />,
    photos: <Camera className={`${theme.nodeIconClass}`} />,
    default: <img src='/public/svg/fireworks.svg' className={`${theme.nodeIconClass}`} />,
  }
  return (
    <section className={`${theme.containerClass}`}>
      <div className={`${theme.wrapperClass}`}>

        {/* Título y Subtítulo */}
        <div className={`${theme.headerContainerClass}`}>
          <div className={`${theme.wrapperTitleClass}`}>
            <p className={`${theme.titleClass} `}>{data.sectionTitle}</p>
          </div>
          {data.subtitle && <p className={`${theme.subtitleClass}`}>{data.subtitle}</p>}
        </div>

        {/* Línea de tiempo vertical */}
        <div className={`${theme.timelineContainerClass}`}>
          {/* Línea conectora central (desktop) o lateral (mobile) */}
          <div className={`${theme.lineClass}`} />

          <div className={`${theme.itemsSpaceClass}`}>
            {data.items.map((item, index) => {
              const isEven = index % 2 === 0
              const icon = iconMap[item.iconType || 'default'] || iconMap.default
              const alignClass = isEven ? theme.evenItemAlignClass : theme.oddItemAlignClass

              return (
                <div key={item.id} className={`${theme.itemRowClass}`}>

                  {/* Nodo con icono (Centro) */}
                  <div className={`${theme.nodeClass}`}>
                    {icon}
                  </div>

                  {/* Contenido (Alternado a la izquierda/derecha en desktop) */}
                  <div className={`${theme.itemWrapperClass} ${alignClass}`}>
                    <div className={`${theme.cardClass}`}>

                      <div className={`${theme.wrapperCardClass}`}>
                        {/* Hora */}
                        <div className={`${theme.timeBadgeClass}`}>

                          <span className={`${theme.timeIconText}`}>{item.time}</span>
                        </div>
                        {/* Título de la actividad */}
                        <h3 className={`${theme.itemTitleClass}`}>
                          {item.title}
                        </h3>
                        {/* Descripción opcional */}
                        {item.description && (
                          <p className={`${theme.itemDescriptionClass}`}>
                            {item.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                </div>
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}
