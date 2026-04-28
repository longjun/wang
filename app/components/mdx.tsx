import type { MDXComponents } from "mdx/types";
import { ArticleImage } from "./ArticleImage";

export function getMDXComponents(components?: MDXComponents) {
  return {
    ArticleImage,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
