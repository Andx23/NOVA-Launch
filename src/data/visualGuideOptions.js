export const visualGuideOptions = [
  {
    id: 'catalogo',
    number: '01',
    title: 'Catálogo de productos',
    shortDescription: 'Quiero presentar mis productos de forma clara y profesional.',
    image: '/images/visual-guide/catalogue-products.webp',
    imageAlt: 'Productos de cuidado personal sobre un fondo limpio',
    recommendationTitle: 'Claridad que inspira confianza.',
    recommendation: 'Te recomendamos fotografías de producto con fondos limpios, iluminación uniforme y encuadres consistentes. Este enfoque ayuda a comparar productos y apreciar sus características en una tienda online.',
    direction: 'FONDOS LIMPIOS · LUZ CONTROLADA · ENCUADRES CONSISTENTES',
    deliverables: ['Imágenes principales de producto', 'Vistas de detalles', 'Composiciones consistentes para catálogo'],
  },
  {
    id: 'redes',
    number: '02',
    title: 'Contenido para redes',
    shortDescription: 'Necesito imágenes que llamen la atención y comuniquen mi marca.',
    image: '/images/visual-guide/social-content.webp',
    imageAlt: 'Composición creativa de productos cosméticos',
    recommendationTitle: 'Una imagen que detiene el scroll.',
    recommendation: 'Te recomendamos fotografías con composiciones expresivas, color y elementos de contexto que transmitan la personalidad del producto. La dirección visual puede adaptarse a distintos formatos sociales.',
    direction: 'COMPOSICIÓN CREATIVA · COLOR · FORMATOS SOCIALES',
    deliverables: ['Imágenes de campaña', 'Composiciones verticales y cuadradas', 'Variaciones visuales para publicaciones'],
  },
  {
    id: 'lanzamiento',
    number: '03',
    title: 'Lanzamiento de producto',
    shortDescription: 'Voy a presentar un producto nuevo y quiero generar expectativa.',
    image: '/images/visual-guide/product-launch.webp',
    imageAlt: 'Frasco de fragancia en una fotografía de estilo editorial',
    recommendationTitle: 'Una presentación que crea expectativa.',
    recommendation: 'Te recomendamos una dirección de campaña con una imagen protagonista, iluminación intencional y una composición distintiva. El objetivo es presentar el producto con una personalidad reconocible.',
    direction: 'IMAGEN PROTAGONISTA · CONCEPTO · DIRECCIÓN DE CAMPAÑA',
    deliverables: ['Imagen principal de lanzamiento', 'Fotografías de concepto', 'Recursos visuales para comunicar la novedad'],
  },
]

export const getVisualGuideOption = (id) =>
  visualGuideOptions.find((option) => option.id === id) ?? visualGuideOptions[0]
