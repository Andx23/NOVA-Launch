import { visualGuideOptions } from './visualGuideOptions.js'

export const pricingPackages = {
  catalogo: {
    id: 'catalogo',
    name: 'Catálogo esencial',
    price: 249000,
    includedPhotos: 5,
    extraPhoto: 35000,
    description: 'Fotografías limpias y consistentes para presentar tus productos.',
    includes: ['5 fotografías finales', 'Fondo y luz controlados', 'Edición básica'],
  },
  redes: {
    id: 'redes',
    name: 'Contenido social',
    price: 329000,
    includedPhotos: 5,
    extraPhoto: 40000,
    description: 'Imágenes expresivas para comunicar la personalidad de tu marca.',
    includes: ['5 fotografías finales', 'Dirección visual creativa', 'Formatos para redes'],
  },
  lanzamiento: {
    id: 'lanzamiento',
    name: 'Lanzamiento editorial',
    price: 549000,
    includedPhotos: 8,
    extraPhoto: 55000,
    description: 'Una propuesta visual con concepto para presentar una novedad.',
    includes: ['8 fotografías finales', 'Concepto y dirección visual', 'Imagen principal de campaña'],
  },
}

export const pricingOptions = visualGuideOptions.map((option) => ({
  ...option,
  ...pricingPackages[option.id],
}))

export const formatCOP = (amount) =>
  new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(amount)
