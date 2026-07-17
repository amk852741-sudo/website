/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import Home from './pages/Home';
import RoleSelection from './pages/auth/RoleSelection';
import BuyerRegistration from './pages/auth/BuyerRegistration';
import SellerRegistration from './pages/auth/SellerRegistration';
import Login from './pages/auth/Login';
import Marketplace from './pages/Marketplace';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUsers from './pages/admin/AdminUsers';
import AdminDesign from './pages/admin/AdminDesign';
import AdminHomepage from './pages/admin/AdminHomepage';
import AdminGames from './pages/admin/AdminGames';
import AdminPayments from './pages/admin/AdminPayments';
import AdminSettings from './pages/admin/AdminSettings';

export default function App() {
  const { i18n } = useTranslation();
  const location = useLocation();
  const isAdminPage = location.pathname.startsWith('/admin');

  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {!isAdminPage && <Navbar />}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/marketplace" element={<Marketplace />} />
              <Route path="/auth/role" element={<RoleSelection />} />
              <Route path="/auth/register/buyer" element={<BuyerRegistration />} />
              <Route path="/auth/register/seller" element={<SellerRegistration />} />
              <Route path="/auth/login" element={<Login />} />
              
              {/* Admin Routes */}
              <Route path="/admin" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminLayout />}>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="design" element={<AdminDesign />} />
                <Route path="homepage" element={<AdminHomepage />} />
                <Route path="games" element={<AdminGames />} />
                <Route path="payments" element={<AdminPayments />} />
                <Route path="settings" element={<AdminSettings />} />
                <Route path="users" element={<AdminUsers />} />
                
                {/* Placeholders for remaining modules */}
                <Route path="builder" element={<div className="p-8 text-white">Page Builder coming soon...</div>} />
                <Route path="media" element={<div className="p-8 text-white">Media Library coming soon...</div>} />
                <Route path="categories" element={<div className="p-8 text-white">Categories Management coming soon...</div>} />
                <Route path="listings" element={<div className="p-8 text-white">Product Management coming soon...</div>} />
                <Route path="orders" element={<div className="p-8 text-white">Order Management coming soon...</div>} />
                <Route path="commissions" element={<div className="p-8 text-white">Commission Management coming soon...</div>} />
                <Route path="wallets" element={<div className="p-8 text-white">Wallet Management coming soon...</div>} />
                <Route path="tickets" element={<div className="p-8 text-white">Support Tickets coming soon...</div>} />
                <Route path="marketing" element={<div className="p-8 text-white">Marketing & Ads coming soon...</div>} />
                <Route path="pages" element={<div className="p-8 text-white">Custom Pages coming soon...</div>} />
                <Route path="languages" element={<div className="p-8 text-white">Language Management coming soon...</div>} />
                <Route path="security" element={<div className="p-8 text-white">Security Logs coming soon...</div>} />
              </Route>
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      {!isAdminPage && <Footer />}
    </div>
  );
}
