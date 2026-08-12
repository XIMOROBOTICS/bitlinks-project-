import React from 'react';


const footerGroups = {
  Product: [
    { label: 'URL Shortener', href: '#' },
    { label: 'Analytics', href: '#' },
    { label: 'Pricing', href: '#' },
  ],
  Company: [
    { label: 'About', href: '#' },
    { label: 'Customers', href: '#' },
    { label: 'Careers', href: '#' },
  ],
  Resources: [
    { label: 'Blog', href: '#' },
    { label: 'Help Center', href: '#' },
    { label: 'Developers', href: '#' },
  ],
};

const socialLinks = [
  { label: 'X', href: '#' },
  { label: 'GitHub', href: '#' },
  { label: 'LinkedIn', href: '#' },
];

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-200">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-violet-600/20 via-slate-900 to-slate-900 p-8 shadow-2xl shadow-violet-950/30 lg:p-10">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <div className="inline-flex items-center rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-sm font-medium text-violet-200">
                bitlinks
              </div>
              <h3 className="mt-5 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                Short links that feel premium.
              </h3>
              <p className="mt-4 text-base text-slate-300 md:text-lg">
                Turn long URLs into sleek, memorable links that look sharp, track smarter, and build trust with every click.
              </p>
            </div>

            <div className="w-full max-w-md">
              <label htmlFor="email" className="text-sm font-medium text-slate-300">
                Stay in the loop
              </label>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                <input
                  id="email"
                  type="email"
                  placeholder="Your email address"
                  className="w-full rounded-full border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none focus:ring-2 focus:ring-violet-500/40"
                />
                <button
                  type="button"
                  className="rounded-full bg-violet-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
                >
                  Join
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-8 border-t border-white/10 pt-10 md:grid-cols-2 lg:grid-cols-[1.2fr_repeat(3,minmax(0,1fr))]">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-lg font-bold text-violet-200">
                  B
                </div>
                <div>
                  <div className="text-lg font-semibold text-white">Bitlinks</div>
                  <div className="text-sm text-slate-400">Better URLs, smarter clicks.</div>
                </div>
              </div>

              <p className="mt-5 max-w-xs text-sm leading-6 text-slate-400">
                Designed for creators, startups, and teams that want every link to feel intentional and on-brand.
              </p>

              <div className="mt-6 flex items-center gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-sm text-slate-300 transition hover:border-violet-400/50 hover:text-white"
                    aria-label={link.label}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {Object.entries(footerGroups).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">{title}</h4>
                <ul className="mt-5 space-y-3 text-sm text-slate-300">
                  {links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className="transition hover:text-white">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Bitlinks. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <a href="#" className="transition hover:text-white">
                Privacy
              </a>
              <a href="#" className="transition hover:text-white">
                Terms
              </a>
              <a href="#" className="transition hover:text-white">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

