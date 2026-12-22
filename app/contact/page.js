import React from 'react'
import Link from 'next/link'

const page = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-900 via-purple-950 to-indigo-900 text-white py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-3xl bg-white/5 p-8 md:p-12 shadow-2xl">
          <div className="absolute -left-24 -top-16 h-56 w-56 rounded-full bg-gradient-to-br from-purple-700/40 to-fuchsia-500/20 blur-3xl opacity-60 pointer-events-none" aria-hidden="true" />
          <div className="absolute -right-24 -bottom-12 h-48 w-48 rounded-full bg-gradient-to-tr from-indigo-700/30 to-cyan-400/10 blur-3xl opacity-50 pointer-events-none" aria-hidden="true" />

          <header className="relative z-10 mb-8">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-200">Get in touch</h1>
            <p className="mt-2 max-w-2xl text-sm text-white/75">Questions, feedback, or a partnership idea? Send us a message and we&apos;ll get back within 1–2 business days.</p>
          </header>

          <div className="relative z-10 grid gap-8 md:grid-cols-2">
            <form className="rounded-xl bg-white/6 p-6 shadow-sm" action="#" method="POST">
              <div className="grid gap-4">
                <label className="text-xs text-white/80">Your name</label>
                <input name="name" required className="w-full rounded-md bg-white/5 px-4 py-2 text-white placeholder-white/40 ring-1 ring-white/6 focus:ring-2 focus:ring-purple-500 outline-none" placeholder="Jane Doe" />

                <label className="text-xs text-white/80">Email</label>
                <input name="email" type="email" required className="w-full rounded-md bg-white/5 px-4 py-2 text-white placeholder-white/40 ring-1 ring-white/6 focus:ring-2 focus:ring-purple-500 outline-none" placeholder="you@company.com" />

                <label className="text-xs text-white/80">Message</label>
                <textarea name="message" rows={6} required className="w-full resize-y rounded-md bg-white/5 px-4 py-3 text-white placeholder-white/40 ring-1 ring-white/6 focus:ring-2 focus:ring-purple-500 outline-none" placeholder="Tell us about your needs..."></textarea>

                <div className="flex items-center justify-between gap-4">
                  <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-500 px-5 py-2 text-sm font-semibold text-white shadow-lg hover:scale-[1.01] transition-transform">Send message</button>
                  <p className="text-xs text-white/60">Or email us at <a href="mailto:hello@bitlinks.example" className="text-white/90 underline">hello@bitlinks.example</a></p>
                </div>
              </div>
            </form>

            <aside className="rounded-xl bg-white/4 p-6 text-sm text-white/85 shadow-sm">
              <h3 className="font-semibold">Other ways to reach us</h3>
              <div className="mt-4 flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-purple-600/20 text-purple-100">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-18 8h18"/></svg>
                  </span>
                  <div>
                    <div className="text-sm font-medium">Email</div>
                    <a href="mailto:hello@bitlinks.example" className="text-xs text-white/70 hover:text-white">hello@bitlinks.example</a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-200">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 2v6M12 16v6M4.22 4.22L9 9m6 6l4.78 4.78M2 12h6m8 0h6"/></svg>
                  </span>
                  <div>
                    <div className="text-sm font-medium">Headquarters</div>
                    <div className="text-xs text-white/70">Remote · Worldwide</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/6 text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 20l9-5-9-5-9 5 9 5z"/></svg>
                  </span>
                  <div>
                    <div className="text-sm font-medium">GitHub</div>
                    <Link href="/github" className="text-xs text-white/70 hover:text-white">View our repo</Link>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-white/6 pt-4">
                <div className="text-xs text-white/70">Quick links</div>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <Link href="/shorten" className="inline-flex items-center gap-2 rounded-full bg-white/6 px-3 py-1 text-xs text-white">Shorten a link</Link>
                  <Link href="/about" className="inline-flex items-center gap-2 rounded-full border border-white/6 px-3 py-1 text-xs text-white/80">About</Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  )
}

export default page
