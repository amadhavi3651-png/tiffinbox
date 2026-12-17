import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOrderTrial: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Plans', href: '#plans' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOrderTrial }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FFF6E5]/95 backdrop-blur-sm border-b border-[#2B2B2B]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand wordmark */}
        <a
          href="#"
          className="font-heading text-xl font-bold tracking-tight text-[#2B2B2B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F6B3C] rounded"
        >
          TiffinBox
        </a>

        {/* Zone 2: Clean single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#2B2B2B]/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#2F6B3C] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2F6B3C] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOrderTrial}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 min-h-[40px] rounded-lg bg-[#E8871E] hover:bg-[#D47612] text-[#2B2B2B] font-heading font-semibold text-sm transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6B3C]"
          >
            Order a trial meal
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#2B2B2B] hover:bg-[#2B2B2B]/5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6B3C]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#2B2B2B]/10 bg-[#FFFDF8] px-4 py-4 space-y-2">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 min-h-[44px] flex items-center text-base font-medium text-[#2B2B2B] hover:bg-[#FFF6E5] hover:text-[#2F6B3C] rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-[#2B2B2B]/10">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOrderTrial();
              }}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-[#E8871E] hover:bg-[#D47612] text-[#2B2B2B] font-heading font-semibold text-sm transition-colors cursor-pointer"
            >
              Order a trial meal — Rs 79
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
