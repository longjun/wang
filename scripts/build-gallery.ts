import { createHash, randomUUID } from "node:crypto";
import { access, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join, posix, relative, sep } from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const sourceDir = join(process.cwd(), "content/gallery");
const outputDir = join(process.cwd(), "public/gallery");
const generatedFile = join(process.cwd(), "app/lib/gallery.generated.ts");

const imagePattern = /\.(avif|jpe?g|png|webp)$/i;

type GalleryImage = {
  alt: string;
  blurSrc: string;
  height: number;
  id: string;
  src: string;
  width: number;
};

type GalleryImageCacheEntry = GalleryImage & {
  hash: string;
};

type ProcessedGalleryImage = GalleryImageCacheEntry & {
  generated: boolean;
};

function toPosixPath(path: string) {
  return path.split(sep).join("/");
}

function toAlt(path: string) {
  return posix.basename(path, posix.extname(path)).replace(/[-_]+/g, " ").trim() || "Photo";
}

async function walk(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const nestedFiles = await Promise.all(
    entries.map(async (entry) => {
      if (entry.name.startsWith(".")) {
        return [];
      }

      const path = join(dir, entry.name);

      if (entry.isDirectory()) {
        return entry.name === "blur" ? [] : walk(path);
      }

      return entry.isFile() && imagePattern.test(entry.name) ? [path] : [];
    }),
  );

  return nestedFiles.flat();
}

async function walkFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true }).catch(() => []);
  const nestedFiles = await Promise.all(
    entries.map(async (entry) => {
      const path = join(dir, entry.name);

      if (entry.isDirectory()) {
        return walkFiles(path);
      }

      return entry.isFile() ? [path] : [];
    }),
  );

  return nestedFiles.flat();
}

async function pathExists(path: string) {
  return access(path)
    .then(() => true)
    .catch(() => false);
}

async function getFileHash(file: string) {
  const buffer = await readFile(file);
  return createHash("sha256").update(buffer).digest("hex");
}

async function writeFileIfChanged(file: string, content: string) {
  const current = await readFile(file, "utf8").catch(() => undefined);

  if (current === content) {
    return false;
  }

  await writeFile(file, content);
  return true;
}

function galleryUrlToOutputPath(url: string) {
  const prefix = "/gallery/";

  if (!url.startsWith(prefix)) {
    return undefined;
  }

  return join(outputDir, url.slice(prefix.length));
}

function createOutputRelativePath(sourceRelativePath: string) {
  const directory = posix.dirname(sourceRelativePath);
  const filename = `${randomUUID()}.webp`;

  return directory === "." ? filename : `${directory}/${filename}`;
}

async function readCache() {
  try {
    const module = (await import(pathToFileURL(generatedFile).href)) as {
      galleryImageCache?: GalleryImageCacheEntry[];
    };

    return new Map((module.galleryImageCache ?? []).map((image) => [image.id, image]));
  } catch {
    return new Map<string, GalleryImageCacheEntry>();
  }
}

async function processImage(
  file: string,
  cache: Map<string, GalleryImageCacheEntry>,
): Promise<ProcessedGalleryImage> {
  const relativePath = toPosixPath(relative(sourceDir, file));
  const hash = await getFileHash(file);
  const cached = cache.get(relativePath);
  const cachedOutputPath = cached?.hash === hash ? galleryUrlToOutputPath(cached.src) : undefined;
  const cachedThumbPath =
    cached?.hash === hash ? galleryUrlToOutputPath(cached.blurSrc) : undefined;
  const outputRelativePath = cachedOutputPath
    ? toPosixPath(relative(outputDir, cachedOutputPath))
    : createOutputRelativePath(relativePath);
  const thumbRelativePath = cachedThumbPath
    ? toPosixPath(relative(outputDir, cachedThumbPath))
    : `thumbs/${outputRelativePath}`;
  const fullOutputPath = join(outputDir, outputRelativePath);
  const thumbOutputPath = join(outputDir, thumbRelativePath);
  const src = `/gallery/${outputRelativePath}`;
  const blurSrc = `/gallery/${thumbRelativePath}`;

  await Promise.all([
    mkdir(dirname(fullOutputPath), { recursive: true }),
    mkdir(dirname(thumbOutputPath), { recursive: true }),
  ]);

  const outputReady =
    cached?.hash === hash &&
    cachedOutputPath !== undefined &&
    cachedThumbPath !== undefined &&
    (await pathExists(cachedOutputPath)) &&
    (await pathExists(cachedThumbPath));

  if (outputReady) {
    return {
      id: relativePath,
      alt: toAlt(relativePath),
      src,
      blurSrc,
      width: cached.width,
      height: cached.height,
      hash,
      generated: false,
    };
  }

  const metadata = await sharp(file).rotate().metadata();

  if (!metadata.width || !metadata.height) {
    throw new Error(`Cannot read image size: ${relativePath}`);
  }

  await Promise.all([
    sharp(file).rotate().webp({ quality: 82 }).toFile(fullOutputPath),
    sharp(file)
      .rotate()
      .resize(40, 40, { fit: "cover" })
      .webp({ quality: 45 })
      .toFile(thumbOutputPath),
  ]);

  return {
    id: relativePath,
    alt: toAlt(relativePath),
    src,
    blurSrc,
    width: metadata.width,
    height: metadata.height,
    hash,
    generated: true,
  };
}

function renderGalleryImage(image: GalleryImage) {
  return `  {
    id: ${JSON.stringify(image.id)},
    alt: ${JSON.stringify(image.alt)},
    src: ${JSON.stringify(image.src)},
    blurSrc: ${JSON.stringify(image.blurSrc)},
    width: ${image.width},
    height: ${image.height},
  }`;
}

function renderCacheImage(image: GalleryImageCacheEntry) {
  return `  {
    id: ${JSON.stringify(image.id)},
    alt: ${JSON.stringify(image.alt)},
    src: ${JSON.stringify(image.src)},
    blurSrc: ${JSON.stringify(image.blurSrc)},
    width: ${image.width},
    height: ${image.height},
    hash: ${JSON.stringify(image.hash)},
  }`;
}

function renderGeneratedFile(images: GalleryImageCacheEntry[]) {
  const items = images.map((image) => renderGalleryImage(image)).join(",\n");
  const cacheItems = images.map((image) => renderCacheImage(image)).join(",\n");

  return `export type GalleryImage = {\n  alt: string;\n  blurSrc: string;\n  height: number;\n  id: string;\n  src: string;\n  width: number;\n};\n\nexport type GalleryImageCacheEntry = GalleryImage & {\n  hash: string;\n};\n\nexport const galleryImages = [\n${items}${items ? "," : ""}\n] satisfies GalleryImage[];\n\nexport const galleryImageCache = [\n${cacheItems}${cacheItems ? "," : ""}\n] satisfies GalleryImageCacheEntry[];\n`;
}

async function main() {
  const files = (await walk(sourceDir)).sort((a, b) => a.localeCompare(b));
  const cache = await readCache();

  await mkdir(outputDir, { recursive: true });

  const processedImages = await Promise.all(files.map((file) => processImage(file, cache)));
  const images = processedImages.map(({ generated: _generated, ...image }) => image);
  const keepFiles = new Set(
    images
      .flatMap((image) => [
        galleryUrlToOutputPath(image.src),
        galleryUrlToOutputPath(image.blurSrc),
      ])
      .filter((file): file is string => file !== undefined),
  );
  const staleFiles = (await walkFiles(outputDir)).filter((file) => !keepFiles.has(file));
  const generatedContent = renderGeneratedFile(images);

  await Promise.all(staleFiles.map((file) => rm(file, { force: true })));
  await writeFileIfChanged(generatedFile, generatedContent);

  const generatedCount = processedImages.filter((image) => image.generated).length;
  console.log(
    `Generated ${images.length} gallery images (${generatedCount} updated, ${
      images.length - generatedCount
    } reused).`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
