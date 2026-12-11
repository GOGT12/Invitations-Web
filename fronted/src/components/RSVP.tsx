import React, { useState } from 'react'
import { CheckCircle2, User, Utensils, Send } from 'lucide-react'


export interface RSVPTheme{

  componentContainer: string
  headerContainer: string
  headerTitleText: string
  headerMessageText: string
  bgContentContainer: string
  contentContainer: string
  formContainer: string
  deadlineText: string
  formInputLabelText: string
  formInputContainer: string
  formInputIconItem: string
  formInputItem: string
  formSelectContainer: string
  formSelectSelectionText: string
  formSubmitButtonContainer: string
  formSubmitButtonText: string

  successContainer: string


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
  const [attendance, setAttendance] = useState({value: 'yes', text: '¡Sí, ahí estaré!' })
  const [dietary, setDietary] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [isSelectOpen, setIsSelectOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)


  const handleIsSelectOpen = () => {
    setIsSelectOpen(!isSelectOpen)
  }

  const handleAttendance = (selected: { value: string, text: string}) => {
    setAttendance(selected)
  }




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
    <section className={`${theme.componentContainer} `}>



        <div className={`${theme.headerContainer} `}>
          <p className={`${theme.headerTitleText}`}>{data.title}</p>
          <p className={`${theme.headerMessageText}`}>{data.subtitle}</p>
        </div>

        <div className={`${theme.bgContentContainer} `}>


            <div className={`${theme.contentContainer} `}>

              {data.deadlineText && (
                <p className={`${theme.deadlineText}`}>
                  {data.deadlineText}
                </p>
              )}

              {submitted ? (

                <div className={`${theme.successContainer}`}>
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

              <form onSubmit={handleSubmit} className={`${theme.formContainer} `}>
                {/* Input Nombre */}
                <div>
                  <label className={`${theme.formInputLabelText}`}>
                    Nombre Completo *
                  </label>
                  <div className={`${theme.formInputContainer}`}>
                    <User className={`${theme.formInputIconItem}`} />
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Ej: María González"
                      className={`${theme.formInputItem}`}
                    />
                  </div>
                </div>
                {/* Asistencia */}
                <div>
                  <label className={`${theme.formInputLabelText}`}>
                    ¿Asistirás? *
                  </label>

                  <div className={` ${theme.formSelectContainer}`}>

                    {isSelectOpen ? (

                      <div className='flex flex-col'>
                        <button
                          type='button'
                          className={` ${theme.formSelectSelectionText}`}
                          onClick={ ()=>{handleIsSelectOpen(), handleAttendance({value: 'yes', text: '¡Sí, ahí estaré!'})}}
                          >¡Sí, ahí estaré!
                        </button>
                        <button
                          type='button'
                          className={` ${theme.formSelectSelectionText}`}
                          onClick={ ()=>{handleIsSelectOpen(), handleAttendance({value: 'no', text: 'No podre ir'})}}
                          >No podre ir
                        </button>
                      </div>
                    ) : (
                      <button
                        type='button'
                        onClick={()=>handleIsSelectOpen()}
                        className={` ${theme.formSelectSelectionText} `}
                        >{attendance.text} -
                      </button>
                    )}



                  </div>

                </div>
                {/* Restricción alimentaria */}
                <div>
                  <label className={`${theme.formInputLabelText}`}>
                    Restricciones Alimentarias
                  </label>
                  <div className={`${theme.formInputContainer}`}>
                    <Utensils className={`${theme.formInputIconItem}`} />
                    <input
                      type="text"
                      value={dietary}
                      onChange={(e) => setDietary(e.target.value)}
                      placeholder="Ej: Vegetariano, Vegano, Celiaco"
                      className={`${theme.formInputItem}`}
                    />
                  </div>
                </div>


                {/* Botón de Enviar */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`${theme.formSubmitButtonContainer}`}
                >
                  {isSubmitting ? (
                    'Guardando...'
                  ) : (
                    <p className={`${theme.formSubmitButtonText}`}
                    >
                      Confirmar Asistencia
                    </p>
                  )}
                  </button>
              </form>

            )}

          </div>

        </div>



    </section>
  )
}
