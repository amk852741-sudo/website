/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Menu, X, Globe, User, Bell, MessageSquare, ShoppingCart, LogOut, Settings } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useAuth } from '@/src/contexts/AuthContext';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const { user, logout, isAuthenticated } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'en' ? 'ar' : 'en';
    i18n.changeLanguage(nextLang);
  };

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.games'), path: '/games' },
    { name: t('nav.marketplace'), path: '/marketplace' },
    { name: t('nav.sell'), path: '/sell' },
    { name: t('nav.blog'), path: '/blog' },
    { name: t('nav.support'), path: '/support' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        isScrolled ? 'glass py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-4 group">
          <div className="text-2xl font-black tracking-tighter text-white">
            TR<span className="text-primary">GAMES</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-secondary transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex items-center bg-white/5 border border-white/10 rounded-full px-5 py-2.5 w-64 group focus-within:border-primary/50 transition-all">
          <Search size={16} className="text-gray-500 group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search assets..."
            className="bg-transparent border-none focus:ring-0 text-[10px] uppercase font-bold tracking-tighter text-white px-2 w-full outline-none"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4 border-r border-white/10 pr-6">
            <button
              onClick={toggleLanguage}
              className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-white transition-colors"
            >
              {i18n.language === 'en' ? 'EN' : 'AR'}
            </button>
          </div>
          
          <div className="hidden sm:flex items-center gap-4">
            {!isAuthenticated ? (
              <>
                <Link
                  to="/auth/login"
                  className="px-4 py-2 text-[10px] font-black uppercase tracking-widest text-white hover:text-secondary transition-colors"
                >
                  {t('nav.login')}
                </Link>
                <Link
                  to="/auth/role"
                  className="px-8 py-2.5 bg-primary rounded-full text-[10px] font-black uppercase tracking-widest text-white hover:bg-accent transition-all shadow-[0_0_20px_rgba(124,58,237,0.4)] active:scale-95"
                >
                  {t('nav.register')}
                </Link>
              </>
            ) : (
              <div className="relative">
                <button 
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-3 glass px-4 py-2 rounded-full hover:bg-white/10 transition-all group"
                >
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-black text-primary">
                    {user?.name?.charAt(0)}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-white group-hover:text-primary transition-colors">
                    {user?.name}
                  </span>
                </button>

                <AnimatePresence>
                  {isUserMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full right-0 mt-2 w-48 glass rounded-2xl overflow-hidden shadow-2xl p-2 border border-white/5"
                    >
                      <Link 
                        to="/profile" 
                        className="flex items-center gap-3 px-4 py-3 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <User size={14} className="text-primary" />
                        Profile
                      </Link>
                      <Link 
                        to="/settings" 
                        className="flex items-center gap-3 px-4 py-3 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <Settings size={14} className="text-primary" />
                        Settings
                      </Link>
                      <button 
                        onClick={() => {
                          logout();
                          setIsUserMenuOpen(false);
                        }}
                        className="flex items-center gap-3 px-4 py-3 w-full text-[10px] font-black uppercase tracking-widest text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                      >
                        <LogOut size={14} />
                        Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>

          <button
            className="lg:hidden p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 right-0 glass mt-2 mx-4 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex flex-col p-4 gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-all"
                >
                  {link.name}
                </Link>
              ))}
              <hr className="border-white/10 my-2" />
              <div className="flex flex-col gap-3 p-2">
                {!isAuthenticated ? (
                  <>
                    <Link
                      to="/auth/login"
                      className="w-full py-3 text-center text-white border border-white/10 rounded-xl"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {t('nav.login')}
                    </Link>
                    <Link
                      to="/auth/role"
                      className="w-full py-3 text-center bg-primary text-white rounded-xl font-bold"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {t('nav.register')}
                    </Link>
                  </>
                ) : (
                  <button
                    onClick={() => {
                      logout();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full py-3 text-center bg-red-500/10 text-red-500 rounded-xl font-bold"
                  >
                    Logout
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
