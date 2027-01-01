'use client';

import { useEffect, useState } from 'react';

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 400);
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <>
      {/* Floating WhatsApp CTA (Bottom-Left) */}
      <a
        href="https://wa.me/251968277909"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 left-5 w-12 h-12 rounded-2xl bg-[#00a24b] hover:bg-[#008a3f] text-white shadow-lg flex items-center justify-center z-40 transition-transform hover:-translate-y-1"
      >
        <i className="bi bi-whatsapp text-2xl"></i>
      </a>

      {/* Scroll To Top (Bottom-Right) */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        className={`fixed bottom-5 right-5 w-11 h-11 bg-[#00a24b] hover:bg-[#008a3f] text-white rounded-xl shadow-lg flex items-center justify-center transition-all duration-300 z-40 focus:outline-none ${
          isVisible
            ? 'opacity-100 visible translate-y-0'
            : 'opacity-0 invisible translate-y-4 pointer-events-none'
        }`}
      >
        <i className="bi bi-arrow-up text-base"></i>
      </button>
    </>
  );
}
