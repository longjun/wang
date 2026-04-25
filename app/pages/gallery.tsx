import { GalleryImage } from "~/components/GalleryImage";
import type { Route } from "./+types/gallery";
import { getGalleryImages } from "~/lib/gallery";

export function meta(_args: Route.MetaArgs) {
  return [
    { title: "Gallery - Longjun.Wang" },
    {
      name: "description",
      content: "a collection of moments shaped by light, patience, and attention.",
    },
  ];
}

export default function Gallery() {
  const images = getGalleryImages();

  return (
    <>
      <header className="mb-14">
        <h1 className="max-w-2xl font-code text-sm leading-7 text-gray-700 dark:text-gray-300">
          a collection of moments shaped by light, patience, and attention.
        </h1>
      </header>

      {images.length > 0 ? (
        <section aria-label="Photo gallery" className="grid grid-cols-4 gap-1">
          {images.map((image) => (
            <GalleryImage
              key={image.id}
              alt={image.alt}
              blurSrc={image.blurSrc}
              className="aspect-square w-full"
              height={image.height}
              src={image.src}
              width={image.width}
            />
          ))}
        </section>
      ) : (
        <p className="font-code text-sm text-gray-500">No photos yet.</p>
      )}
    </>
  );
}
