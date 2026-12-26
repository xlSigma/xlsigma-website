'use client';
import { useEffect, useRef, useState } from 'react';
import type { FocusEvent, KeyboardEvent } from 'react';
import Link                            from 'next/link';
import { usePathname }                 from 'next/navigation';
import { ChevronDown, Menu, X }        from 'lucide-react';

type NavLink = { href: string; label: string };

/* The four offering pages, grouped under the Capabilities menu. */
const CAPABILITIES: NavLink[] = [
  { href: '/capabilities',       label: 'Capabilities Overview'         },
  { href: '/lean-six-sigma',     label: 'Lean Six Sigma for the AI Era' },
  { href: '/semantic-to-action', label: 'Semantic-to-Action™'           },
  { href: '/private-ai',         label: 'Private AI'                    },
];

/* Top row: Home | Capabilities (menu) | Commercial | Government | Careers | Contact */
const BEFORE: NavLink[] = [{ href: '/', label: 'Home' }];
const AFTER: NavLink[] = [
  { href: '/commercial',             label: 'Commercial' },
  { href: '/government-contracting', label: 'Government' },
  { href: '/careers',                label: 'Careers'    },
  { href: '/contact',                label: 'Contact'    },
];

const MENU_ID        = 'capabilities-menu';
const MOBILE_ID      = 'mobile-menu';
const MOBILE_CAP_ID  = 'mobile-capabilities';

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + '/');
}

const TOP_LINK   = 'text-[0.8125rem] lg:text-sm font-normal transition-colors whitespace-nowrap';
const TOP_ACTIVE = 'text-gold-light border-b-2 border-gold-light pb-0.5';
const TOP_IDLE   = 'text-slate-300 hover:text-white';

function Pipe() {
  return <span className="text-slate-600" aria-hidden="true">|</span>;
}

export default function NavBar() {
  const pathname = usePathname();
  const capActive = CAPABILITIES.some(({ href }) => isActive(pathname, href));

  const [open, setOpen]               = useState(false); // mobile menu
  const [groupOpen, setGroupOpen]     = useState(false); // mobile Capabilities group
  const [menuOpen, setMenuOpen]       = useState(false); // desktop Capabilities menu
  const [lastPath, setLastPath]       = useState(pathname);

  const menuWrap   = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const mobileButton = useRef<HTMLButtonElement>(null);

  // A route change closes both menus.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setOpen(false);
  }

  // A click or tap outside the desktop menu closes it.
  useEffect(() => {
    if (!menuOpen) return;
    function onPointerDown(e: PointerEvent) {
      if (!menuWrap.current?.contains(e.target as Node)) setMenuOpen(false);
    }
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [menuOpen]);

  // Scrolling the page closes either menu, so it never covers the content.
  // A small threshold ignores the jitter of mobile address bars resizing.
  // Focus inside a closing menu returns to its button, as Escape does.
  useEffect(() => {
    if (!open && !menuOpen) return;
    const startY = window.scrollY;
    function onScroll() {
      if (Math.abs(window.scrollY - startY) > 16) {
        const focused = document.activeElement;
        if (menuWrap.current?.contains(focused)) {
          menuButton.current?.focus({ preventScroll: true });
        } else if (document.getElementById(MOBILE_ID)?.contains(focused)) {
          mobileButton.current?.focus({ preventScroll: true });
        }
        setOpen(false);
        setMenuOpen(false);
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [open, menuOpen]);

  function onMenuKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape' && menuOpen) {
      e.preventDefault();
      setMenuOpen(false);
      menuButton.current?.focus();
    }
  }

  // Focus leaving the trigger and its links (Tab past the last link) closes the menu.
  function onMenuBlur(e: FocusEvent) {
    const next = e.relatedTarget as Node | null;
    if (next && !menuWrap.current?.contains(next)) setMenuOpen(false);
  }

  function toggleMobile() {
    if (!open) setGroupOpen(capActive);
    setOpen(!open);
  }

  const topLink = ({ href, label }: NavLink, i: number) => {
    const active = isActive(pathname, href);
    return (
      <span key={href} className="flex items-center gap-1.5 lg:gap-3">
        {i > 0 && <Pipe />}
        <Link
          href={href}
          aria-current={active ? 'page' : undefined}
          className={`${TOP_LINK} ${active ? TOP_ACTIVE : TOP_IDLE}`}
        >
          {label}
        </Link>
      </span>
    );
  };

  const mobileLink = ({ href, label }: NavLink, indent = false) => {
    const active = isActive(pathname, href);
    return (
      <Link
        key={href}
        href={href}
        onClick={() => setOpen(false)}
        aria-current={active ? 'page' : undefined}
        className={`block py-2.5 text-sm border-b border-slate-700/50 ${indent ? 'pl-4' : ''}
          ${active ? 'text-gold-light font-semibold' : 'text-slate-300 hover:text-white'}`}
      >
        {label}
      </Link>
    );
  };

  return (
    <header className="bg-navy sticky top-0 z-50 shadow-lg">
      <div className="mx-auto w-full max-w-content px-4 md:px-10 py-3 flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr]">

        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 flex-shrink-0 md:justify-self-start">
          <span className="text-white font-bold text-lg tracking-wide">xlSigma</span>
        </Link>

        {/* Desktop nav, centered over the page body */}
        <nav aria-label="Main" className="hidden md:flex items-center gap-1.5 lg:gap-3">
          {BEFORE.map(topLink)}

          <span className="flex items-center gap-1.5 lg:gap-3">
            <Pipe />
            <div ref={menuWrap} className="relative" onKeyDown={onMenuKeyDown} onBlur={onMenuBlur}>
              <button
                ref={menuButton}
                type="button"
                aria-expanded={menuOpen}
                aria-controls={MENU_ID}
                onClick={() => setMenuOpen(!menuOpen)}
                className={`${TOP_LINK} inline-flex items-center gap-1 cursor-pointer ${capActive ? TOP_ACTIVE : TOP_IDLE}`}
              >
                Capabilities
                <ChevronDown
                  size={14}
                  aria-hidden="true"
                  className={`motion-safe:transition-transform ${menuOpen ? 'rotate-180' : ''}`}
                />
              </button>

              <ul
                id={MENU_ID}
                hidden={!menuOpen}
                className="absolute left-1/2 top-full z-50 mt-3 min-w-max -translate-x-1/2 border-x border-b border-rule-navy border-t-2 border-t-gold bg-navy py-2 shadow-lg"
              >
                {CAPABILITIES.map(({ href, label }) => {
                  const active = isActive(pathname, href);
                  return (
                    <li key={href}>
                      <Link
                        href={href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={`block px-5 py-2 text-sm whitespace-nowrap transition-colors
                          ${active ? 'text-gold-light' : 'text-slate-300 hover:text-white hover:bg-navy-light'}`}
                      >
                        {label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </span>

          {AFTER.map((l) => topLink(l, 1))}
        </nav>

        {/* Keeps the link row centered on the page */}
        <span className="hidden md:block" aria-hidden="true" />

        {/* Mobile hamburger */}
        <button
          ref={mobileButton}
          type="button"
          onClick={toggleMobile}
          className="md:hidden text-white p-1"
          aria-expanded={open}
          aria-controls={MOBILE_ID}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile menu: overlays the page, so opening or closing it never shifts the content */}
      {open && (
        <nav id={MOBILE_ID} aria-label="Main" className="md:hidden absolute inset-x-0 top-full shadow-lg bg-navy-dark px-4 py-4 space-y-1 border-t border-slate-700 max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain">
          {BEFORE.map((l) => mobileLink(l))}

          <button
            type="button"
            aria-expanded={groupOpen}
            aria-controls={MOBILE_CAP_ID}
            onClick={() => setGroupOpen(!groupOpen)}
            className={`flex w-full items-center justify-between py-2.5 text-left text-sm border-b border-slate-700/50 cursor-pointer
              ${capActive ? 'text-gold-light font-semibold' : 'text-slate-300 hover:text-white'}`}
          >
            Capabilities
            <ChevronDown
              size={16}
              aria-hidden="true"
              className={`motion-safe:transition-transform ${groupOpen ? 'rotate-180' : ''}`}
            />
          </button>
          <div id={MOBILE_CAP_ID} hidden={!groupOpen}>
            {CAPABILITIES.map((l) => mobileLink(l, true))}
          </div>

          {AFTER.map((l) => mobileLink(l))}
        </nav>
      )}
    </header>
  );
}
