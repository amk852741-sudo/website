/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ArrowLeft, Chrome, Facebook } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useAuth } from '@/src/contexts/AuthContext';

export default function BuyerRegistration() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(null);
    
    setTimeout(() => {
      setIsLoading(false);
      setMessage({ type: 'success', text: 'Account created successfully! Redirecting...' });
      
      login(email, 'buyer', fullName);

      setTimeout(() => {
        navigate('/');
      }, 1500);
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-6 flex items-center justify-center bg-[radial-gradient(circle_at_bottom_left,rgba(168,85,247,0.1)_0%,transparent_50%)]">
      <div className="max-w-md w-full">
        <Link to="/auth/role" className="inline-flex items-center gap-2 text-gray-500 hover:text-white transition-colors mb-8">
          <ArrowLeft size={18} className="rtl:rotate-180" />
          {t('auth.backRole')}
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass p-8 rounded-[2rem]"
        >
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold mb-2">{t('auth.buyerRegTitle')}</h1>
            <p className="text-gray-400 text-sm">{t('auth.buyerRegSubtitle')}</p>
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

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase px-1">{t('auth.fullName')}</label>
              <div className="relative">
                <User className="absolute left-4 rtl:left-auto rtl:right-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="text" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 rtl:pl-4 rtl:pr-12 text-white focus:border-primary outline-none transition-all"
                  placeholder="John Doe"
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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 rtl:pl-4 rtl:pr-12 text-white focus:border-primary outline-none transition-all"
                  placeholder="name@example.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase px-1">{t('auth.password')}</label>
              <div className="relative">
                <Lock className="absolute left-4 rtl:left-auto rtl:right-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 rtl:pl-4 rtl:pr-12 text-white focus:border-primary outline-none transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-primary text-white rounded-xl font-bold mt-4 hover:scale-[1.02] active:scale-95 transition-all neon-glow disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Processing...' : t('auth.signUp')}
            </button>
          </form>

          <div className="mt-8">
            <div className="relative flex items-center justify-center mb-6">
              <div className="border-t border-white/5 w-full" />
              <span className="bg-[#18181b] px-4 text-xs text-gray-500 uppercase absolute">{t('auth.orContinue')}</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 py-3 glass rounded-xl hover:bg-white/10 transition-all">
                <Chrome size={18} />
                <span className="text-sm font-medium">{t('auth.google')}</span>
              </button>
              <button className="flex items-center justify-center gap-2 py-3 glass rounded-xl hover:bg-white/10 transition-all">
                <Facebook size={18} />
                <span className="text-sm font-medium">{t('auth.facebook')}</span>
              </button>
            </div>
          </div>

          <p className="text-center mt-8 text-sm text-gray-500">
            {t('auth.alreadyHaveAccount')} <Link to="/auth/login" className="text-primary hover:underline font-bold">{t('auth.login')}</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
