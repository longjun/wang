import type { ImgHTMLAttributes, ReactNode } from "react";
import { useLocation } from "react-router";

const responsiveWidths = [300, 720, 960, 1200, 2000];
const defaultResponsiveWidth = 1200;
const blogImagePrefix = "/images/blog/";

type ArticleImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "alt" | "className" | "src"> & {
  alt: string;
  caption?: ReactNode;
  className?: string;
  imageClassName?: string;
  src: string;
};

function joinClassName(...names: Array<string | undefined>) {
  return names.filter(Boolean).join(" ") || undefined;
}

function isRelativeSrc(src: string) {
  return !src.startsWith("/") && !src.startsWith("#") && !/^[a-z][a-z\d+.-]*:/i.test(src);
}

function normalizePath(path: string) {
  const parts: string[] = [];

  for (const part of path.split("/")) {
    if (!part || part === ".") {
      continue;
    }

    if (part === "..") {
      parts.pop();
      continue;
    }

    parts.push(part);
  }

  return parts.join("/");
}

function resolveBlogImageSrc(src: string, pathname: string) {
  if (!isRelativeSrc(src)) {
    return src;
  }

  const slug = pathname.replace(/^\/blog\/?/, "").replace(/\/$/, "");

  return slug ? `${blogImagePrefix}${normalizePath(`${slug}/${src}`)}` : src;
}

function getResponsiveImage(src: string, pathname: string) {
  const resolvedSrc = resolveBlogImageSrc(src, pathname);

  if (!resolvedSrc.startsWith(blogImagePrefix) || /-w\d+\.webp$/i.test(resolvedSrc)) {
    return undefined;
  }

  const extensionIndex = resolvedSrc.lastIndexOf(".");

  if (extensionIndex <= blogImagePrefix.length) {
    return undefined;
  }

  const baseSrc = resolvedSrc.slice(0, extensionIndex);

  return {
    src: `${baseSrc}-w${defaultResponsiveWidth}.webp`,
    srcSet: responsiveWidths.map((width) => `${baseSrc}-w${width}.webp ${width}w`).join(", "),
  };
}

export function ArticleImage({
  alt,
  caption,
  className,
  decoding,
  imageClassName,
  loading,
  sizes,
  src,
  srcSet,
  ...imgProps
}: ArticleImageProps) {
  const { pathname } = useLocation();
  const resolvedSrc = resolveBlogImageSrc(src, pathname);
  const responsiveImage = srcSet ? undefined : getResponsiveImage(src, pathname);
  const finalSrcSet = srcSet ?? responsiveImage?.srcSet;
  const finalCaption = caption ?? alt;

  return (
    <figure className={joinClassName("article-image", className)}>
      <img
        {...imgProps}
        alt={alt}
        className={imageClassName}
        decoding={decoding ?? "async"}
        loading={loading ?? "lazy"}
        sizes={sizes ?? (finalSrcSet ? "(max-width: 1200px) 100vw, 1200px" : undefined)}
        src={responsiveImage?.src ?? resolvedSrc}
        srcSet={finalSrcSet}
      />
      {finalCaption ? <figcaption>{finalCaption}</figcaption> : null}
    </figure>
  );
}
