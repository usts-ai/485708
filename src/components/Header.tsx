import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "../data/mockData";

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg shadow-[#355E3B]/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <motion.a
            href="#accueil"
            className="flex items-center gap-2 group"
            whileHover={{ scale: 1.03 }}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#4A90E2] to-[#355E3B] flex items-center justify-center shadow-md">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <span className={`text-xl font-bold tracking-tight ${scrolled ? "text-[#355E3B]" : "text-white"}`}>
              Immo<span className="text-[#4A90E2]">Link</span>
            </span>
          </motion.a>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors relative group ${
                  scrolled ? "text-[#7D7D7D] hover:text-[#355E3B]" : "text-white/90 hover:text-white"
                }`}
                whileHover={{ y: -2 }}
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[#4A90E2] group-hover:w-3/4 transition-all duration-300 rounded-full" />
              </motion.a>
            ))}

            <div
              className="relative ml-2"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <motion.button
                className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-1 ${
                  scrolled ? "text-[#7D7D7D]" : "text-white/90"
                }`}
                whileHover={{ y: -2 }}
              >
                Espace
                <svg className={`w-4 h-4 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </motion.button>
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full right-0 mt-2 w-52 bg-white rounded-xl shadow-xl border border-[#D2B48C]/30 overflow-hidden"
                  >
                    {[
                      { label: "Espace Vendeur", href: "#fonctionnement" },
                      { label: "Espace Agent", href: "#fonctionnement" },
                      { label: "Administration", href: "#contact" },
                    ].map((item, i) => (
                      <motion.a
                        key={item.label}
                        href={item.href}
                        className="block px-4 py-3 text-sm text-[#7D7D7D] hover:bg-[#D2B48C]/20 hover:text-[#355E3B] transition-colors"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                      >
                        {item.label}
                      </motion.a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <motion.a
              href="#connexion"
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                scrolled ? "text-[#355E3B] hover:bg-[#D2B48C]/20" : "text-white hover:bg-white/10"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Connexion
            </motion.a>
            <motion.a
              href="#tarifs"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-[#4A90E2] to-[#355E3B] rounded-xl shadow-lg shadow-[#4A90E2]/30 hover:shadow-[#4A90E2]/50 transition-shadow"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Commencer
            </motion.a>
          </div>

          <motion.button
            className="lg:hidden p-2 rounded-lg"
            onClick={() => setMobileOpen(!mobileOpen)}
            whileTap={{ scale: 0.9 }}
          >
            <svg className={`w-6 h-6 ${scrolled ? "text-[#355E3B]" : "text-white"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-[#D2B48C]/30 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 text-[#7D7D7D] hover:text-[#355E3B] hover:bg-[#D2B48C]/10 rounded-lg transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="pt-3 flex flex-col gap-2">
                <a href="#connexion" className="w-full text-center py-3 text-[#355E3B] font-medium border border-[#D2B48C] rounded-xl">
                  Connexion
                </a>
                <a href="#tarifs" className="w-full text-center py-3 text-white font-semibold bg-gradient-to-r from-[#4A90E2] to-[#355E3B] rounded-xl">
                  Commencer
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
