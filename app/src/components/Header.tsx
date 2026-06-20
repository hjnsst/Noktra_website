import React, { useState, useEffect, useCallback } from 'react';

const navLinks = [
  { label: 'Home', href: '#' },
  {
    label: 'About',
    href: '#',
    children: [
      { label: '会社概要', href: '#' },
      { label: '社長メッセージ', href: '#' },
      { label: '会社沿革', href: '#' },
      { label: '企業責任', href: '#' },
    ],
  },
  {
    label: 'Solutions',
    href: '#solutions',
    children: [
      { label: 'DXコンサル業務', href: '#solutions' },
      { label: '製品・ローコード', href: '#solutions' },
      { label: 'システムソリューション', href: '#solutions' },
      { label: '成長支援/DX経営コンサル', href: '#solutions' },
    ],
  },
  {
    label: 'Product',
    href: '#product',
    children: [
      { label: 'スキー場ITプラットフォーム', href: '#' },
      { label: '勤怠管理ARMS', href: '#' },
      { label: '営業支援分析システム', href: '#' },
      { label: '営業支援自動送信システム', href: '#' },
    ],
  },
  { label: 'Partner', href: '#partner' },
  { label: 'SDGs', href: '#' },
];

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDropdownEnter = useCallback((label: string) => {
    setActiveDropdown(label);
  }, []);

  const handleDropdownLeave = useCallback(() => {
    setActiveDropdown(null);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-[100] h-16 transition-all duration-400 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-[10px] border-b border-black/5'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="container-main h-full flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-1 shrink-0">
            <span className="text-orange text-xl font-bold tracking-tight">Symmetrix</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.children && handleDropdownEnter(link.label)}
                onMouseLeave={handleDropdownLeave}
              >
                <a
                  href={link.href}
                  className="text-sm text-neutral-900 hover:text-teal transition-colors duration-300 flex items-center gap-1 py-2"
                >
                  {link.label}
                  {link.children && (
                    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className="mt-0.5">
                      <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  )}
                </a>

                {/* Dropdown */}
                {link.children && activeDropdown === link.label && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2">
                    <div className="bg-white border border-black/5 rounded-lg shadow-[0_8px_32px_rgba(0,0,0,0.1)] py-2 min-w-[200px]">
                      {link.children.map((child) => (
                        <a
                          key={child.label}
                          href={child.href}
                          className="block px-5 py-2.5 text-[13px] text-neutral-900 hover:bg-neutral-100 transition-colors"
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#"
              className="bg-teal text-white rounded-pill px-5 py-2 text-[13px] font-normal hover:bg-teal/90 transition-colors"
            >
              Recruit
            </a>
            <a
              href="#contact"
              className="bg-orange text-white rounded-pill px-5 py-2 text-[13px] font-normal hover:bg-orange/90 transition-colors"
            >
              Contact Us
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <span className={`block w-6 h-0.5 bg-neutral-900 transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-neutral-900 transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-neutral-900 transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[99] bg-white pt-20 px-6 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <div key={link.label}>
                <a
                  href={link.href}
                  className="block py-3 text-lg font-bold text-neutral-900 border-b border-neutral-200"
                  onClick={() => !link.children && setMobileOpen(false)}
                >
                  {link.label}
                </a>
                {link.children && (
                  <div className="pl-4 py-2">
                    {link.children.map((child) => (
                      <a
                        key={child.label}
                        href={child.href}
                        className="block py-2 text-sm text-neutral-500"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="flex flex-col gap-3 mt-8">
            <a href="#" className="bg-teal text-white rounded-pill px-5 py-3 text-center text-sm">Recruit</a>
            <a href="#contact" className="bg-orange text-white rounded-pill px-5 py-3 text-center text-sm">Contact Us</a>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
