import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export interface GalleryTheme {
  containerClass: string
  wrapperClass: string
  headerContainerClass: string
  titleClass: string
  subtitleClass: string
  carouselContainerClass: string
  carouselTrackClass: string
  cardClass: string
  imageContainerClass: string
  imageClass: string
  captionContainerClass: string
  captionClass: string
  arrowButtonClass: string
}

export interface GalleryPhoto {
  id: string
  url: string
  caption?: string
}

export interface GalleryData {
  sectionTitle?: string
  subtitle?: string
  photos: GalleryPhoto[]
}

export interface GalleryProps {
  data: GalleryData
  theme: GalleryTheme
}



export default function Gallery({
  data,
  theme,
}: GalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [touchStart, setTouchStart] = useState<number | null>(null)
  const [touchEnd, setTouchEnd] = useState<number | null>(null)

  const totalPhotos = data.photos?.length || 0

  // Navegación circular infinita
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalPhotos)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalPhotos) % totalPhotos)
  }

  // Manejo de gestos táctiles (Swipe en celulares)
  const minSwipeDistance = 50

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    const distance = touchStart - touchEnd
    if (distance > minSwipeDistance) {
      nextSlide()
    } else if (distance < -minSwipeDistance) {
      prevSlide()
    }
  }

  if (!data.photos || totalPhotos === 0) return null



  return (
    <section className={`${theme.containerClass}`}>

        {/* Título de la sección */}
        <div className={`${theme.headerContainerClass}`}>
          {data.sectionTitle && <p className={`${theme.titleClass}`}>{data.sectionTitle}</p>}
          {data.subtitle && <p className={`${theme.subtitleClass}`}>{data.subtitle}</p>}
        </div>

        {/* Contenedor 3D del Carrusel */}
        <div
          className={`  ${theme.carouselContainerClass}`}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >

          {/* Botón Izquierda */}
          <button
            onClick={prevSlide}
            className={` ${theme.arrowButtonClass} left-4 md:left-4/`}
            aria-label="Anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Pista del Carrusel 3D */}
          <div className={` ${theme.carouselTrackClass}`}>
            {data.photos.map((photo, index) => {
              // Calcular la distancia relativa respecto al índice actual para el efecto 3D circular
              let offset = (index - currentIndex + totalPhotos) % totalPhotos
              if (offset > totalPhotos / 2) {
                offset -= totalPhotos
              }

              const isCenter = offset === 0
              const isVisible = Math.abs(offset) <= 1 // Mostrar solo las tarjetas central y laterales

              const x = offset * 155
              const rotation = offset * 50
              const z = -Math.abs(offset) * 145
              const scale = isCenter ? 1 : 0.9



              return (
                <div
                  key={photo.id}
                  onClick={() => setCurrentIndex(index)}
                  className={` ${theme.cardClass}`}
                  style={{

                    transform: `
                      translate(-50%, -50%)
                      translateX(${x}vw)
                      rotateY(${rotation}deg)
                      translateZ(${z}vw)
                      scale(${scale})
                    `,
                    opacity: isVisible ? 1 : 0,
                    zIndex: isCenter ? 20 : 10,
                    transition: 'all 500ms ease',
                    pointerEvents: isVisible ? 'auto' : 'none',

                  }}
                >
                    <div className={`${theme.imageContainerClass} `}>
                      <img
                        src={photo.url}
                        alt={photo.caption || 'Foto de la pareja'}
                        className={` ${theme.imageClass}`}
                        loading="lazy"
                      />
                    </div>
                    {photo.caption && (
                      <div className={`${theme.captionContainerClass}`}>
                        <p className={`${theme.captionClass}`}>
                          {photo.caption}
                        </p>
                      </div>
                    )}
                </div>
              )
            })}
          </div>

          {/* Botón Derecha */}
          <button
            onClick={nextSlide}
            className={` ${theme.arrowButtonClass} right-4`}
            aria-label="Siguiente"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Indicadores de Puntos (Dots) para navegación visual rápida */}
        <div className="flex justify-center items-center gap-2 mt-1">
          {data.photos.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentIndex ? 'w-8 bg-[#DAA520]' : 'w-2 bg-[#DAA520]/30 hover:bg-[#DAA520]/60'
              }`}
              aria-label={`Ir a foto ${idx + 1}`}
            />
          ))}
        </div>
    </section>
  )
}
