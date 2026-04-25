import { Fragment } from "react";
import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  useLocation,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

function Header() {
  const { pathname } = useLocation();
  const items = [
    { label: "Home", to: "/", active: pathname === "/" },
    { label: "Blog", to: "/blog", active: pathname === "/blog" || pathname.startsWith("/blog/") },
    { label: "Gallery", to: "/gallery", active: pathname === "/gallery" },
  ];

  return (
    <header className="mx-auto w-full max-w-3xl px-6 pt-8 font-code text-sm text-gray-600 dark:text-gray-300">
      <nav aria-label="Main navigation" className="flex gap-2">
        {items.map((item, index) => (
          <Fragment key={item.label}>
            {index > 0 ? <span aria-hidden="true">|</span> : null}
            {item.active ? (
              <span className="font-semibold text-gray-950 no-underline dark:text-gray-50">
                {item.label}
              </span>
            ) : (
              <Link
                className="underline underline-offset-4 hover:text-gray-950 dark:hover:text-gray-50"
                to={item.to}
              >
                {item.label}
              </Link>
            )}
          </Fragment>
        ))}
      </nav>
    </header>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-3xl px-6 py-16">
        <Outlet />
      </main>
      <footer className="mx-auto w-full max-w-3xl px-6 pb-10 pt-4 text-center font-code text-xs text-gray-500">
        ~*~ © 2026 by Longjun Wang. ~*~
      </footer>
    </>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404 ? "The requested page could not be found." : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <section className="container mx-auto p-4 pt-16">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full overflow-x-auto p-4">
          <code>{stack}</code>
        </pre>
      )}
    </section>
  );
}
