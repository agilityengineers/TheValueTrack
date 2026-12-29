'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { images, routes } from '@/lib/site';
import { isExternal, telHref, type NavLink, type SiteSettingsData } from '@/lib/siteDefaults';
import { btnPrimarySmall } from '@/lib/styles';
import {
  BurgerIcon,
  ChevronDownIcon,
  CloseIcon,
  ExternalLinkIcon,
  LinkedInIcon,
  PhoneIcon,
} from './icons';
import SmartLink from './SmartLink';

const NAV_LINK_CLASS =
  'whitespace-nowrap border-b-2 py-2 text-ink transition-colors hover:text-brand aria-[current=page]:border-brand aria-[current=page]:text-brand';

function isCurrent(pathname: string, href: string) {
  return pathname === href || pathname === href.replace(/\/$/, '');
}

function ResourcesMenu({ pathname, label, items }: { pathname: string; label: string; items: NavLink[] }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const hasCurrent = items.some((item) => !isExternal(item.href) && isCurrent(pathname, item.href));

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      // Hand focus back to the button so keyboard users keep their place.
      if (wrapRef.current?.contains(document.activeElement)) buttonRef.current?.focus();
      setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className="relative"
      // A mouse opens the menu on hover; touch and keyboard use the button.
      onPointerEnter={(event) => event.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(event) => event.pointerType === 'mouse' && setOpen(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="resources-menu"
        onClick={(event) => {
          const viaMouse = (event.nativeEvent as PointerEvent).pointerType === 'mouse';
          setOpen((current) => (viaMouse ? true : !current));
        }}
        className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap border-b-2 border-transparent py-2 font-semibold transition-colors hover:text-brand ${
          hasCurrent ? 'border-brand text-brand' : 'text-ink'
        }`}
      >
        {label}
        <ChevronDownIcon className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        // The top padding bridges the gap so the pointer can travel to the menu.
        <div id="resources-menu" className="absolute right-0 top-full z-10 w-[210px] pt-3">
          <ul className="overflow-hidden rounded border border-line bg-white py-2 shadow-menu">
            {items.map((item) => (
              <li key={item.label}>
                {isExternal(item.href) ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener"
                    className="flex items-center justify-between px-5 py-2.5 text-ink transition-colors hover:bg-brand-tint hover:text-brand"
                  >
                    {item.label}
                    <ExternalLinkIcon className="text-muted" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    aria-current={isCurrent(pathname, item.href) ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                    className="block px-5 py-2.5 text-ink transition-colors hover:bg-brand-tint hover:text-brand aria-[current=page]:text-brand"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

// The phone number, the two menus and the button are edited in the admin (Site settings).
export default function Header({
  settings,
}: {
  settings: Pick<
    SiteSettingsData,
    'phone' | 'linkedin' | 'linkedinLabel' | 'primaryNav' | 'resourcesLabel' | 'resourcesNav' | 'headerCta'
  >;
}) {
  const { primaryNav, resourcesNav, resourcesLabel, headerCta } = settings;
  const pathname = usePathname() ?? '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu after navigating.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* Top utility bar: phone, contact, LinkedIn */}
      <div className="on-dark bg-navy-dark text-[13.5px] text-navy-light print:hidden">
        <div className="mx-auto flex min-h-[44px] max-w-shell items-center justify-between gap-4 px-6">
          <a
            href={telHref(settings.phone)}
            className="inline-flex items-center gap-[9px] py-1.5 font-semibold tracking-[0.02em] text-white hover:text-brand-light"
          >
            <PhoneIcon className="text-brand-light" />
            {settings.phone}
          </a>
          <div className="inline-flex items-center gap-5 py-1.5">
            <Link href={routes.contact} className="font-semibold tracking-[0.02em] hover:text-white">
              Contact
            </Link>
            {settings.linkedin && (
              <a
                href={settings.linkedin}
                target="_blank"
                rel="noopener"
                aria-label={`${settings.linkedinLabel} (opens in a new tab)`}
                className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-[250ms] hover:bg-brand"
              >
                <LinkedInIcon />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Sticky header */}
      <header
        className={`sticky top-0 z-[60] bg-white transition-shadow duration-300 print:hidden ${scrolled ? 'shadow-header' : 'shadow-none'}`}
      >
        <div className="mx-auto flex min-h-[84px] max-w-shell items-center justify-between gap-5 px-6">
          <Link href={routes.home} aria-label="The Value Track — home" className="inline-flex shrink-0 items-center">
            <Image
              src={images.logo}
              alt="The Value Track Advisory Partners"
              priority
              className="h-[46px] w-auto nav:h-[52px]"
            />
          </Link>
          <nav
            aria-label="Primary"
            className="hidden items-center gap-[22px] font-display text-[15.5px] font-semibold nav:flex"
          >
            {primaryNav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                aria-current={isCurrent(pathname, item.href) ? 'page' : undefined}
                className={`${NAV_LINK_CLASS} border-transparent`}
              >
                {item.label}
              </Link>
            ))}
            {resourcesNav.length > 0 && <ResourcesMenu pathname={pathname} label={resourcesLabel} items={resourcesNav} />}
          </nav>
          <div className="flex shrink-0 items-center gap-3">
            <SmartLink href={headerCta.href} className={`${btnPrimarySmall} hidden sm:inline-flex`}>
              {headerCta.label}
            </SmartLink>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="inline-flex h-[46px] w-[46px] cursor-pointer items-center justify-center rounded-[3px] border-0 bg-navy text-white nav:hidden"
            >
              {menuOpen ? <CloseIcon /> : <BurgerIcon />}
            </button>
          </div>
        </div>

        {/* Dropdown menu below the `nav` breakpoint */}
        {menuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Mobile"
            className="max-h-[calc(100vh-84px)] overflow-y-auto border-t border-line bg-white font-display text-[16px] font-semibold nav:hidden"
          >
            {primaryNav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={closeMenu}
                aria-current={isCurrent(pathname, item.href) ? 'page' : undefined}
                className="block border-b border-line px-6 py-[15px] text-ink aria-[current=page]:text-brand"
              >
                {item.label}
              </Link>
            ))}
            {resourcesNav.length > 0 && (
              <p className="bg-navy-tint px-6 pb-2 pt-4 text-[12px] uppercase tracking-[0.18em] text-muted">
                {resourcesLabel}
              </p>
            )}
            {resourcesNav.map((item) =>
              isExternal(item.href) ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener"
                  onClick={closeMenu}
                  className="flex items-center gap-2 border-b border-line bg-navy-tint px-6 py-[13px] text-ink"
                >
                  {item.label}
                  <ExternalLinkIcon className="text-muted" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  aria-current={isCurrent(pathname, item.href) ? 'page' : undefined}
                  className="block border-b border-line bg-navy-tint px-6 py-[13px] text-ink aria-[current=page]:text-brand"
                >
                  {item.label}
                </Link>
              ),
            )}
            <SmartLink
              href={headerCta.href}
              onClick={closeMenu}
              className="on-dark block bg-brand px-6 py-4 text-[13.5px] uppercase tracking-[0.12em] text-white"
            >
              {headerCta.label}
            </SmartLink>
          </nav>
        )}
      </header>
    </>
  );
}
