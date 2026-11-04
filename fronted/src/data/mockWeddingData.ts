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
    subtitle: '',
    groom: 'Gabriel',
    bride: 'Evelyn',
    date: '20.11.26',
    message: 'El amor es paciente, es bondadoso. No es envidioso ni jactancioso, no se envanece',
    imageSrc: '',
  },

  // Datos para Countdown
  countdown: {
    targetDate: '2026-11-20T18:00:00', // Fecha y hora exactas del evento
    title: 'Faltan Solo',
    finishedMessage: '¡Llegó el gran día!', // Mensaje al completar el conteo
  },

  // Datos Para EventDetails

  // Datos para EventDetails (usando tu estructura EventDetail[])
  events: {
    sectionTitle: 'Ceremonia y Recepcion',
    events: [
      {
        id: 'ceremony',
        title: 'Ceremonia Religiosa',
        time: '18:00 hrs',
        date: 'Sábado, 20 de Noviembre de 2026',
        locationName: 'Iglesia San Francisco de Sales',
        address: 'Av. Santa María 5600, Vitacura, Santiago',
        mapUrl: 'https://maps.google.com/?q=Iglesia+San+Francisco+de+Sales+Vitacura',
      },
      {
        id: 'party',
        title: 'Fiesta & Recepción',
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
    title: 'Confirmación de Asistencia',
    subtitle: 'Veni a celebrar con nosotros o pudrete, junto a apocalipsis, sape',
    deadlineText: 'Por favor confirmar antes del 1 de Octubre de 2026',
    onSubmit: (data: any) => {
      console.log('Datos de RSVP enviados (Mock):', data)
      alert(`¡Gracias ${data.guestName}! Tu respuesta ha sido enviada.`)
    },
  },


  // Datos para Gallery
  gallery: {
    sectionTitle: 'Nuestros Momentos',
    subtitle: '',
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
    dressCodeType: 'Etiqueta',
    description: 'Agradecemos asistir de traje para los hombres, y vestido para las mujeres.',
    colorPalette: ['#FAF8F5', '#C5A059', '#6E5D4F', '#2C3E50'], // Marfil, Dorado, Avellana, Azul Noche
    warningNote: 'Reservamos el color blanco exclusivamente para la novia.',
  },


  // Datos para AddToCalendar
  addToCalendar: {
      title: 'Boda de Carlos & Sofía',
      description: 'Acompáñanos a celebrar nuestra ceremonia y gran fiesta.',
      location: 'Casona Las Condes, Santiago, Chile',
      startDate: '2026-11-18T18:00:00',
      endDate: '2026-11-20T04:00:00',
  },


  // Datos para Itinerary
  itinerary: {
    sectionTitle: 'Cronograma',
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
        time: '19:30 hrs',
        title: 'Cóctel de Bienvenida',
        description: '',
        iconType: 'coctel',
      },
      {
        id: '3',
        time: '21:00 hrs',
        title: 'Cena & Brindis',
        description: '',
        iconType: 'dinner',
      },
      {
        id: '4',
        time: '23:00 hrs',
        title: 'Fiesta & Baile',
        description: '',
        iconType: 'party',
      },
      {
        id: '5',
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
    subtitle: 'Tu presencia es nuestro mejor regalo',
    message: 'Si deseas hacernos un presente, puedes realizar una transferencia o regalarnos un sobre el día del evento.',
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
