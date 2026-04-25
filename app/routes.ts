import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("pages/home.tsx"),
  route("blog", "pages/blog-index.tsx"),
  route("blog/*", "pages/blog.tsx"),
  route("gallery", "pages/gallery.tsx"),
] satisfies RouteConfig;
