import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', route: '#home' },
  { label: 'Categories', route: '#categories' },
  { label: 'Products', route: '#products' },
  { label: 'Reviews', route: '#reviews' },
  { label: 'Gallery', route: '#gallery' },
  { label: 'Contact', route: '#contact' },
];

const PHONE = '+918200011921';
const WA_MSG = encodeURIComponent("Hi! I'd love to know more about your handmade gifts 🎁");

function smoothScrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (route) => {
    setMobileOpen(false);
    if (route.startsWith('#')) smoothScrollToId(route.slice(1));
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          backgroundColor: scrolled ? 'rgba(255,255,255,0.92)' : 'rgba(253,248,245,0.75)',
          backdropFilter: 'blur(24px) saturate(160%)',
          WebkitBackdropFilter: 'blur(24px) saturate(160%)',
          borderBottom: scrolled ? '1px solid rgba(180,151,214,0.25)' : '1px solid transparent',
          boxShadow: scrolled ? '0 4px 20px rgba(180,151,214,0.12)' : 'none',
          height: 64,
          transition: 'all 0.3s ease',
        }}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5 md:px-8">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('#home')}
            className="flex items-center gap-2 outline-none"
            aria-label="SS Celebration Studio"
          >
            <span
              className="text-[15px] font-semibold tracking-wide"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '22px',
                fontWeight: 700,
                letterSpacing: '0.02em',
                background: 'linear-gradient(135deg, #B497D6 0%, #9070c0 60%, #f0b8d0 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              SS Celebration Studio
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <button
                key={link.route}
                onClick={() => handleNavClick(link.route)}
                className="relative rounded-full px-4 py-2 text-[14px] font-medium transition-all duration-200 hover:bg-[rgba(180,151,214,0.12)]"
                style={{
                  fontFamily: "'Jost', sans-serif",
                  color: '#8b7aa0',
                  letterSpacing: '0.02em',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#2d1b4e')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#8b7aa0')}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Call Now */}
            <a
              href={`tel:${PHONE}`}
              className="hidden md:flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-200 hover:bg-[rgba(180,151,214,0.15)]"
              style={{ fontFamily: "'Jost', sans-serif", color: '#8b7aa0' }}
            >
              <Phone size={14} style={{ color: '#B497D6' }} />
              Call Now
            </a>

            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/${PHONE.replace(/\D/g, '')}?text=${WA_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold transition-all duration-300 active:scale-95"
              style={{
                fontFamily: "'Jost', sans-serif",
                background: 'linear-gradient(135deg, #B497D6 0%, #9070c0 100%)',
                color: '#ffffff',
                boxShadow: '0 4px 16px rgba(180,151,214,0.4)',
                letterSpacing: '0.03em',
              }}
            >
              <MessageCircle size={14} />
              Order on WhatsApp
            </a>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen((s) => !s)}
              aria-label="Toggle menu"
              className="flex h-10 w-10 items-center justify-center rounded-full md:hidden"
              style={{ backgroundColor: 'rgba(180,151,214,0.15)' }}
            >
              {mobileOpen ? (
                <X size={18} style={{ color: '#2d1b4e' }} />
              ) : (
                <Menu size={18} style={{ color: '#2d1b4e' }} />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed left-0 right-0 z-40 md:hidden"
            style={{
              top: 64,
              backgroundColor: 'rgba(255,255,255,0.97)',
              backdropFilter: 'blur(24px) saturate(160%)',
              WebkitBackdropFilter: 'blur(24px) saturate(160%)',
              borderBottom: '1px solid rgba(180,151,214,0.25)',
              boxShadow: '0 8px 32px rgba(180,151,214,0.15)',
            }}
          >
            <nav className="flex flex-col gap-1 px-5 py-5">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.route}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.25 }}
                  onClick={() => handleNavClick(link.route)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-left text-[15px] font-medium transition-all"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    color: '#2d1b4e',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(180,151,214,0.1)')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                >
                  {link.label}
                </motion.button>
              ))}
              <div className="mt-4 flex flex-col gap-3 px-4 pt-2 border-t border-[rgba(180,151,214,0.2)]">
                <a
                  href={`tel:${PHONE}`}
                  className="flex items-center justify-center gap-2 rounded-full py-3 text-[14px] font-semibold"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    backgroundColor: 'rgba(180,151,214,0.12)',
                    color: '#2d1b4e',
                  }}
                >
                  <Phone size={15} style={{ color: '#B497D6' }} />
                  Call Now: +91 8200011921
                </a>
                <a
                  href={`https://wa.me/${PHONE.replace(/\D/g, '')}?text=${WA_MSG}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-full py-3 text-[14px] font-semibold"
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    background: 'linear-gradient(135deg, #B497D6 0%, #9070c0 100%)',
                    color: '#ffffff',
                  }}
                >
                  <MessageCircle size={15} />
                  Order on WhatsApp
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
