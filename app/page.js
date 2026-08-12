import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className='min-h-screen bg-gradient-to-b from-purple-950 via-purple-900 to-indigo-950 text-white'>
      <section className='relative overflow-hidden'>
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(139,92,246,0.25),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.18),_transparent_25%)]' />
        <div className='relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-24 lg:px-8'>
          <div className='max-w-3xl'>
            <p className='mb-4 inline-flex rounded-full bg-white/10 px-4 py-1 text-sm uppercase tracking-[0.3em] text-purple-200'>Launch faster</p>
            <h1 className='text-5xl font-extrabold tracking-tight text-white sm:text-6xl'>Create short links that look amazing and load instantly.</h1>
            <p className='mt-6 text-lg leading-8 text-purple-200/90'>Turn long URLs into beautiful, memorable links with BitLinks. Share faster, track smarter, and keep every link on brand.</p>
            <div className='mt-10 flex flex-col gap-4 sm:flex-row sm:items-center'>
              <Link
                href='/shorten'
                className='inline-flex items-center gap-3 rounded-full px-8 py-3 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-500 shadow-[0_20px_60px_-20px_rgba(99,102,241,0.35)] transition transform duration-300 hover:-translate-y-1 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-400/30'
              >
                <svg xmlns='http://www.w3.org/2000/svg' className='h-4 w-4 text-white' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth={1.5}>
                  <path strokeLinecap='round' strokeLinejoin='round' d='M5 12h14M12 5l7 7-7 7' />
                </svg>
                Try Now
                <span className='ml-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-xs text-white/90'>New</span>
              </Link>

              <Link
                href='/github'
                target='_blank'
                rel='noreferrer'
                className='inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/6 px-6 py-3 text-sm font-semibold text-white transition transform duration-300 hover:scale-105 hover:bg-white/18 focus:outline-none focus:ring-2 focus:ring-white/20'
              >
                <svg role='img' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' className='h-4 w-4 text-white' fill='currentColor'>
                  <path d='M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.262.82-.583 0-.288-.01-1.05-.016-2.06-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.238 1.84 1.238 1.07 1.835 2.807 1.305 3.492.998.108-.775.418-1.305.76-1.605-2.665-.305-5.467-1.335-5.467-5.93 0-1.31.468-2.381 1.235-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23a11.52 11.52 0 016.003 0c2.292-1.553 3.298-1.23 3.298-1.23.655 1.653.244 2.874.12 3.176.77.84 1.234 1.911 1.234 3.221 0 4.609-2.807 5.624-5.48 5.921.43.37.815 1.096.815 2.212 0 1.596-.014 2.882-.014 3.273 0 .323.216.699.825.58C20.565 21.796 24 17.301 24 12 24 5.373 18.627 0 12 0z' />
                </svg>
                View on GitHub
              </Link>
            </div>
          </div>

          <div className='mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
            <div className='rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_24px_80px_-48px_rgba(255,255,255,0.45)] backdrop-blur-xl'>
              <h2 className='text-xl font-semibold text-white'>Beautiful links</h2>
              <p className='mt-3 text-sm leading-6 text-purple-200/90'>Create custom short links with clean styling and a professional finish.</p>
            </div>
            <div className='rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_24px_80px_-48px_rgba(255,255,255,0.45)] backdrop-blur-xl'>
              <h2 className='text-xl font-semibold text-white'>Fast sharing</h2>
              <p className='mt-3 text-sm leading-6 text-purple-200/90'>Keep your URLs compact and share-ready across social media and email.</p>
            </div>
            <div className='rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_24px_80px_-48px_rgba(255,255,255,0.45)] backdrop-blur-xl'>
              <h2 className='text-xl font-semibold text-white'>Secure & reliable</h2>
              <p className='mt-3 text-sm leading-6 text-purple-200/90'>Built to handle every click with smooth performance and strong visuals.</p>
            </div>
          </div>
        </div>
      </section>

      <section className='mx-auto max-w-7xl px-6 py-20 lg:px-8'>
        <div className='grid gap-10 lg:grid-cols-2 lg:items-center'>
          <div className='rounded-3xl border border-white/10 bg-white/5 p-8 shadow-xl shadow-black/20 backdrop-blur-xl'>
            <span className='inline-flex items-center rounded-full bg-purple-700/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-white'>Powered by BitLinks</span>
            <h2 className='mt-6 text-3xl font-bold text-white'>A better way to shorten links</h2>
            <p className='mt-4 text-base leading-7 text-purple-200/90'>Use BitLinks to convert unwieldy URLs into attractive shortcuts, perfect for social posts, newsletters, and product pages.</p>
            <ul className='mt-8 space-y-4 text-sm text-purple-100/90'>
              <li className='flex items-start gap-3'>
                <span className='mt-1 inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-fuchsia-500/20 text-fuchsia-200'>✓</span>
                <span>Easy one-click creation with sleek design.</span>
              </li>
              <li className='flex items-start gap-3'>
                <span className='mt-1 inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-cyan-400/20 text-cyan-200'>✓</span>
                <span>Responsive preview that looks great on every device.</span>
              </li>
              <li className='flex items-start gap-3'>
                <span className='mt-1 inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-violet-500/20 text-violet-200'>✓</span>
                <span>Elegant purple theme designed for modern brands.</span>
              </li>
            </ul>
          </div>

          <div className='rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-6 shadow-[0_40px_80px_-45px_rgba(255,255,255,0.35)]'>
            <div className='rounded-[1.75rem] bg-[#1f0c43] p-8 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]'>
              <div className='mb-6 flex items-center justify-between gap-4'>
                <div>
                  <p className='text-xs uppercase tracking-[0.3em] text-purple-300/70'>Live preview</p>
                  <h3 className='mt-2 text-2xl font-bold text-white'>Shorten a link in seconds</h3>
                </div>
                <div className='rounded-2xl border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-white/70'>New</div>
              </div>
              <div className='space-y-4'>
                <div className='rounded-3xl bg-white/5 p-4 text-sm text-purple-100 shadow-sm shadow-black/20'>https://example.com/your-long-url</div>
                <div className='rounded-3xl bg-black/20 p-4 text-sm text-white/80'>https://bitlinks.app/short</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
