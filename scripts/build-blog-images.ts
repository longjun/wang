import { mkdir, readdir, rm, stat } from "node:fs/promises";
import { dirname, join, posix, relative, sep } from "node:path";
import sharp from "sharp";

const sourceDir = join(process.cwd(), "content/blog");
const outputDir = join(process.cwd(), "public/images/blog");
const widths = [300, 720, 960, 1200, 2000];
const imagePattern = /\.(avif|jpe?g|png|webp)$/i;

function toPosixPath(path: string) {
  return path.split(sep).join("/");
}

async function walkImages(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true }).catch(() => []);
  const nestedFiles = await Promise.all(
    entries.map(async (entry) => {
      if (entry.name.startsWith(".")) {
        return [];
      }

      const path = join(dir, entry.name);

      if (entry.isDirectory()) {
        return walkImages(path);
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

function getOutputPaths(file: string) {
  const relativePath = toPosixPath(relative(sourceDir, file));
  const extension = posix.extname(relativePath);
  const basePath = relativePath.slice(0, -extension.length);

  return widths.map((width) => join(outputDir, `${basePath}-w${width}.webp`));
}

async function outputsAreFresh(file: string, outputPaths: string[]) {
  const sourceStat = await stat(file);
  const outputStats = await Promise.all(outputPaths.map((path) => stat(path).catch(() => null)));

  return outputStats.every((outputStat) => outputStat && outputStat.mtimeMs >= sourceStat.mtimeMs);
}

async function processImage(file: string) {
  const outputPaths = getOutputPaths(file);

  if (await outputsAreFresh(file, outputPaths)) {
    return { generated: false, outputPaths };
  }

  await Promise.all(outputPaths.map((path) => mkdir(dirname(path), { recursive: true })));
  await Promise.all(
    outputPaths.map((path, index) =>
      sharp(file).rotate().resize({ width: widths[index] }).webp({ quality: 82 }).toFile(path),
    ),
  );

  return { generated: true, outputPaths };
}

async function main() {
  const files = (await walkImages(sourceDir)).sort((a, b) => a.localeCompare(b));

  await mkdir(outputDir, { recursive: true });

  const processedImages = await Promise.all(files.map((file) => processImage(file)));
  const keepFiles = new Set(processedImages.flatMap((image) => image.outputPaths));
  const staleFiles = (await walkFiles(outputDir)).filter((file) => !keepFiles.has(file));

  await Promise.all(staleFiles.map((file) => rm(file, { force: true })));

  const generatedCount = processedImages.filter((image) => image.generated).length;
  console.log(
    `Generated ${processedImages.length} blog images (${generatedCount} updated, ${
      processedImages.length - generatedCount
    } reused).`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
