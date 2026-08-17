"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const Navbar = () => {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "home" },
    { href: "/projects", label: "works" },
    { href: "/about-me", label: "about-me" },
    { href: "/contacts", label: "contacts" },
  ];

  const [isOpen, setIsOpen] = React.useState(false);

  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    // Cleanup function to ensure scroll is restored
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#282C33]/90 backdrop-blur-sm border-b border-transparent py-4">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
          <img src="/assets/Union.png" alt="Logo" className="w-4 h-4 object-contain" />
          <span className="font-bold text-white text-base">Saju Mia</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.href} 
                href={link.href} 
                className={`transition-colors flex items-center group ${isActive ? "text-white" : "text-[#ABB2BF] hover:text-white"}`}
              >
                <span className={`mr-1 ${isActive ? "text-[#C778DD]" : "text-[#C778DD] group-hover:text-[#C778DD]"}`}>#</span>
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-[#ABB2BF] hover:text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 8H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M4 16H14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden fixed top-[60px] left-0 right-0 bottom-0 h-[calc(100vh-60px)] bg-[#282C33] z-40 flex flex-col justify-between p-6 overflow-y-auto">
          <div className="flex flex-col gap-8 mt-4">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link 
                  key={link.href} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className={`text-[32px] transition-colors flex items-center group ${isActive ? "text-white font-medium" : "text-[#ABB2BF] hover:text-white"}`}
                >
                  <span className={`mr-1 ${isActive ? "text-[#C778DD]" : "text-[#C778DD]"}`}>#</span>
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-8 mt-12 mb-8">
            <a href="https://github.com/saju45" target="_blank" rel="noreferrer">
              <img src="/assets/Github.png" alt="Github" className="w-10 h-10 object-contain opacity-70 hover:opacity-100" />
            </a>
            <a href="#" target="_blank" rel="noreferrer">
              <img src="/assets/Linkedin.svg" alt="Linkedin" className="w-10 h-10 object-contain opacity-70 hover:opacity-100" />
            </a>
            <a href="#" target="_blank" rel="noreferrer">
              <img src="/assets/Telegram.svg" alt="Telegram" className="w-10 h-10 object-contain opacity-70 hover:opacity-100" />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
