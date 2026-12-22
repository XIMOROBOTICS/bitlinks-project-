import Link from "next/link";

const repositoryUrl = "https://github.com/arifali82/Pocket-courses";

export default function GitHubPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-purple-950 via-purple-900 to-indigo-950 px-6 py-16 text-white">
      <section className="w-full max-w-2xl rounded-2xl border border-white/10 bg-white/5 p-8 text-center shadow-xl">
        <h1 className="text-3xl font-extrabold">BitLinks on GitHub</h1>
        <p className="mt-4 text-white/75">
          Explore the source code, report an issue, or contribute to the project.
        </p>
        <a
          href={repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
        >
          View the repository
        </a>
        <div className="mt-6">
          <Link href="/" className="text-sm text-purple-200 underline">
            Back to BitLinks
          </Link>
        </div>
      </section>
    </main>
  );
}
