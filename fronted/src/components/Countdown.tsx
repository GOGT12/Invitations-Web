import { useState, useEffect } from 'react'
import React from 'react'

export interface CountDownData {

  targetDate: string
  title: string
  finishedMessage: string

}
export interface CountDownTheme {

  componentContainer: string
  headerContainer: string
  headerTitleItem: string
  bgContentContainer: string
  contentContainer: string
  contentTitleItem: string
  contentDateContainer: string
  contentDateContainerboxes: string
  contentDateNumbersItem: string
  contentDateSeparetorItem: string
  contentDateNumbersLabelItem: string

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
    <section className={`${theme.componentContainer} `}>

      <div className={`${theme.headerContainer} `}>

        <p className={`${theme.headerTitleItem}`}
          >Cada dia mas cerca del gran dia.
        </p>

      </div>


      <div className={`${theme.bgContentContainer} `}>

        <div className={`${theme.contentContainer} `}>
          {/* Título de la sección */}
          {data.title && (

            <p className={`${theme.contentTitleItem}`}>
              {data.title}
            </p>

          )}
          {/* Tarjetas de tiempo */}
          <div className={`${theme.contentDateContainer}`}>
            {timeBlocks.map((block, index) => (
              <React.Fragment key={index}>
                <div>
                  <div className={`${theme.contentDateContainerboxes}`}>
                    <span className={`${theme.contentDateNumbersItem}`}>
                      {String(block.value).padStart(2, '0')}
                    </span>
                    <span className={`${theme.contentDateNumbersLabelItem}`}>
                      {block.label}
                    </span>
                  </div>
                </div>
                {/* Separador de dos puntos (se muestra en todos menos en el último bloque) */}
                {index < timeBlocks.length - 1 && (
                  <span className={`${theme.contentDateSeparetorItem}`}>:</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>


    </section>
  )

}
