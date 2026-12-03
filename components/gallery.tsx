import Image from "next/image"

import { photos } from "@/lib/data/site"

export function Gallery() {
  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {photos.map((photo) => (
        <li key={photo.id} className="group">
          <figure
            className="relative overflow-hidden"
            style={{ aspectRatio: photo.aspect }}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              unoptimized
            />
          </figure>
          <figcaption className="mt-2 flex items-baseline justify-between text-sm text-muted-foreground">
            <span>{photo.caption}</span>
          </figcaption>
        </li>
      ))}
    </ul>
  )
}
