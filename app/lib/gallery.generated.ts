export type GalleryImage = {
  alt: string;
  blurSrc: string;
  height: number;
  id: string;
  src: string;
  width: number;
};

export type GalleryImageCacheEntry = GalleryImage & {
  hash: string;
};

export const galleryImages = [
  {
    id: "sample-01.jpg",
    alt: "sample 01",
    src: "/gallery/abe3cd9a-446f-43d7-ab75-997de3a479bc.webp",
    blurSrc: "/gallery/thumbs/abe3cd9a-446f-43d7-ab75-997de3a479bc.webp",
    width: 1200,
    height: 1200,
  },
  {
    id: "sample-02.jpg",
    alt: "sample 02",
    src: "/gallery/4566ba3d-9405-488d-acde-defbb529be7e.webp",
    blurSrc: "/gallery/thumbs/4566ba3d-9405-488d-acde-defbb529be7e.webp",
    width: 1200,
    height: 1200,
  },
  {
    id: "sample-03.jpg",
    alt: "sample 03",
    src: "/gallery/d7846fe5-7da2-40bb-b780-f07ee4705b31.webp",
    blurSrc: "/gallery/thumbs/d7846fe5-7da2-40bb-b780-f07ee4705b31.webp",
    width: 1200,
    height: 1200,
  },
  {
    id: "sample-04.jpg",
    alt: "sample 04",
    src: "/gallery/b57f20f5-8c8a-404c-bf60-705fdc58b20a.webp",
    blurSrc: "/gallery/thumbs/b57f20f5-8c8a-404c-bf60-705fdc58b20a.webp",
    width: 1200,
    height: 1200,
  },
  {
    id: "sample-05.jpg",
    alt: "sample 05",
    src: "/gallery/5b4613cb-baf1-4313-a182-96df0f482a79.webp",
    blurSrc: "/gallery/thumbs/5b4613cb-baf1-4313-a182-96df0f482a79.webp",
    width: 1200,
    height: 1200,
  },
  {
    id: "sample-06.jpg",
    alt: "sample 06",
    src: "/gallery/91cdfa8d-92a9-4c05-b758-d0ecac04d2cc.webp",
    blurSrc: "/gallery/thumbs/91cdfa8d-92a9-4c05-b758-d0ecac04d2cc.webp",
    width: 1200,
    height: 1200,
  },
  {
    id: "sample-07.jpg",
    alt: "sample 07",
    src: "/gallery/2c33065e-d4cc-45c8-85a6-dc12e533e74c.webp",
    blurSrc: "/gallery/thumbs/2c33065e-d4cc-45c8-85a6-dc12e533e74c.webp",
    width: 1200,
    height: 1200,
  },
  {
    id: "sample-08.jpg",
    alt: "sample 08",
    src: "/gallery/88e91e30-2525-453e-8e9b-c3e7aa17a9a8.webp",
    blurSrc: "/gallery/thumbs/88e91e30-2525-453e-8e9b-c3e7aa17a9a8.webp",
    width: 1200,
    height: 1200,
  },
] satisfies GalleryImage[];

export const galleryImageCache = [
  {
    id: "sample-01.jpg",
    alt: "sample 01",
    src: "/gallery/abe3cd9a-446f-43d7-ab75-997de3a479bc.webp",
    blurSrc: "/gallery/thumbs/abe3cd9a-446f-43d7-ab75-997de3a479bc.webp",
    width: 1200,
    height: 1200,
    hash: "5c97221a9d5cd2565bf9eaab844e802e3c07a34e96038a2dd5a1fa0915edaa61",
  },
  {
    id: "sample-02.jpg",
    alt: "sample 02",
    src: "/gallery/4566ba3d-9405-488d-acde-defbb529be7e.webp",
    blurSrc: "/gallery/thumbs/4566ba3d-9405-488d-acde-defbb529be7e.webp",
    width: 1200,
    height: 1200,
    hash: "cdaeae2391715e288ee7313f17bb707d3b30f0bf3c3c3773808de4fd333fa45d",
  },
  {
    id: "sample-03.jpg",
    alt: "sample 03",
    src: "/gallery/d7846fe5-7da2-40bb-b780-f07ee4705b31.webp",
    blurSrc: "/gallery/thumbs/d7846fe5-7da2-40bb-b780-f07ee4705b31.webp",
    width: 1200,
    height: 1200,
    hash: "120cc1e430774a3d1b536f3ba06d01152bcb8159c5f022212be3c8812bd5f5ae",
  },
  {
    id: "sample-04.jpg",
    alt: "sample 04",
    src: "/gallery/b57f20f5-8c8a-404c-bf60-705fdc58b20a.webp",
    blurSrc: "/gallery/thumbs/b57f20f5-8c8a-404c-bf60-705fdc58b20a.webp",
    width: 1200,
    height: 1200,
    hash: "bb3c6fc95937e06fc00e613fd0a4789f58c920c0dc444ed38ab763ff5df140df",
  },
  {
    id: "sample-05.jpg",
    alt: "sample 05",
    src: "/gallery/5b4613cb-baf1-4313-a182-96df0f482a79.webp",
    blurSrc: "/gallery/thumbs/5b4613cb-baf1-4313-a182-96df0f482a79.webp",
    width: 1200,
    height: 1200,
    hash: "8af0bb2569835b9d0b384528fb35be30e4fa38ff1057649551911308c7a60dc2",
  },
  {
    id: "sample-06.jpg",
    alt: "sample 06",
    src: "/gallery/91cdfa8d-92a9-4c05-b758-d0ecac04d2cc.webp",
    blurSrc: "/gallery/thumbs/91cdfa8d-92a9-4c05-b758-d0ecac04d2cc.webp",
    width: 1200,
    height: 1200,
    hash: "214c7a3fdf060b3127a7806fb087bbaf00596e05ce02dd1a142bc8961d305a2b",
  },
  {
    id: "sample-07.jpg",
    alt: "sample 07",
    src: "/gallery/2c33065e-d4cc-45c8-85a6-dc12e533e74c.webp",
    blurSrc: "/gallery/thumbs/2c33065e-d4cc-45c8-85a6-dc12e533e74c.webp",
    width: 1200,
    height: 1200,
    hash: "8fe8719bd76ccccbd9964377abd520c1be1ce06b590843a25c62b0c2cd517948",
  },
  {
    id: "sample-08.jpg",
    alt: "sample 08",
    src: "/gallery/88e91e30-2525-453e-8e9b-c3e7aa17a9a8.webp",
    blurSrc: "/gallery/thumbs/88e91e30-2525-453e-8e9b-c3e7aa17a9a8.webp",
    width: 1200,
    height: 1200,
    hash: "52c3925f685ec82727e757ee8da65479b14e0b5954ea7256d2d86a6ff21a4657",
  },
] satisfies GalleryImageCacheEntry[];
