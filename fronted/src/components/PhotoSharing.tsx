import React from 'react'
import { Camera, Instagram, UploadCloud } from 'lucide-react'

export interface PhotoSharingTheme {

  containerClass: string
  wrapperClass: string
  iconContainerClass: string
  iconClass: string
  titleClass: string
  subtitleClass: string
  descriptionClass: string
  cardClass: string
  buttonAlbumClass: string
  albumHelperTextClass: string
  dividerContainerClass: string
  dividerLineClass: string
  dividerTextClass: string
  instagramWrapperClass: string
  instagramLabelClass: string
  instagramBadgeClass: string
  instagramIconClass: string

}

export interface PhotoSharingData {
  sectionTitle?: string
  subtitle?: string
  description?: string
  instagramHashtag?: string       // Ej: "BodaCarlosYSofia"
  sharedAlbumUrl?: string         // Link a Google Photos / Drive / Web dedicada
  albumButtonText?: string        // Ej: "Subir mis fotos al álbum"
}

export interface PhotoSharingProps {
  data: PhotoSharingData
  theme: PhotoSharingTheme
}

export default function PhotoSharing({
  data,
  theme
}: PhotoSharingProps) {
  return (
    <section className={`${theme.containerClass}`}>
      <div className={`${theme.wrapperClass}`}>

        {/* Icono superior */}
        <div className="flex justify-center mb-4">
          <div className={`${theme.iconContainerClass}`}>
            <Camera className={`${theme.iconClass}`} />
          </div>
        </div>

        <h2 className={`${theme.titleClass}`}>{data.sectionTitle}</h2>
        {data.subtitle && <p className={`${theme.subtitleClass}`}>{data.subtitle}</p>}
        <p className={`${theme.descriptionClass}`}>
          {data.description}
        </p>

        {/* Tarjeta contenedora de acciones */}
        <div className={`${theme.cardClass}`}>

          {/* Opción 1: Álbum Colaborativo (Google Photos / Drive) */}
          {data.sharedAlbumUrl && (
            <div>
              <a
                href={data.sharedAlbumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${theme.buttonAlbumClass}`}
              >
                <UploadCloud className="w-4 h-4 shrink-0" />
                <span>{data.albumButtonText}</span>
              </a>
              <p className={`${theme.albumHelperTextClass}`}>
                Sube tus fotos directo desde el celular sin instalar apps.
              </p>
            </div>
          )}

          {/* Divisor si existen ambas opciones */}
          {data.sharedAlbumUrl && data.instagramHashtag && (
            <div className={`${theme.dividerContainerClass}`}>
              <div className={`${theme.dividerLineClass}`} />
              <span className={`${theme.dividerTextClass}`}>o</span>
              <div className={`${theme.dividerLineClass}`} />
            </div>
          )}

          {/* Opción 2: Hashtag de Instagram */}
          {data.instagramHashtag && (
            <div className={`${theme.instagramWrapperClass}`}>
              <p className={`${theme.instagramLabelClass}`}>
                Usa nuestro hashtag en Instagram
              </p>
              <div className={`${theme.instagramBadgeClass}`}>
                <Instagram className={`${theme.instagramIconClass}`} />
                <span>#{data.instagramHashtag.replace('#', '')}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
