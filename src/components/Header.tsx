"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { usePathname } from "next/navigation";
import { socialLinks } from "@/lib/socialLinks";

type NavLink = {
  label: string;
  href: string;
  items?: { label: string; href: string }[];
};

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const closeTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  const navLinks: NavLink[] = [
    { label: "HOME", href: "/" },
    {
      label: "ABOUT",
      href: "/about",
      items: [
        { label: "About Us", href: "/about" },
        { label: "Jugnu Story", href: "/jugnus-story" },
        { label: "In the News", href: "/#in-the-news" },
      ],
    },
    { label: "GET INVOLVED", href: "/getinvolved" },
    { label: "PODCAST", href: "/podcast" },
    { label: "GET HELP", href: "/gethelp" },
    { label: "CONTACT", href: "/contact" },
    { label: "BOOK CLUB", href: "/reads" },
  ];

  const isActiveLink = (link: NavLink) =>
    pathname === link.href || !!link.items?.some((item) => pathname === item.href);

  const openAbout = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setIsAboutOpen(true);
  };

  const scheduleCloseAbout = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setIsAboutOpen(false), 150);
  };

  return (
    <header className="bg-[#AC1514] text-white top-0 z-50 shadow-md relative overflow-x-clip">
      <div className="w-full flex items-center justify-between gap-2 md:gap-3 xl:gap-5 px-2 md:px-3 lg:px-4 xl:px-6 py-3 md:py-4">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0 z-50">
          <img src="/logojugnu.svg" alt="Jugnu Logo" className="h-8 md:h-9 lg:h-10 xl:h-12 w-auto" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center md:space-x-1.5 lg:space-x-2.5 xl:space-x-5 2xl:space-x-8 text-[10px] md:text-[11px] lg:text-xs xl:text-sm 2xl:text-base font-semibold tracking-normal lg:tracking-wide">
          {navLinks.map((link) => {
            const linkClass = `transition whitespace-nowrap ${isActiveLink(link) ? "text-[#AC1514] bg-[white] px-4 py-2 rounded-full" : "hover:text-gray-200"}`;

            if (!link.items) {
              return (
                <Link key={link.href} href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              );
            }

            return (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={openAbout}
                onMouseLeave={scheduleCloseAbout}
              >
                <button
                  type="button"
                  className={`${linkClass} inline-flex items-center gap-1`}
                  onClick={() => setIsAboutOpen(!isAboutOpen)}
                  aria-expanded={isAboutOpen}
                  aria-haspopup="true"
                >
                  {link.label}
                  <ChevronDown
                    className={`w-3 h-3 xl:w-3.5 xl:h-3.5 shrink-0 transition-transform ${isAboutOpen ? "rotate-180" : ""}`}
                    aria-hidden
                  />
                </button>

                {isAboutOpen && (
                  <ul className="absolute left-1/2 -translate-x-1/2 top-full mt-2 min-w-[200px] bg-white border border-gray-200 shadow-lg rounded-md py-2 z-50 text-left tracking-normal">
                    {link.items.map((sub) => (
                      <li key={sub.href}>
                        <Link
                          href={sub.href}
                          className={`block px-4 py-2 text-sm font-semibold whitespace-nowrap hover:bg-gray-50 ${pathname === sub.href ? "text-[#AC1514] font-bold" : "text-black"}`}
                          onClick={() => setIsAboutOpen(false)}
                        >
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>

        {/* Desktop Social Icons + Buttons */}
        <div className="hidden md:flex items-center flex-shrink-0 md:space-x-1.5 lg:space-x-2 xl:space-x-4 2xl:space-x-6">
          <div className="flex items-center space-x-1 md:space-x-1.5 lg:space-x-2 xl:space-x-3">
            {socialLinks.map(({ label, href, Icon, filled }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="hover:text-gray-200">
                <Icon
                  className={`w-3.5 h-3.5 lg:w-4 lg:h-4 xl:w-[18px] xl:h-[18px] ${filled ? "fill-current" : ""}`}
                />
              </a>
            ))}
          </div>

          <Link href="/survivor-stories">
            <button className="bg-white text-black px-1.5 lg:px-2 xl:px-3 2xl:px-4 py-1 lg:py-1.5 xl:py-2 text-[8px] md:text-[9px] lg:text-[10px] xl:text-xs font-bold uppercase tracking-wider hover:bg-gray-100 transition shadow-sm whitespace-nowrap">
              SURVIVOR&apos;S DIRECTORY
            </button>
          </Link>

          <a href="https://www.google.com" className="bg-black text-white px-1.5 lg:px-2 xl:px-3 2xl:px-4 py-1 lg:py-1.5 xl:py-2 text-[8px] md:text-[9px] lg:text-[10px] xl:text-xs font-bold uppercase tracking-wider hover:bg-gray-900 transition shadow-sm whitespace-nowrap">
            LEAVE THIS SITE
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden z-50 focus:outline-none p-1"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-[#AC1514] z-40 flex flex-col items-center justify-center space-y-8 overflow-y-auto transition-transform duration-300 ease-in-out ${isMenuOpen ? "translate-x-0" : "translate-x-full"
          } md:hidden`}
      >
        <nav className="flex flex-col items-center space-y-6 text-lg font-bold tracking-wide">
          {navLinks.map((link) => (
            <div key={link.href} className="flex flex-col items-center space-y-3">
              <Link
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className={`transition ${isActiveLink(link) ? "text-[#AC1514] bg-[white] px-4 py-2 rounded-full" : "hover:text-gray-200" }`}
              >
                {link.label}
              </Link>
              {link.items && (
                <div className="flex flex-col items-center space-y-2 text-sm font-semibold">
                  {link.items.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="hover:text-gray-200"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="flex flex-col items-center space-y-6">
          <div className="flex items-center space-x-6">
            {socialLinks.map(({ label, href, Icon, filled }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="hover:text-gray-200">
                <Icon className={`w-6 h-6 ${filled ? "fill-current" : ""}`} />
              </a>
            ))}
          </div>

          <Link href="/survivor-stories" onClick={() => setIsMenuOpen(false)}>
            <button className="bg-white text-black px-6 py-3 text-sm font-bold uppercase tracking-wider hover:bg-gray-100 transition shadow-sm w-full">
              SURVIVOR&apos;S DIRECTORY
            </button>
          </Link>

          <a href="https://www.google.com" className="bg-black text-white px-6 py-3 text-sm font-bold uppercase tracking-wider hover:bg-gray-900 transition shadow-sm w-full text-center">
            LEAVE THIS SITE
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
