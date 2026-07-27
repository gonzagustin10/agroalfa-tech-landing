import { Section } from './ui/Section'
import { galleryImages } from '../data/galleryImages'

export function Gallery() {
  return (
    <Section id="galeria" tone="light">
      <Section.Header align="center">
        <Section.Eyebrow>Galería</Section.Eyebrow>
        <Section.Title>El campo, tal como es</Section.Title>
        <Section.Subtitle>
          Lotes, acopio y maquinaria: así vas a encontrar el campo el día que
          vengas a cargar.
        </Section.Subtitle>
      </Section.Header>

      <div className="mt-14 grid auto-rows-[220px] grid-cols-2 gap-4 lg:grid-cols-4">
        {galleryImages.map((image) => (
          <figure
            key={image.id}
            className={`group relative overflow-hidden rounded-2xl ${image.span ?? ''}`}
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 transition group-hover:opacity-100" />
            <figcaption className="absolute inset-x-0 bottom-0 translate-y-4 p-4 text-sm font-medium text-white opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              {image.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
