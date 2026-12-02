import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onBookTrialClick: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#courses', label: 'Courses' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#faq', label: 'FAQ' },
  { href: '#enroll', label: 'Contact' },
];

export function Header({ onBookTrialClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const handleCtaClick = () => {
    setMobileMenuOpen(false);
    onBookTrialClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#E6DEC8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#123C2B] whitespace-nowrap shrink-0 hover:text-[#0D2D20] transition-colors"
        >
          Hafiz Waqar Ahmed
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3A4D43]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#123C2B] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 py-1"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary CTA Action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-[#FAF7F0] bg-[#123C2B] hover:bg-[#0D2D20] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book a Free Trial Class
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E6DEC8] text-[#123C2B] hover:bg-[#F3EDE0] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-t border-[#E6DEC8] bg-[#FAF7F0] px-4 py-4 space-y-1 shadow-md"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="px-3 py-3 text-base font-medium text-[#16241D] hover:bg-[#F3EDE0] rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 border-t border-[#E6DEC8]">
            <button
              type="button"
              onClick={handleCtaClick}
              className="w-full py-3 px-4 text-base font-semibold text-[#FAF7F0] bg-[#123C2B] hover:bg-[#0D2D20] rounded-lg transition-colors cursor-pointer"
            >
              Book a Free Trial Class
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
