import type { Route } from "./+types/home";

export function meta(_args: Route.MetaArgs) {
  return [
    { title: "Longjun.Wang" },
    { name: "description", content: "AI, photography, and life." },
  ];
}

export default function Home() {
  return (
    <>
      <section className="mb-14 max-w-2xl space-y-5 font-code text-sm leading-7 text-gray-700 dark:text-gray-300">
        <p>~~~</p>
        <h2 className="text-base font-semibold text-gray-950 dark:text-gray-50">
          Who I Think I Am{" "}
          <span className="terminal-cursor" aria-hidden="true">
            █
          </span>
        </h2>
        <p>Hi, I&apos;m Longjun Wang — you can also call me Joe.</p>
        <p>
          I&apos;m a software developer with over 10 years of experience, with a deep and ongoing
          interest in technology and AI.
        </p>
        <p>Photography came into my life after I became a father.</p>
        <p>
          When my first child was born, I picked up a camera simply to document his growth — to
          capture those small, fleeting moments. What once felt ordinary gradually became something
          worth paying attention to: the light, an expression, a brief emotion.
        </p>
        <p>That&apos;s when photography truly began to mean something to me.</p>
        <p>
          Over the years, it has become more than just documentation — it&apos;s a way for me to
          slow down.
        </p>
        <p>To me, photography isn&apos;t about the gear, or even the final image.</p>
        <p>
          It&apos;s about the process slowing down, experimenting, and focusing on something small.
        </p>
        <p>
          It helps me step away from the intensity of the technical world, clear my mind, and return
          to the present moment.
        </p>
        <p>Keep moving ✌️</p>
        <p>~~~</p>
      </section>
    </>
  );
}
