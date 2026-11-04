import { Shirt,Sparkles,AlertCircle } from 'lucide-react'

export interface DressCodeTheme {

  containerClass: string
  wrapperClass: string
  titleClass: string
  cardClass: string
  wrapperCardClass: string
  iconContainerClass: string
  iconClass: string
  badgeClass: string
  textClass: string
  paletteContainerClass: string
  paletteTitleClass: string
  paletteListClass: string
  colorCircleClass: string
  warningContainerClass: string
  warningIconClass: string
  warningTextClass: string

}

export interface DressCodeData {
  sectionTitle?: string
  dressCodeType: string     // Ej: "Etiqueta / Formal"
  description: string       // Ej: "Vestido largo para mujeres, traje oscuro con corbata para hombres."
  colorPalette?: string[]   // Códigos hexadecimales opcionales o nombres de colores para mostrar visualmente
  warningNote?: string
}
export interface DressCodeProps {
  data: DressCodeData
  theme: DressCodeTheme
}

export default function DressCode({
  data,
  theme
}: DressCodeProps) {
  return (
    <section className={`${theme.containerClass}`}>
      <div className={`${theme.wrapperClass}`}>

        {/* Título de la sección */}
        <p className={`${theme.titleClass}`}>
          {data.sectionTitle}
        </p>

        {/* Tarjeta de Código de Vestimenta */}
        <div className={`${theme.cardClass}`}>
          <div className={`${theme.wrapperCardClass}`}>
            {/* Tipo de vestimenta destacada */}
            <span className={`${theme.badgeClass}`}>
              {data.dressCodeType}
            </span>
            {/* Descripción detallada */}
            <p className={`${theme.textClass}`}>
              {data.description}
            </p>
            {/* Paleta de colores opcional */}
            {data.colorPalette.length > 0 && (
              <div className={`${theme.paletteContainerClass}`}>
                <p className={`${theme.paletteTitleClass}`}>
                  Paleta sugerida
                </p>
                <div className={`${theme.paletteListClass}`}>
                  {data.colorPalette.map((color, index) => (
                    <div
                      key={index}
                      className={`${theme.colorCircleClass}`}
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                </div>
              </div>
            )}
            {/* Nota de advertencia (Ej: No usar blanco) */}
            {data.warningNote && (
              <div className={`${theme.warningContainerClass}`}>
                <AlertCircle className={`${theme.warningIconClass}`} />
                <span className={`${theme.warningTextClass}`}>{data.warningNote}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
