/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Facebook, Twitter, Instagram, Youtube, Gamepad2, ShieldCheck, Zap, Heart } from 'lucide-react';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-card/50 border-t border-white/5 pt-16 pb-8 px-6 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <span className="text-white font-bold">TR</span>
            </div>
            <span className="text-xl font-bold tracking-tighter text-white uppercase">TR Games</span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            The world's premier gaming marketplace. Buy and sell gaming accounts securely with our state-of-the-art escrow system.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-primary transition-all">
              <Facebook size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-primary transition-all">
              <Twitter size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-primary transition-all">
              <Instagram size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-400 hover:text-primary transition-all">
              <Youtube size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Marketplace</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">Browse Games</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Popular Accounts</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Escrow Service</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Affiliate Program</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Company</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Refund Policy</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Newsletter</h4>
          <p className="text-gray-400 text-sm mb-4">Stay updated with the latest drops and features.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Your email" 
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-white w-full focus:border-primary outline-none"
            />
            <button className="bg-primary px-4 py-2 rounded-lg text-white font-bold hover:bg-primary/90 transition-all">
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <p>© 2026 TR Games. All rights reserved.</p>
        <div className="flex items-center gap-2">
          Made with <Heart size={14} className="text-red-500 fill-red-500" /> for the gaming community.
        </div>
      </div>
    </footer>
  );
}
