import { useState, useEffect } from 'react'
import React from 'react'

export interface CountDownData {

  targetDate: string
  title: string
  finishedMessage: string

}
export interface CountDownTheme {

  containerClass: string
  wrapperClass: string
  wrapperTitleClass: string
  titleClass: string
  cardClass: string
  gridClass: string
  numberClass: string
  separatorClass: string
  labelClass: string

}

export interface CountdownProps {
  data: CountDownData
  theme: CountDownTheme
}

export default function Countdown({
  data,
  theme
}: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = new Date(data.targetDate).getTime() - new Date().getTime()

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        })
      } else {
        <p>{data.finishedMessage}</p>
      }
    }

    calculateTimeLeft()
    const interval = setInterval(calculateTimeLeft, 1000)

    return () => clearInterval(interval)
  }, [data.targetDate])

  const timeBlocks = [
    { label: 'Días', value: timeLeft.days },
    { label: 'Hrs', value: timeLeft.hours },
    { label: 'Min', value: timeLeft.minutes },
    { label: 'Seg', value: timeLeft.seconds },
  ]

  return (
    <section className={`${theme.containerClass}`}>
      <div className={`${theme.wrapperClass} `}>
        {/* Título de la sección */}
        {data.title && (
          <div className={`${theme.wrapperTitleClass}`}>
            <p className={`${theme.titleClass}`}>
              {data.title}
            </p>
          </div>
        )}

        {/* Tarjetas de tiempo */}
        <div className={`${theme.gridClass} items-center`}>
          {timeBlocks.map((block, index) => (
            <React.Fragment key={index}>
              <div>
                <div className={`${theme.cardClass}`}>
                  <span className={`${theme.numberClass}`}>
                    {String(block.value).padStart(2, '0')}
                  </span>
                  <span className={`${theme.labelClass}`}>
                    {block.label}
                  </span>
                </div>
              </div>

              {/* Separador de dos puntos (se muestra en todos menos en el último bloque) */}
              {index < timeBlocks.length - 1 && (
                <span className={`${theme.separatorClass}`}>:</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  )

}
