

export interface HeroSectionTheme {
  containerClass: string
  imageWrapperClass?: string // Nueva clase para controlar el contenedor de la imagen (si va de fondo, flotante, etc.)
  imageClass?: string // Nueva clase para la etiqueta <img> si se usa como elemento visual
  subtitleClass: string
  wrapperTitleClass: string // Nueva clase para el contenedor del título principal
  titleClass: string
  ampersandClass: string // Para ajustar el ampersand '&' individualmente
  dateClass: string
  messageClass?: string // Opcional: para el mensaje adicional
  overlayClass: string
}

export interface HeroSectionData {
  subtitle?: string // Ej: "¡Nos Casamos!" o "Save the Date"
  groom: string     // Ej: "Carlos"
  bride: string     // Ej: "Sofía"
  date: string      // Ej: "Sábado, 20 de Noviembre de 2026"
  message?: string   // Mensaje opcional adicional
  imageSrc: string
}

export interface HeroProps {
  data: HeroSectionData
  theme: HeroSectionTheme
}

export default function HeroSection({
  data,
  theme
}: HeroProps) {
  return (
    <section
      className={`${theme.containerClass}`}
    >
      {/* CASO A: Si el theme define la imagen como background de CSS */}
      {theme.imageWrapperClass?.includes('bg-cover') && (
        <div
          className={`${theme.imageWrapperClass}`}
          style={{ backgroundImage: `url("${data.imageSrc}")` }}
        />
      )}

      {/* Capa de oscurecimiento para legibilidad */}
      <div className={`${theme.overlayClass}`} />

      {/* CASO B: Si el theme prefiere mostrar la imagen como una etiqueta <img> visible */}
      {theme.imageClass && (
        <div className={`${theme.imageWrapperClass}`}>
          <img
            src={data.imageSrc}
            alt="Imagen de fondo"
            className={`${theme.imageClass}`}
          />
        </div>
      )}


      {/* Contenido principal */}
      <div className="relative z-10 max-w-3xl mx-auto px-4">
        {/* Subtítulo / Frase inicial */}
        <p className={` ${theme.subtitleClass}`}>
          {data.subtitle}
        </p>

        {/* Nombres de los novios con el & centrado */}
        <div className={`${theme.wrapperTitleClass}`}>
          <p className={`${theme.titleClass}`}>
            <span>{data.groom}</span>
            <span className={`${theme.ampersandClass}`}>
              &amp;
            </span>
            <span>{data.bride}</span>
          </p>
        </div>

        {/* Fecha del evento */}
        <div className="">
          <p className={`${theme.dateClass}`}>
            {data.date}
          </p>
        </div>

        {/* Mensaje adicional opcional */}
        {data.message && (
          <p className={`${theme.messageClass}`}>
            {data.message}
          </p>
        )}
      </div>
    </section>
  )
}
