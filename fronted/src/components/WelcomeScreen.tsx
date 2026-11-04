import React, { useState } from 'react'
import { Volume2, VolumeX, Heart, MailOpen } from 'lucide-react'

export interface WelcomeScreenProps {
  groom: string
  bride: string
  dateText?: string
  backgroundImage?: string
  onEnter: (enableMusic: boolean) => void
  theme?: {
    overlayClass?: string
    titleClass?: string
    namesClass?: string
    buttonMusicClass?: string
    buttonNoMusicClass?: string
  }
}

export default function WelcomeScreen({
  groom,
  bride,
  dateText,
  backgroundImage,
  onEnter,
  theme,
}: WelcomeScreenProps) {
  const [isExiting, setIsExiting] = useState(false)

  const handleChoice = (enableMusic: boolean) => {
    // Inicia la animación de salida
    setIsExiting(true)
    setTimeout(() => {
      onEnter(enableMusic)
    }, 600) // Coincide con la duración del fade-out en CSS
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center text-center p-6 transition-opacity duration-700 bg-cover bg-center ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        backgroundImage: backgroundImage
          ? `url('${backgroundImage}')`
          : undefined,
      }}
    >
      {/* Capa de contraste u oscurecimiento */}
      <div
        className={`absolute inset-0 bg-stone-950/60 backdrop-blur-sm ${
          theme?.overlayClass || ''
        }`}
      />

      {/* Contenido Central */}
      <div className="relative z-10 max-w-md mx-auto space-y-6 text-white animate-fade-in">
        {/* Sello o Icono Superior */}
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/10 border border-white/20 backdrop-blur-md text-amber-200">
          <Heart className="w-5 h-5 fill-amber-200/30" />
        </div>

        {/* Subtítulo */}
        <p className="text-xs uppercase tracking-[0.3em] font-light text-stone-200">
          Estás invitado a la boda de
        </p>

        {/* Nombres de los Novios */}
        <h1
          className={`font-serif text-4xl sm:text-5xl italic font-normal text-amber-100 drop-shadow-md ${
            theme?.namesClass || ''
          }`}
        >
          {groom} <span className="font-sans text-2xl font-light opacity-80">&amp;</span> {bride}
        </h1>

        {/* Fecha opcional */}
        {dateText && (
          <p className="text-sm font-light tracking-widest text-stone-300 border-t border-b border-white/10 py-2 inline-block px-6">
            {dateText}
          </p>
        )}

        {/* Mensaje de bienvenida */}
        <div className="pt-4 pb-2">
          <p className="text-xs text-stone-300 font-light flex items-center justify-center gap-1.5">
            <MailOpen className="w-3.5 h-3.5" />
            <span>Abre la invitación para ver todos los detalles</span>
          </p>
        </div>

        {/* Botones de Selección (Con Música / Sin Música) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          {/* Opción 1: Con Música */}
          <button
            onClick={() => handleChoice(true)}
            className={`w-full sm:w-auto px-6 py-3 rounded-full text-xs uppercase tracking-wider font-semibold transition-all duration-300 flex items-center justify-center gap-2.5 shadow-lg border cursor-pointer hover:scale-[1.02] active:scale-[0.98] ${
              theme?.buttonMusicClass ||
              'bg-amber-100/90 hover:bg-amber-100 text-stone-900 border-amber-200'
            }`}
          >
            <Volume2 className="w-4 h-4 text-stone-800" />
            <span>Ingresar con música</span>
          </button>

          {/* Opción 2: Sin Música */}
          <button
            onClick={() => handleChoice(false)}
            className={`w-full sm:w-auto px-5 py-3 rounded-full text-xs uppercase tracking-wider font-medium transition-all duration-300 flex items-center justify-center gap-2 border cursor-pointer hover:bg-white/10 ${
              theme?.buttonNoMusicClass ||
              'bg-black/30 backdrop-blur-md text-stone-200 border-white/20'
            }`}
          >
            <VolumeX className="w-4 h-4 text-stone-400" />
            <span>Sin música</span>
          </button>
        </div>
      </div>
    </div>
  )
}
