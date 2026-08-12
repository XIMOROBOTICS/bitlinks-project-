import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className='sticky top-0 z-50 w-full border-b border-white/10 bg-gradient-to-r from-purple-800 via-violet-900 to-indigo-950 shadow-2xl shadow-black/20 backdrop-blur-xl'>
      <div className='mx-auto flex h-16 max-w-7xl items-center justify-between px-4 text-white'>
        <div className='flex items-center gap-3'>
          <div className='inline-flex h-12 w-12 items-center justify-center rounded-3xl bg-white/10 text-2xl font-black text-white shadow-lg shadow-white/10 ring-1 ring-white/20'>
            B
          </div>
          <div className='flex flex-col leading-tight'>
            <span className='text-lg font-extrabold tracking-wide'>BitLinks</span>
            <span className='text-xs uppercase tracking-[0.24em] text-white/60'>shorten links in style</span>
          </div>
        </div>

        <div className='flex items-center gap-6'>
          <ul className='hidden gap-2 text-sm font-semibold  tracking-[0.1em] text-white md:flex'>
            <li>
              <Link href='/' className='rounded-full px-3 py-2 transition duration-200 hover:bg-white/10 hover:text-white'>Home</Link>
            </li>
            <li>
              <Link href='/shorten' className='rounded-full px-3 py-2 transition duration-200 hover:bg-white/10 hover:text-white'>Shorten</Link>
            </li>
            <li>
              <Link href='/about' className='rounded-full px-3 py-2 transition duration-200 hover:bg-white/10 hover:text-white'>About</Link>
            </li>
            <li>
              <Link href='/contact' className='rounded-full px-3 py-2 transition duration-200 hover:bg-white/10 hover:text-white'>Contact</Link>
            </li>
          </ul>

          <div className='flex items-center gap-3 rounded-full bg-white/8 px-2 py-1 shadow-inner shadow-black/20'>
            <Link
              href='/shorten'
              className='inline-flex items-center gap-3 rounded-full px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-500 shadow-[0_18px_60px_-20px_rgba(99,102,241,0.35)] transition transform duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_30px_80px_-30px_rgba(124,58,237,0.35)] focus:outline-none focus:ring-4 focus:ring-purple-400/25'
            >
              <svg xmlns='http://www.w3.org/2000/svg' className='h-4 w-4 text-white' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth={1.5}>
                <path strokeLinecap='round' strokeLinejoin='round' d='M12 2v6m0 8v6m8-10H6' />
              </svg>
              <span>Try Now</span>
              <span className='inline-flex ml-1 -mr-1 h-6 w-6 items-center justify-center rounded-full bg-white/20 text-xs text-white/90'>New</span>
            </Link>

            <Link
              href='/github'
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-2 rounded-full border border-transparent bg-white/6 px-4 py-2 text-sm font-medium text-white transition duration-300 hover:bg-white/18 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white/20'
            >
              <svg role='img' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' className='h-4 w-4 text-white' fill='currentColor'>
                <path d='M12 0a12 12 0 00-3.79 23.39c.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.61-4.04-1.61-.55-1.4-1.34-1.77-1.34-1.77-1.1-.75.08-.74.08-.74 1.22.09 1.86 1.25 1.86 1.25 1.08 1.84 2.83 1.31 3.52 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.16 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 016 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.64.24 2.86.12 3.16.77.84 1.24 1.9 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12 12 0 0012 0z' />
              </svg>
              <span>GitHub</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
