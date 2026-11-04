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
  wrapperCardClass: string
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
      <div className={`${theme.wrapperClass}`}>

        {/* Título de la sección */}
        <div className={`${theme.headerContainerClass}`}>
          {data.sectionTitle && <p className={`${theme.titleClass}`}>{data.sectionTitle}</p>}
          {data.subtitle && <p className={`${theme.subtitleClass}`}>{data.subtitle}</p>}
        </div>

        {/* Contenedor 3D del Carrusel */}
        <div
          className={`relative flex items-center justify-center overflow-hidden [perspective:1200px] ${theme.carouselContainerClass}`}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >

          {/* Botón Izquierda */}
          <button
            onClick={prevSlide}
            className={`absolute z-30 ${theme.arrowButtonClass} left-2 md:left-4`}
            aria-label="Anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Pista del Carrusel 3D */}
          <div className={`flex items-center justify-center w-full py-10 transition-transform duration-700 ease-out ${theme.carouselTrackClass}`}>
            {data.photos.map((photo, index) => {
              // Calcular la distancia relativa respecto al índice actual para el efecto 3D circular
              let offset = (index - currentIndex + totalPhotos) % totalPhotos
              if (offset > totalPhotos / 2) {
                offset -= totalPhotos
              }

              const isCenter = offset === 0
              const isAdjacent = Math.abs(offset) === 1

              // Clases dinámicas de profundidad 3D y escala para las tarjetas laterales vs central
              let transformStyles = "opacity-0 pointer-events-none scale-75 translate-x-0 z-0"
              if (isCenter) {
                transformStyles = "opacity-100 z-20 scale-100 translate-x-0 rotate-y-0 shadow-2xl"
              } else if (offset === -1) {
                transformStyles = "opacity-75 z-10 scale-85 -translate-x-12 md:-translate-x-28 -rotate-y-6 brightness-90 cursor-pointer hover:opacity-90"
              } else if (offset === 1) {
                transformStyles = "opacity-75 z-10 scale-85 translate-x-12 md:translate-x-28 rotate-y-6 brightness-90 cursor-pointer hover:opacity-90"
              }

              return (
                <div
                  key={photo.id}
                  onClick={() => setCurrentIndex(index)}
                  className={`absolute transition-all duration-500 ease-out transform-gpu cursor-pointer ${theme.cardClass} ${transformStyles}`}
                  style={{
                    filter: isCenter ? 'none' : 'blur(0.5px)',
                  }}
                >
                  <div className={`${theme.wrapperCardClass} h-full flex flex-col`}>
                    <div className={`${theme.imageContainerClass} flex-grow`}>
                      <img
                        src={photo.url}
                        alt={photo.caption || 'Foto de la pareja'}
                        className={`w-full h-full object-cover ${theme.imageClass}`}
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
                </div>
              )
            })}
          </div>

          {/* Botón Derecha */}
          <button
            onClick={nextSlide}
            className={`absolute z-30 ${theme.arrowButtonClass} right-2 md:right-4`}
            aria-label="Siguiente"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Indicadores de Puntos (Dots) para navegación visual rápida */}
        <div className="flex justify-center items-center gap-2 mt-6">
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

      </div>
    </section>
  )
}
