import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { NAV_LINKS } from '../../utils/constants';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path;

  const go = (path) => {
    setOpen(false);
    navigate(path);
  };

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="fixed top-0 inset-x-0 z-40"
    >
      <div className="container-wide px-5 sm:px-8 lg:px-12 pt-3">
        <div className="glass rounded-full pl-4 pr-2 py-2 flex items-center justify-between">
          <button
            onClick={() => go('/')}
            className="flex items-center gap-2 group"
            aria-label="Go to home"
          >
            <img
              src="/rspcb-logo.jpeg"
              alt="RSPCB"
              className="h-10 w-10 rounded-full object-contain bg-white shadow-soft"
            />
            <span className="font-display font-bold text-eco-ink leading-tight text-left">
              <span className="block text-[13px] sm:text-sm">RSPCB</span>
              <span className="block text-[10px] sm:text-[11px] text-eco-muted font-medium -mt-0.5">
                CarbonWise
              </span>
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.path);
              return (
                <button
                  key={link.path}
                  onClick={() => go(link.path)}
                  className={`relative px-4 py-2 rounded-full text-sm font-semibold transition ${
                    active ? 'text-white' : 'text-eco-ink hover:text-eco-leaf'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-primary rounded-full shadow-soft"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              );
            })}
          </nav>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation"
            className="md:hidden h-10 w-10 grid place-items-center rounded-full bg-eco-mint text-eco-leaf hover:bg-eco-sage transition"
          >
            {open ? <HiX className="text-xl" /> : <HiMenu className="text-xl" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mx-5 mt-2 glass rounded-2xl overflow-hidden"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.path}
                onClick={() => go(link.path)}
                className={`block w-full text-left px-5 py-3 text-sm font-semibold transition ${
                  isActive(link.path) ? 'text-eco-leaf bg-eco-mint' : 'text-eco-ink hover:bg-eco-mint/50'
                }`}
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
