"use client"

import React, { useState } from 'react'

const Page = () => {
  const [url, setUrl] = useState('')
  const [short, setShort] = useState('')
  const [customSlug, setCustomSlug] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleShorten = async (e) => {
    e.preventDefault()
    setError('')
    setShort('')

    let destination
    try {
      destination = new URL(url.trim())
      if (!['http:', 'https:'].includes(destination.protocol)) throw new Error()
    } catch {
      setError('Enter a valid http or https URL')
      return
    }

    const slug = customSlug.trim().toLowerCase()
    if (slug && !/^[a-z0-9_-]{3,30}$/.test(slug)) {
      setError('Custom text must be 3–30 characters using a-z, 0-9, - or _')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: destination.href, slug: slug || undefined }),
      })
      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Could not create your short link.')
      }

      setShort(`${window.location.origin}/${result.slug}`)
      setCopied(false)
    } catch (requestError) {
      setError(requestError.message || 'Could not create your short link. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = async () => {
    if (!short) return
    try {
      await navigator.clipboard.writeText(short)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setError('Clipboard access is unavailable. Copy the link manually.')
    }
  }

  return (
    <main className='min-h-screen bg-gradient-to-b from-purple-950 via-purple-900 to-indigo-950 text-white py-16'>
      <div className='mx-auto max-w-4xl px-6'>
        <div className='rounded-2xl bg-white/5 p-8 shadow-xl border border-white/10'>
          <h1 className='text-3xl font-extrabold'>Shorten a link</h1>
          <p className='mt-2 text-sm text-white/70'>Paste a long URL below and get a clean, shareable short link in seconds.</p>

          <form onSubmit={handleShorten} className='mt-6 flex flex-col gap-3'>
            <label className='text-sm font-medium'>Enter your URL</label>
            <input
              type='url'
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder='https://example.com/very/long/link'
              className='w-full rounded-lg bg-white/5 border border-white/8 px-4 py-3 text-sm placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500/30'
            />

            <label className='text-sm font-medium mt-2'>Preferred short url text (optional)</label>
            <input
              value={customSlug}
              onChange={(e) => setCustomSlug(e.target.value)}
              placeholder='your-custom-slug'
              className='w-full rounded-lg bg-white/5 border border-white/8 px-4 py-3 text-sm placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500/30'
            />

            {error ? <p className='text-sm text-rose-400'>{error}</p> : null}

            <div className='mt-2 flex gap-3'>
              <button
                type='submit'
                disabled={loading}
                className='inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_60px_-20px_rgba(99,102,241,0.25)] transition transform duration-250 hover:-translate-y-1 hover:scale-105'
              >
                <svg xmlns='http://www.w3.org/2000/svg' className='h-4 w-4' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
                  <path strokeLinecap='round' strokeLinejoin='round' d='M5 12h14M12 5l7 7-7 7' />
                </svg>
                {loading ? 'Creating…' : 'Shorten'}
              </button>

              <button
                type='button'
                onClick={() => { setUrl(''); setCustomSlug(''); setShort(''); setError(''); setCopied(false) }}
                className='inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-3 text-sm font-medium text-white transition hover:bg-white/16'
              >
                Clear
              </button>
            </div>
          </form>

          {short ? (
            <div className='mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
              <div className='rounded-lg bg-white/6 px-4 py-3 text-sm text-white/90 break-all'>{short}</div>
              <div className='flex items-center gap-3'>
                <button type='button' onClick={handleCopy} className='inline-flex items-center gap-2 rounded-full bg-white/8 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/16'>
                  {copied ? 'Copied' : 'Copy'}
                </button>
                <a href={short} target='_blank' rel='noreferrer' className='inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/16'>
                  Open
                </a>
              </div>
            </div>
          ) : null}

          <div className='mt-8 grid gap-4 sm:grid-cols-3'>
            <div className='rounded-xl bg-white/4 p-4 text-sm'>
              <h3 className='font-semibold'>Customizable</h3>
              <p className='mt-1 text-xs text-white/70'>Choose a slug or use auto-generated friendly codes.</p>
            </div>
            <div className='rounded-xl bg-white/4 p-4 text-sm'>
              <h3 className='font-semibold'>Fast</h3>
              <p className='mt-1 text-xs text-white/70'>Short links are resolved quickly with low latency.</p>
            </div>
            <div className='rounded-xl bg-white/4 p-4 text-sm'>
              <h3 className='font-semibold'>Analytics</h3>
              <p className='mt-1 text-xs text-white/70'>Track clicks, sources, and referrers (coming soon).</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Page