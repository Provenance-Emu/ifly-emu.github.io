'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';

const navItems = [
  { href: '/',            label: 'Home' },
  { href: '/downloads/',  label: 'Downloads' },
  { href: '/sources/',    label: 'Sources' },
  { href: '/guide/',      label: 'Guide' },
  { href: '/features/',   label: 'Features' },
  { href: '/plus/',       label: 'Plus' },
  { href: '/blog/',       label: 'Blog' },
  { href: '/about/',      label: 'About' },
  { href: '/support/',    label: 'Support' },
  { href: '/donate/',     label: 'Donate' },
  { href: '/status/',     label: 'Status' },
];

// prefetch={false} on every Link below, on purpose. These links are in the
// viewport on every page load (logo + CTAs on mobile, all ten items on desktop),
// so Next's default viewport prefetch fired ~3-13 route-payload fetches right
// after hydration, plus the route JS chunks they pull in, and parsed them on the
// main thread inside Lighthouse's TBT window. The logo even prefetched the page
// it sits on (~50 KB for /). This is a static export, so the trade is one small
// CDN fetch at click time instead of eager work on every page view.
// Don't turn it back on without re-running Lighthouse (mobile) on /.
const Navigation = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const menuButton = useRef<HTMLButtonElement>(null);

  // Normalize both to have trailing slash (except root which is already '/')
  const normalizedPath = pathname === '/' ? '/' : (pathname.endsWith('/') ? pathname : `${pathname}/`);

  const isActive = (href: string) => {
    if (href === '/') return normalizedPath === '/';
    return normalizedPath === href || normalizedPath.startsWith(href);
  };

  const linkClass = (href: string) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive(href)
        // No text colour here on purpose. The pill used to be `btn-gradient
        // text-white`, which was 1.88:1 at the light end of the gradient.
        // .btn-gradient now supplies the ink foreground itself, and as a plain
        // rule outside Tailwind's layers it would beat a `text-*` utility here
        // regardless, so declaring one would only be misleading.
        ? 'btn-gradient'
        : 'text-gray-300 hover:bg-white/5 hover:text-white'
    }`;

  return (
    <nav
      aria-label="Main navigation"
      onKeyDown={event => {
        if (event.key === 'Escape' && menuOpen && menuButton.current?.getClientRects().length) {
          setMenuOpen(false);
          menuButton.current.focus();
          event.stopPropagation();
        }
      }}
      className="sticky top-0 z-50 border-b border-white/10 bg-ink/80 text-white backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" prefetch={false} className="flex items-center shrink-0">
            <span className="text-2xl font-bold text-orange-500">iFly</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-baseline gap-1">
            {navItems.map(item => (
              <Link key={item.href} href={item.href} prefetch={false} aria-current={isActive(item.href) ? 'page' : undefined} className={linkClass(item.href)}>
                {item.label}
              </Link>
            ))}
          </div>

          {/* Hamburger button */}
          <button
            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-gray-900"
            ref={menuButton}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-controls={menuOpen ? 'mobile-navigation-links' : undefined}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(prev => !prev)}
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div id="mobile-navigation-links" className="lg:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/10 bg-ink/95 px-4 py-3 space-y-1">
          {navItems.map(item => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              aria-current={isActive(item.href) ? 'page' : undefined}
              className={`block ${linkClass(item.href)}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navigation;
