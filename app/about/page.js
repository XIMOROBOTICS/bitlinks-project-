import React from 'react'
import Link from 'next/link'

export default function About() {
  return (
    <main className='min-h-screen bg-gradient-to-b from-purple-950 via-purple-900 to-indigo-950 text-white py-20'>
      <div className='mx-auto max-w-6xl px-6'>
        <header className='relative mb-12'>
          <div className='absolute -top-10 -left-36 h-56 w-56 rounded-full bg-gradient-to-br from-purple-700/40 to-fuchsia-500/20 blur-3xl opacity-60 pointer-events-none' aria-hidden='true' />
          <div className='absolute -bottom-12 -right-24 h-48 w-48 rounded-full bg-gradient-to-tr from-indigo-700/30 to-cyan-400/10 blur-3xl opacity-50 pointer-events-none' aria-hidden='true' />

          <h1 className='relative z-10 text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-200'>About BitLinks</h1>
          <p className='relative z-10 mt-3 max-w-2xl text-lg text-white/75'>We make links beautiful, short, and share-ready — combining fast redirects, elegant design, and privacy-friendly analytics to help you share with confidence.</p>
        </header>

        <section className='grid gap-8 lg:grid-cols-2 lg:items-center'>
          <div className='rounded-2xl border border-white/8 bg-white/5 p-8 shadow-lg'>
            <h2 className='text-2xl font-bold'>Our mission</h2>
            <p className='mt-4 text-white/80'>BitLinks exists to simplify how people share and track links. We believe every link can be a tiny piece of brand identity — delightful, fast, and trustworthy.</p>
            <ul className='mt-6 space-y-3 text-sm text-white/80'>
              <li className='flex items-start gap-3'>
                <span className='inline-flex h-8 w-8 items-center justify-center rounded-lg bg-purple-600 text-white'>✓</span>
                <span>Design-first short links that look great on any platform.</span>
              </li>
              <li className='flex items-start gap-3'>
                <span className='inline-flex h-8 w-8 items-center justify-center rounded-lg bg-fuchsia-500 text-white'>✓</span>
                <span>Fast redirects and lightweight pages for maximum reliability.</span>
              </li>
              <li className='flex items-start gap-3'>
                <span className='inline-flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400 text-white'>✓</span>
                <span>Privacy-respecting analytics to help you measure impact.</span>
              </li>
            </ul>
          </div>

          <div className='rounded-2xl border border-white/8 bg-gradient-to-br from-white/5 to-transparent p-6 shadow-xl'>
            <h3 className='text-xl font-semibold'>Why BitLinks?</h3>
            <p className='mt-3 text-white/80'>A simple API, beautiful defaults, and flexible customization let you create links that match your voice and look professional everywhere.</p>
            <div className='mt-6 grid gap-4 sm:grid-cols-2'>
              <div className='rounded-lg bg-white/6 p-4'>
                <h4 className='font-semibold'>Branding</h4>
                <p className='mt-1 text-sm text-white/70'>Custom slugs and previews keep links on brand.</p>
              </div>
              <div className='rounded-lg bg-white/6 p-4'>
                <h4 className='font-semibold'>Speed</h4>
                <p className='mt-1 text-sm text-white/70'>Optimized redirects with minimal overhead.</p>
              </div>
            </div>

            <div className='mt-6 flex gap-3'>
              <Link href='/' className='rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-500 px-5 py-2 text-sm font-semibold text-white shadow-md'>
                Get started
              </Link>
              <Link href='/shorten' className='rounded-full border border-white/10 px-5 py-2 text-sm text-white/90'>
                Shorten a link
              </Link>
            </div>
          </div>
        </section>

        <section className='mt-12'>
          <h3 className='text-2xl font-bold'>Team & Values</h3>
          <p className='mt-3 text-white/80'>Small, focused, and design-first. We value speed, clarity, and user privacy.</p>

          <div className='mt-6 grid gap-6 sm:grid-cols-3'>
            <div className='rounded-xl bg-white/4 p-4 text-center transform transition hover:-translate-y-2 hover:shadow-lg'>
              <div className='mx-auto mb-3 h-14 w-14 rounded-full bg-purple-600 shadow-inner' />
              <h4 className='font-semibold'>Alex</h4>
              <p className='mt-1 text-xs text-white/70'>Product & Design</p>
            </div>
            <div className='rounded-xl bg-white/4 p-4 text-center transform transition hover:-translate-y-2 hover:shadow-lg'>
              <div className='mx-auto mb-3 h-14 w-14 rounded-full bg-fuchsia-500 shadow-inner' />
              <h4 className='font-semibold'>Sam</h4>
              <p className='mt-1 text-xs text-white/70'>Engineering</p>
            </div>
            <div className='rounded-xl bg-white/4 p-4 text-center transform transition hover:-translate-y-2 hover:shadow-lg'>
              <div className='mx-auto mb-3 h-14 w-14 rounded-full bg-cyan-400 shadow-inner' />
              <h4 className='font-semibold'>Riley</h4>
              <p className='mt-1 text-xs text-white/70'>Growth</p>
            </div>
          </div>
        </section>

        <section className='mt-12 rounded-2xl border border-white/8 bg-white/5 p-6 text-sm text-white/80'>
          <h4 className='font-semibold'>Want to contribute?</h4>
          <p className='mt-2'>We welcome feedback, issues, and pull requests. Check the GitHub repo for ways to help.</p>
          <div className='mt-4 flex flex-col gap-3 sm:flex-row sm:items-center'>
            <Link href='/github' className='inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm text-white transition hover:bg-white/18'>
              <svg className='h-4 w-4' viewBox='0 0 24 24' fill='currentColor' xmlns='http://www.w3.org/2000/svg'>
                <path d='M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.262.82-.583 0-.288-.01-1.05-.016-2.06-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.238 1.84 1.238 1.07 1.835 2.807 1.305 3.492.998.108-.775.418-1.305.76-1.605-2.665-.305-5.467-1.335-5.467-5.93 0-1.31.468-2.381 1.235-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.52 11.52 0 016.003 0c2.292-1.553 3.298-1.23 3.298-1.23.655 1.653.244 2.874.12 3.176.77.84 1.234 1.911 1.234 3.221 0 4.609-2.807 5.624-5.48 5.921.43.37.815 1.096.815 2.212 0 1.596-.014 2.882-.014 3.273 0 .323.216.699.825.58C20.565 21.796 24 17.301 24 12 24 5.373 18.627 0 12 0z'/>
              </svg>
              View repository
            </Link>
            <Link href='/shorten' className='inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-500 px-4 py-2 text-sm font-semibold text-white shadow-md'>
              Shorten a link
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}
