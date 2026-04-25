import { useEffect, useRef, useState } from "react";

type GalleryImageProps = {
  alt: string;
  blurSrc: string;
  className?: string;
  height?: number;
  src: string;
  width?: number;
};

export function GalleryImage({
  alt,
  blurSrc,
  className = "",
  height = 600,
  src,
  width = 600,
}: GalleryImageProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (imageRef.current?.complete) {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <button
        aria-label={`Open ${alt}`}
        className={`relative block overflow-hidden bg-gray-200 text-left outline-none select-none focus:outline-none active:outline-none dark:bg-gray-800 ${className}`}
        onClick={() => setOpen(true)}
        type="button"
      >
        <img
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full scale-105 object-cover blur-xl transition-opacity duration-500 ${loaded ? "opacity-0" : "opacity-100"}`}
          decoding="async"
          height={height}
          loading="lazy"
          src={blurSrc}
          width={width}
        />

        <img
          ref={imageRef}
          alt={alt}
          className={`relative h-full w-full cursor-zoom-in object-cover transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
          decoding="async"
          height={height}
          loading="lazy"
          onError={() => setLoaded(true)}
          onLoad={() => setLoaded(true)}
          src={src}
          width={width}
        />
      </button>

      {open ? (
        <div
          aria-modal="true"
          className="gallery-lightbox-backdrop fixed inset-0 z-50 flex items-center justify-center bg-white/80 p-4 backdrop-blur-md"
          onClick={() => setOpen(false)}
          role="dialog"
        >
          <img
            alt={alt}
            className="gallery-lightbox-image max-h-[90vh] max-w-[90vw] select-none object-contain"
            decoding="async"
            onClick={(event) => event.stopPropagation()}
            src={src}
          />
        </div>
      ) : null}
    </>
  );
}
