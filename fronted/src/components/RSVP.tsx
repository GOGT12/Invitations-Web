import React, { useState } from 'react'
import { CheckCircle2, User, Utensils, Send } from 'lucide-react'


export interface RSVPTheme{
  containerClass: string
  cardClass: string
  wrapperCardClass: string
  titleClass: string
  subtitleClass: string
  deadlineClass: string
  formSpaceClass: string
  labelClass: string
  inputContainerClass: string
  inputIconClass: string
  inputClass: string
  selectClass: string
  buttonClass: string
  successContainerClass: string
  successIconClass: string
  successTitleClass: string
  successTextClass: string
}

export interface RSVPData {
  title?: string
  subtitle?: string
  deadlineText?: string
  onSubmit?: (data: { guestName: string; attendance: string; dietary: string }) => void
}


export interface RSVPProps {
  data: RSVPData
  theme: RSVPTheme
}

export default function RSVP({
  data,
  theme
}: RSVPProps) {
  const [guestName, setGuestName] = useState('')
  const [attendance, setAttendance] = useState('yes')
  const [dietary, setDietary] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!guestName.trim()) return

    setIsSubmitting(true)

    // Simulación de envío (luego se conecta a la API con Fastify)
    setTimeout(() => {
      if (data.onSubmit) {
        data.onSubmit({ guestName, attendance, dietary })
      }
      setIsSubmitting(false)
      setSubmitted(true)
    }, 600)
  }

  return (
    <section className={`${theme.containerClass}`}>
      <div className={`${theme.cardClass}`}>
        <div className={`${theme.wrapperCardClass}`}>
          <p className={`${theme.titleClass}`}>{data.title}</p>
          <p className={`${theme.subtitleClass}`}>{data.subtitle}</p>
          {data.deadlineText && (
            <p className={`${theme.deadlineClass}`}>
              {data.deadlineText}
            </p>
          )}
          {submitted ? (
            <div className={`${theme.successContainerClass}`}>
              <CheckCircle2 className={`${theme.successIconClass}`} />
              <h3 className={`${theme.successTitleClass}`}>
                ¡Muchas Gracias, {guestName}!
              </h3>
              <p className={`${theme.successTextClass}`}>
                {attendance === 'yes'
                  ? 'Hemos registrado tu asistencia. ¡Nos vemos en la boda!'
                  : 'Lamentamos que no puedas acompañarnos, gracias por avisarnos.'}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={`${theme.formSpaceClass}`}>
              {/* Input Nombre */}
              <div>
                <label className={`${theme.labelClass}`}>
                  Nombre Completo *
                </label>
                <div className={`${theme.inputContainerClass}`}>
                  <User className={`${theme.inputIconClass}`} />
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="Ej: María González"
                    className={`${theme.inputClass}`}
                  />
                </div>
              </div>
              {/* Asistencia */}
              <div>
                <label className={`${theme.labelClass}`}>
                  ¿Asistirás? *
                </label>
                <select
                  value={attendance}
                  onChange={(e) => setAttendance(e.target.value)}
                  className={`${theme.selectClass}`}
                >
                  <option value="yes">¡Sí, ahí estaré!</option>
                  <option value="no">Lamentablemente no puedo ir</option>
                </select>
              </div>
              {/* Restricción alimentaria */}
              <div>
                <label className={`${theme.labelClass}`}>
                  Restricciones Alimentarias
                </label>
                <div className={`${theme.inputContainerClass}`}>
                  <Utensils className={`${theme.inputIconClass}`} />
                  <input
                    type="text"
                    value={dietary}
                    onChange={(e) => setDietary(e.target.value)}
                    placeholder="Ej: Vegetariano, Vegano, Celiaco"
                    className={`${theme.inputClass}`}
                  />
                </div>
              </div>
              {/* Botón de Enviar */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`${theme.buttonClass}`}
              >
                {isSubmitting ? (
                  'Guardando...'
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Confirmar Asistencia
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
