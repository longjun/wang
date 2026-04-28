import type { ComponentType } from "react";
import type { MDXComponents } from "mdx/types";

type BlogContentProps = {
  components?: MDXComponents;
};

type BlogFrontmatter = {
  title: string;
  date?: Date;
  description?: string;
};

type BlogModule = {
  default: ComponentType<BlogContentProps>;
  frontmatter: BlogFrontmatter;
};

export type BlogPost = {
  slug: string;
  slugs: string[];
  url: string;
  title: string;
  date?: Date;
  description?: string;
  Content: ComponentType<BlogContentProps>;
};

const modules = import.meta.glob<BlogModule>("../../content/blog/**/*.{md,mdx}", {
  eager: true,
  query: {
    collection: "blog",
  },
});

function keyToSlug(key: string) {
  return key
    .replace(/^\.\.\/\.\.\/content\/blog\//, "")
    .replace(/\.mdx?$/, "")
    .split("/")
    .filter((part) => part !== "index")
    .join("/");
}

export function getBlogPosts() {
  return Object.entries(modules)
    .map(([key, mod]) => {
      const slug = keyToSlug(key);

      return {
        slug,
        slugs: slug ? slug.split("/") : [],
        url: slug ? `/blog/${slug}` : "/blog",
        title: mod.frontmatter.title,
        date: mod.frontmatter.date,
        description: mod.frontmatter.description,
        Content: mod.default,
      } satisfies BlogPost;
    })
    .sort((a, b) => {
      const dateCompare = (b.date?.getTime() ?? 0) - (a.date?.getTime() ?? 0);
      return dateCompare || a.url.localeCompare(b.url);
    });
}

export function getBlogPost(slugs: string[]) {
  const slug = slugs.join("/");
  return getBlogPosts().find((post) => post.slug === slug);
}
