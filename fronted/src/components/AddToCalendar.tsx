import { useState } from 'react'
import { Calendar as CalendarIcon, Check, Plus } from 'lucide-react'

export interface AddToCalendarData {
  title: string
  description?: string
  location?: string
  // Fecha en formato ISO o componentes: Año, Mes (1-12), Día, Hora Inicio, Hora Fin
  startDate: string // Ej: "2026-11-14T17:00:00"
  endDate: string   // Ej: "2026-11-15T02:00:00"
}

export interface AddToCalendarTheme {
  containerClass: string
  wrapperClass: string
  calendarCardClass: string
  wrapperCalendarCardClass: string
  headerMonthClass: string

  gridWeekDaysClass: string
  gridHeaderClass: string
  gridDaysClass: string

  dayCellClass: string
  activeWeddingDayClass: string
  buttonClass: string
}

export interface AddToCalendarProps {
  data: AddToCalendarData
  theme: AddToCalendarTheme
}

export default function AddToCalendar({ data, theme }: AddToCalendarProps) {
  const [copied, setCopied] = useState(false)

  const dateObj = new Date(data.startDate)
  const year = dateObj.getFullYear()
  const monthIndex = dateObj.getMonth() // 0 - 11
  const weddingDay = dateObj.getDate()

  // Nombres de los meses y días en español
  const monthNames = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ]
  const weekDays = ['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá']

  // Cálculos automáticos de calendario
  const totalDaysInMonth = new Date(year, monthIndex + 1, 0).getDate()
  const firstDayIndex = new Date(year, monthIndex, 1).getDay() // 0 = Domingo

  // Array con los días del mes [1, 2, 3... N]
  const daysArray = Array.from({ length: totalDaysInMonth }, (_, i) => i + 1)
  // Espacios vacíos antes del día 1
  const emptySlots = Array.from({ length: firstDayIndex }, (_, i) => i)

  // Generador de Link directo para Google Calendar
  const getGoogleCalendarUrl = () => {
    const formatGDate = (d: Date) => d.toISOString().replace(/-|:|\.\d\d\d/g, '')
    const start = formatGDate(new Date(data.startDate))
    const end = formatGDate(new Date(data.endDate))

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: data.title,
      dates: `${start}/${end}`,
      details: data.description || '',
      location: data.location || '',
    })

    return `https://calendar.google.com/calendar/render?${params.toString()}`
  }

  // Generador de archivo .ICS (Para Apple Calendar / Outlook)
  const downloadIcsFile = () => {
    const formatIcsDate = (d: Date) => d.toISOString().replace(/-|:|\.\d\d\d/g, '')
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      `SUMMARY:${data.title}`,
      `DESCRIPTION:${data.description || ''}`,
      `LOCATION:${data.location || ''}`,
      `DTSTART:${formatIcsDate(new Date(data.startDate))}`,
      `DTEND:${formatIcsDate(new Date(data.endDate))}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\n')

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' })
    const link = document.createElement('a')
    link.href = window.URL.createObjectURL(blob)
    link.setAttribute('download', 'boda-evento.ics')
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <section className={`${theme.containerClass}`}>
      <div className={`${theme.wrapperClass}`}>

      

        {/* Tarjeta del Mini Calendario */}
        <div className={`${theme.calendarCardClass}`}>

          <div className={`${theme.wrapperCalendarCardClass}`}>
            {/* Encabezado del Mes / Año */}
            <div className={`${theme.headerMonthClass}`}>
              <span className="">
                {monthNames[monthIndex]} {year}
              </span>
            </div>
            {/* Días de la semana (Do, Lu, Ma...) */}
            <div className={`${theme.gridWeekDaysClass}`}>
              {weekDays.map((day) => (
                <span key={day} className={`${theme.gridHeaderClass}`}>
                  {day}
                </span>
              ))}
            </div>
            {/* Grid de días numéricos */}
            <div className={`${theme.gridDaysClass}`}>
              {/* Celdas vacías previas */}
              {emptySlots.map((_, i) => (
                <div key={`empty-${i}`} className="" />
              ))}
              {/* Días del mes */}
              {daysArray.map((day) => {
                const isWeddingDay = day === weddingDay
                return (
                  <div key={day} className="flex items-center justify-center h-9 w-9 mx-auto">
                    <span
                      className={`  transition-all duration-300  ${
                        isWeddingDay
                          ? theme.activeWeddingDayClass
                          : theme.dayCellClass
                      }`}
                    >
                      {day}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

        </div>

        {/* Botones para agregar a Calendarios */}
        <div className="flex flex-col sm:flex-row gap-3 mt-6 w-full max-w-sm justify-center">
          <a
            href={getGoogleCalendarUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={`${theme.buttonClass}`}
          >
            <CalendarIcon className="w-4 h-4 mr-2 shrink-0" />
            Google Calendar
          </a>

          <button
            onClick={downloadIcsFile}
            className={`${theme.buttonClass}`}
          >
            <Plus className="w-4 h-4 mr-2 shrink-0" />
            Apple / Outlook
          </button>
        </div>

      </div>
    </section>
  )
}
