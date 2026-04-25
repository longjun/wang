import { Link } from "react-router";
import type { Route } from "./+types/blog-index";
import { getBlogPosts } from "~/lib/blog";

export function meta(_args: Route.MetaArgs) {
  return [
    { title: "Blog - Longjun.Wang" },
    { name: "description", content: "Notes on software, AI, photography, and life." },
  ];
}

export default function BlogIndex() {
  const posts = getBlogPosts();

  return (
    <>
      <header className="mb-14">
        <h1 className="max-w-2xl font-code text-sm leading-7 text-gray-700 dark:text-gray-300">
          thoughts shaped by code, curiosity, and slowing down.
        </h1>
      </header>

      <section
        aria-labelledby="posts-title"
        className="font-code text-sm leading-7 text-gray-700 dark:text-gray-300"
      >
        {posts.length > 0 ? (
          <ul className="space-y-2">
            {posts.map((post) => (
              <li key={post.url}>
                <span>- [ </span>
                <Link
                  className="underline underline-offset-4 hover:text-gray-950 dark:hover:text-gray-50"
                  to={post.url}
                >
                  {post.title}
                </Link>
                <span> ]({post.url})</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500">No posts yet.</p>
        )}
      </section>
    </>
  );
}
