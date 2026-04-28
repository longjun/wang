import { Link } from "react-router";
import type { Route } from "./+types/blog";
import { getMDXComponents } from "~/components/mdx";
import { getBlogPost } from "~/lib/blog";

export function meta({ params }: Route.MetaArgs) {
  const slugs = params["*"]?.split("/").filter(Boolean) ?? [];
  const post = getBlogPost(slugs);

  if (!post) {
    return [{ title: "Post not found - Longjun.Wang" }];
  }

  return [
    { title: `${post.title} - Longjun.Wang` },
    post.description ? { name: "description", content: post.description } : {},
  ];
}

export default function BlogPost({ params }: Route.ComponentProps) {
  const slugs = params["*"]?.split("/").filter(Boolean) ?? [];
  const post = getBlogPost(slugs);

  if (!post) {
    throw new Response("Not Found", { status: 404 });
  }

  const MDXContent = post.Content;

  return (
    <>
      <Link
        className="text-sm text-gray-500 hover:text-gray-950 dark:hover:text-gray-50"
        to="/blog"
      >
        ← Back
      </Link>

      <article className="mt-10">
        <header className="mb-10 border-b border-gray-200 pb-8 dark:border-gray-800">
          <h1 className="font-serif-sc text-4xl font-bold tracking-tight text-gray-950 dark:text-gray-50">
            {post.title}
          </h1>
          {post.description ? (
            <p className="mt-4 text-sm leading-8 text-gray-600 dark:text-gray-300">
              {post.description}
            </p>
          ) : null}
        </header>

        <div className="prose-content">
          <MDXContent components={getMDXComponents()} />
        </div>
      </article>
    </>
  );
}
