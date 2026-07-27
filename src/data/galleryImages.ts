import type { GalleryImage } from '../types'

// Fotos reales de campo con licencia libre (Wikimedia Commons, CDN estable).
// Verificadas visualmente una por una antes de usarlas. Reemplazar por fotos
// propias del campo y del acopio en Gregoria Pérez de Denis cuando estén disponibles.
export const galleryImages: GalleryImage[] = [
  {
    id: 'aerial-irrigation',
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/NRCS-EQIP_Water_Wise_Irrigation_at_Schirmer_Farms_%2820200728-NRCS-LSC-0168%29.jpg/1280px-NRCS-EQIP_Water_Wise_Irrigation_at_Schirmer_Farms_%2820200728-NRCS-LSC-0168%29.jpg',
    alt: 'Vista aérea de lote bajo riego por pivote',
    caption: 'Más de 200 hectáreas bajo riego y secano',
    span: 'col-span-2',
  },
  {
    id: 'baler-machinery',
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Tractor_and_Baler%2C_Lendalfoot_-_geograph.org.uk_-_6584770.jpg/1280px-Tractor_and_Baler%2C_Lendalfoot_-_geograph.org.uk_-_6584770.jpg',
    alt: 'Tractor con enfardadora trabajando en el lote',
    caption: 'Enfardado con maquinaria propia',
  },
  {
    id: 'front-loader',
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Tractor_picking_up_bale.jpg/1280px-Tractor_picking_up_bale.jpg',
    alt: 'Tractor con pala frontal levantando un fardo',
    caption: 'Carga con pala frontal para el transporte',
  },
  {
    id: 'round-bales-field',
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Bottes_de_foin_%C3%A0_Apremont_au_coucher_de_soleil_%28mai_2026%29.JPG/1280px-Bottes_de_foin_%C3%A0_Apremont_au_coucher_de_soleil_%28mai_2026%29.JPG',
    alt: 'Rollos de alfalfa en el campo',
    caption: 'Rollos listos para retirar',
  },
  {
    id: 'loading-wagon',
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Tractor_Loading_Small_Square_Bales_Onto_Wagon.jpg/1280px-Tractor_Loading_Small_Square_Bales_Onto_Wagon.jpg',
    alt: 'Tractor estibando fardos en un acoplado',
    caption: 'Estibado directo en tu acoplado',
  },
  {
    id: 'stacked-storage',
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Neatly_stacked_bales_at_Ryefield_Farm_-_geograph.org.uk_-_2635916.jpg/1280px-Neatly_stacked_bales_at_Ryefield_Farm_-_geograph.org.uk_-_2635916.jpg',
    alt: 'Fardos estibados prolijamente en el acopio',
    caption: 'Acopio prolijo a la espera de retiro',
  },
]
