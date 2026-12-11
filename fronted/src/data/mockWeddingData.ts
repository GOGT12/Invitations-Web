// src/data/mockWeddingData.ts
import { classicChampagne } from '../theme/palettes'

export const mockWeddingData = {

  id: 'boda-123',
  slug: 'carlos-y-sofia',
  template: 'classic',
  paletteName: 'champagne',
  palette: classicChampagne,

  // Datos para HeroSection
  hero: {
    subtitle: '¡Nos casamos!',
    groom: 'Alejandro',
    bride: 'Eilian',
    date: '20.11.26',
    message: `

      El amor es paciente, es bondadoso. El amor no es envidioso ni presumido ni orgulloso

      `,
    imageSrc: '',
  },

  // Datos para Countdown
  countdown: {
    targetDate: '2026-12-20T18:00:00', // Fecha y hora exactas del evento
    title: 'Faltan',
    finishedMessage: '¡Llegó el gran día!', // Mensaje al completar el conteo
  },

  // Datos Para EventDetails

  // Datos para EventDetails (usando tu estructura EventDetail[])
  events: {
    sectionTitle: 'Ceremonia\ny\nRecepción',
    events: [
      {
        id: 'ceremony',
        title: 'Ceremonia',
        time: '18:00 hrs',
        date: 'Sábado, 20 de Noviembre de 2026',
        locationName: 'Iglesia San Francisco de Sales',
        address: 'Av. Santa María 5600, Vitacura, Santiago',
        mapUrl: 'https://maps.google.com/?q=Iglesia+San+Francisco+de+Sales+Vitacura',
      },
      {
        id: 'party',
        title: 'Recepción',
        time: '19:30 hrs',
        date: 'Sábado, 20 de Noviembre de 2026',
        locationName: 'Casona Las Condes',
        address: 'Av. Plaza 680, Las Condes, Santiago',
        mapUrl: 'https://maps.google.com/?q=Casona+Las+Condes',
      },
    ],
  },


  // Datos para RSVP
  rsvp: {
    title: 'Confirmación de asistencia',
    subtitle: 'Tu presencia hara que este dia sea aun mas especial. Nos encantaria compartir contigo este momento inolvidable.',
    deadlineText: 'Por favor confirmar antes del 1 de Octubre de 2026',
    onSubmit: (data: any) => {
      console.log('Datos de RSVP enviados (Mock):', data)
      alert(`¡Gracias ${data.guestName}! Tu respuesta ha sido enviada.`)
    },
  },


  //////////////  GALLERY  ///////////////////

  gallery: {
    sectionTitle: 'Nuestros Momentos',
    subtitle: 'Cada historia de amor tiene momentos unicos. Hoy queremos compartir contigo los momentos mas romanticos de nuestra vida.',
    photos: [
      {
        id: 'photo-1',
        url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
        caption: 'Nuestra primera cita',
      },
      {
        id: 'photo-2',
        url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800',
        caption: 'El viaje a la playa',
      },
      {
        id: 'photo-3',
        url: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800',
        caption: 'El día de la propuesta',
      },
      {
        id: 'photo-4',
        url: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=800',
        caption: 'Atardecer juntos',
      },
      {
        id: 'photo-5',
        url: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&q=80&w=800',
        caption: 'Celebrando nuestro compromiso',
      },
      {
        id: 'photo-6',
        url: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800',
        caption: 'Listos para el gran paso',
      },
    ],
  },


  // Datos para DressCode
  dressCode: {
    sectionTitle: 'Código de Vestimenta',
    dressCodeType: '',
    description: 'Agradecemos asistir de traje para los hombres, y vestido para las mujeres.',
    colorPalette: ['#C5A059', '#6E5D4F', '#2C3E50'], // Marfil, Dorado, Avellana, Azul Noche
    warningNote: 'Reservamos el color blanco exclusivamente para la novia.',
  },

  //////////////////  CALENDAR  //////////////////

  // Datos para AddToCalendar
  addToCalendar: {
      title: 'Boda de Carlos & Sofía',
      description: 'Acompáñanos a celebrar nuestra ceremonia y gran fiesta.',
      location: 'Casona Las Condes, Santiago, Chile',
      startDate: '2026-12-15T18:00:00',
      endDate: '2026-11-22T04:00:00',
  },


  // Datos para Itinerary
  itinerary: {
    sectionTitle: 'Programa de nuestra boda',
    subtitle: 'Así viviremos cada momento de nuestra celebración',
    items: [
      {
        id: '1',
        time: '18:00 hrs',
        title: 'Ceremonia Religiosa',
        description: '',
        iconType: 'ceremony',
      },

      {
        id: '2',
        time: '19:00 hrs',
        title: 'Entrada de Novios',
        description: '',
        iconType: 'x',
      },

      {
        id: '3',
        time: '19:30 hrs',
        title: 'Cóctel de Bienvenida',
        description: '',
        iconType: 'coctel',
      },
      {
        id: '4',
        time: '21:00 hrs',
        title: 'Cena & Brindis',
        description: '',
        iconType: 'dinner',
      },
      {
        id: '5',
        time: '23:00 hrs',
        title: 'Fiesta & Baile',
        description: '',
        iconType: 'party',
      },

      {
        id: '6',
        time: '02:00 hrs',
        title: 'Trasnoche & Cierre',
        description: '',
        iconType: 'food',
      },
    ],
  },

  // Datos para Gifts
  gifts: {
    sectionTitle: 'Mesa de Regalos',
    message: 'Tu presencia es nuestro mejor regalo. Si deseas hacernos un presente, puedes realizar una transferencia o regalarnos un sobre el día del evento.',
    bankDetails: {
      bankName: 'Banco de Chile',
      accountType: 'Cuenta Corriente',
      accountNumber: '00-123-45678-09',
      holderName: 'Carlos Silva & Sofía Rossi',
      holderId: '18.456.789-K',
      email: 'boda.carlosysofia@email.com',
      qrCodeUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://nuestra-boda.cl',
    },
    externalRegistryUrl: 'https://www.noviosfalabella.com',
    externalRegistryName: 'Novios Falabella',
    showEnvelopeOption: true,
  },

  // Datos para PhotoSharing
  photoSharing: {
    sectionTitle: 'Comparte Tus Fotos',
    subtitle: 'Captura los mejores momentos',
    description: 'Ayúdanos a revivir este día subiendo tus fotos al álbum compartido o utilizando nuestro hashtag oficial en Instagram.',
    instagramHashtag: '#BodaCarlosYSofia2026',
    sharedAlbumUrl: 'https://photos.app.goo.gl/ejemplo-album-boda',
    albumButtonText: 'Subir tus fotos al álbum',
  },

}
