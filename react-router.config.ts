import { readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import type { Config } from "@react-router/dev/config";

function getBlogPaths() {
  const root = join(process.cwd(), "content/blog");
  const paths: string[] = [];

  function walk(dir: string) {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      const stat = statSync(path);

      if (stat.isDirectory()) {
        walk(path);
        continue;
      }

      if (!/\.mdx?$/.test(name)) {
        continue;
      }

      const slug = relative(root, path)
        .replace(/\.mdx?$/, "")
        .split(sep)
        .filter((part) => part !== "index")
        .join("/");

      paths.push(slug ? `/blog/${slug}` : "/blog");
    }
  }

  walk(root);
  return paths;
}

export default {
  ssr: false,
  async prerender() {
    return ["/", "/blog", "/gallery", ...getBlogPaths()];
  },
} satisfies Config;
