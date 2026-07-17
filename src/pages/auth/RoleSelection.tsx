/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import i18n from '@/src/i18n';
import { Link } from 'react-router-dom';
import { ShoppingCart, Store, ChevronRight } from 'lucide-react';

export default function RoleSelection() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen flex items-center justify-center py-24 px-6 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.1)_0%,transparent_70%)]">
      <div className="max-w-5xl w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <div className="label-editorial text-primary mb-4">{t('auth.onboarding')}</div>
          <h1 className="text-6xl heading-editorial mb-4">
            {i18n.language === 'ar' ? (
              <>{t('auth.choosePath')}</>
            ) : (
              <>Choose Your <span className="text-secondary">Path.</span></>
            )}
          </h1>
          <p className="text-gray-500 uppercase text-[10px] font-bold tracking-[0.3em]">{t('auth.eliteCircle')}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Buyer Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -10 }}
            className="group glass p-10 rounded-[3rem] relative overflow-hidden flex flex-col items-center text-center cursor-pointer neon-border"
          >
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-24 h-24 bg-primary/20 rounded-[2rem] flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
              <ShoppingCart size={44} className="text-primary" />
            </div>
            <h2 className="text-4xl heading-editorial mb-4 text-white">{t('auth.buyer')}</h2>
            <p className="text-gray-500 mb-12 label-editorial lowercase tracking-wider normal-case">
              {t('auth.buyerDesc')}
            </p>
            <Link
              to="/auth/register/buyer"
              className="mt-auto w-full py-5 bg-white text-black rounded-2xl font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all active:scale-95 shadow-2xl"
            >
              {t('auth.continueAsBuyer')}
              <ChevronRight size={20} className="rtl:rotate-180" />
            </Link>
          </motion.div>

          {/* Seller Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ y: -10 }}
            className="group glass p-10 rounded-[3rem] relative overflow-hidden flex flex-col items-center text-center cursor-pointer neon-border"
          >
            <div className="absolute inset-0 bg-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-24 h-24 bg-secondary/20 rounded-[2rem] flex items-center justify-center mb-10 group-hover:scale-110 transition-transform">
              <Store size={44} className="text-secondary" />
            </div>
            <h2 className="text-4xl heading-editorial mb-4 text-white">{t('auth.seller')}</h2>
            <p className="text-gray-500 mb-12 label-editorial lowercase tracking-wider normal-case">
              {t('auth.sellerDesc')}
            </p>
            <Link
              to="/auth/register/seller"
              className="mt-auto w-full py-5 bg-gradient-to-r from-primary to-accent text-white rounded-2xl font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all active:scale-95 shadow-2xl"
            >
              {t('auth.continueAsSeller')}
              <ChevronRight size={20} className="rtl:rotate-180" />
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
