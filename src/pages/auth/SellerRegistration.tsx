/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Store, Phone, ArrowLeft, Upload, Globe, Shield } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useAuth } from '@/src/contexts/AuthContext';

export default function SellerRegistration() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);
    
    setTimeout(() => {
      setIsLoading(false);
      setMessage({ type: 'success', text: 'Application submitted! Redirecting...' });
      
      login('seller@example.com', 'seller', 'Seller');

      setTimeout(() => {
        navigate('/');
      }, 2000);
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-6 flex items-center justify-center bg-[radial-gradient(ellipse_at_bottom_right,rgba(0,229,255,0.05)_0%,transparent_50%)]">
      <div className="max-w-2xl w-full">
        <Link to="/auth/role" className="inline-flex items-center gap-2 text-gray-500 hover:text-white transition-colors mb-8">
          <ArrowLeft size={18} className="rtl:rotate-180" />
          {t('auth.backRole')}
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-8 md:p-12 rounded-[2.5rem]"
        >
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-2">{t('auth.sellerRegTitle')}</h1>
            <p className="text-gray-400">{t('auth.sellerRegSubtitle')}</p>
          </div>

          {message && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className={cn(
                "mb-6 p-4 rounded-xl text-sm font-bold",
                message.type === 'success' ? "bg-green-500/10 text-green-500 border border-green-500/20" : "bg-red-500/10 text-red-500 border border-red-500/20"
              )}
            >
              {message.text}
            </motion.div>
          )}

          <form className="grid md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
            <div className="space-y-1 md:col-span-2">
              <label className="text-xs font-bold text-gray-500 uppercase px-1">{t('auth.storeName')}</label>
              <div className="relative">
                <Store className="absolute left-4 rtl:left-auto rtl:right-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="text" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 rtl:pl-4 rtl:pr-12 text-white focus:border-secondary outline-none transition-all"
                  placeholder="Epic Store"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase px-1">{t('auth.fullName')}</label>
              <div className="relative">
                <User className="absolute left-4 rtl:left-auto rtl:right-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="text" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 rtl:pl-4 rtl:pr-12 text-white focus:border-secondary outline-none transition-all"
                  placeholder="Jane Smith"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase px-1">{t('auth.email')}</label>
              <div className="relative">
                <Mail className="absolute left-4 rtl:left-auto rtl:right-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="email" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 rtl:pl-4 rtl:pr-12 text-white focus:border-secondary outline-none transition-all"
                  placeholder="jane@store.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase px-1">{t('auth.phoneNumber')}</label>
              <div className="relative">
                <Phone className="absolute left-4 rtl:left-auto rtl:right-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="tel" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 rtl:pl-4 rtl:pr-12 text-white focus:border-secondary outline-none transition-all"
                  placeholder="+1 234 567 890"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase px-1">{t('auth.country')}</label>
              <div className="relative">
                <Globe className="absolute left-4 rtl:left-auto rtl:right-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="text" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 rtl:pl-4 rtl:pr-12 text-white focus:border-secondary outline-none transition-all"
                  placeholder="United States"
                  required
                />
              </div>
            </div>

            <div className="space-y-1 md:col-span-2">
              <label className="text-xs font-bold text-gray-500 uppercase px-1">{t('auth.verificationDoc')}</label>
              <div className="mt-2 border-2 border-dashed border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center hover:border-secondary/50 transition-all cursor-pointer bg-white/2">
                <Upload size={32} className="text-gray-500 mb-4" />
                <p className="text-sm text-gray-400 font-medium">{t('auth.uploadDesc')}</p>
                <p className="text-[10px] text-gray-500 mt-1 uppercase">{t('auth.uploadNote')}</p>
              </div>
            </div>

            <div className="md:col-span-2 flex items-start gap-3 mt-4">
              <input type="checkbox" id="terms" className="mt-1 w-4 h-4 rounded border-white/10 bg-white/5 text-secondary focus:ring-secondary" required />
              <label htmlFor="terms" className="text-xs text-gray-500 leading-relaxed">
                {t('auth.termsAgreement')}
              </label>
            </div>

            <div className="md:col-span-2">
              <button 
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-secondary text-black rounded-xl font-bold mt-4 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
                style={{ boxShadow: '0 0 20px rgba(0, 229, 255, 0.3)' }}
              >
                {isLoading ? 'Submitting...' : t('auth.submitApp')}
              </button>
              <div className="flex items-center justify-center gap-2 mt-4 text-[10px] text-gray-500 uppercase font-bold tracking-widest">
                <Shield size={12} className="text-secondary" />
                {t('auth.secureData')}
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
