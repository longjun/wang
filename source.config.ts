import { z } from "zod";
import { defineConfig, defineDocs, frontmatterSchema } from "fumadocs-mdx/config";

export const blog = defineDocs({
  dir: "content/blog",
  docs: {
    schema: frontmatterSchema.extend({
      date: z.coerce.date().optional(),
    }),
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
});

export default defineConfig({
  mdxOptions: {
    rehypeCodeOptions: {
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
      langs: ["bash", "css", "json", "js", "jsx", "md", "mdx", "ts", "tsx"],
      defaultLanguage: "txt",
    },
  },
});
