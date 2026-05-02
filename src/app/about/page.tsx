export const metadata = { title: "About · Kochie Engineering / Studio" };

export default function About() {
  return (
    <main>
      <article className="max-w-(--container-prose) mx-auto px-4 md:px-8 py-20">
        <h1 className="text-[2rem] font-semibold tracking-tight">About the studio</h1>
        <div className="prose prose-neutral max-w-none dark:prose-invert mt-6">
          <p>
            Kochie Engineering is a Melbourne-based engineering studio of one — Rob Koch — building software for people who like software done well.
          </p>
          <p>
            The studio takes a small number of engineering engagements per year (AI security, AWS internals, systems work), ships small, sharp products, and writes about how it gets made.
          </p>
          <p>
            Looking for Rob the human — bio, talks, recent things? <a href="https://me.kochie.io">me.kochie.io →</a>
          </p>
          <p>
            Looking for the writing? <a href="https://blog.kochie.io">blog.kochie.io →</a>
          </p>
        </div>
      </article>
    </main>
  );
}
