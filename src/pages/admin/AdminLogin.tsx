import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Lock, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isFirstLogin, setIsFirstLogin] = useState(false); // This would be determined by backend
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  
  const navigate = useNavigate();

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Simulation of default admin check
    setTimeout(() => {
      if (email === 'owner@trgames.com' && password === 'TR_OWNER#2026') {
        setIsFirstLogin(true);
        setIsLoading(false);
      } else {
        setError('Invalid credentials for Super Admin.');
        setIsLoading(false);
      }
    }, 1500);
  };

  const handlePasswordChange = async (e: FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (newPassword.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    setIsLoading(true);
    setError(null);

    setTimeout(() => {
      setSuccess(true);
      setIsLoading(false);
      setTimeout(() => {
        navigate('/admin/dashboard');
      }, 2000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6 bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.1)_0%,transparent_70%)]">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(124,58,237,0.4)]"
          >
            <Shield size={32} className="text-black" />
          </motion.div>
          <h1 className="text-3xl heading-editorial mb-2">Internal <span className="text-secondary">Security.</span></h1>
          <p className="text-gray-500 label-editorial tracking-[0.3em] text-[8px]">Super Admin Access Only</p>
        </div>

        <AnimatePresence mode="wait">
          {!isFirstLogin && !success ? (
            <motion.div
              key="login"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="glass p-8 rounded-3xl border-white/5"
            >
              <form className="space-y-6" onSubmit={handleLogin}>
                {error && (
                  <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl text-xs font-bold flex items-center gap-2">
                    <Lock size={14} />
                    {error}
                  </div>
                )}

                <div className="space-y-1">
                  <label className="label-editorial text-[9px] opacity-50 px-1">Admin Identity</label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" size={18} />
                    <input 
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:border-primary outline-none transition-all font-bold"
                      placeholder="owner@trgames.com"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="label-editorial text-[9px] opacity-50 px-1">Security Key</label>
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" size={18} />
                    <input 
                      type="password" 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:border-primary outline-none transition-all font-bold"
                      placeholder="••••••••"
                      required
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between px-1">
                  <label className="flex items-center gap-2 cursor-pointer group">
                    <input type="checkbox" className="w-4 h-4 rounded border-white/10 bg-white/5 text-primary focus:ring-primary" />
                    <span className="text-[10px] font-bold text-gray-500 group-hover:text-gray-300 uppercase tracking-widest transition-colors">Remember Session</span>
                  </label>
                  <button type="button" className="text-[10px] font-bold text-primary uppercase tracking-widest hover:text-secondary transition-colors">Recovery</button>
                </div>

                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 bg-primary text-white rounded-xl font-black uppercase tracking-widest text-xs hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_20px_rgba(124,58,237,0.3)] disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isLoading ? 'Verifying...' : 'Authenticate'}
                  {!isLoading && <ArrowRight size={16} />}
                </button>
              </form>
            </motion.div>
          ) : isFirstLogin && !success ? (
            <motion.div
              key="password-change"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass p-8 rounded-3xl border-white/5"
            >
              <div className="mb-6 p-4 bg-primary/10 border border-primary/20 rounded-xl">
                <p className="text-[10px] font-bold text-primary uppercase tracking-widest leading-relaxed">
                  First login detected. Security protocol requires a mandatory password update.
                </p>
              </div>

              <form className="space-y-6" onSubmit={handlePasswordChange}>
                {error && (
                  <div className="bg-red-500/10 border border-red-500/20 text-red-500 p-4 rounded-xl text-xs font-bold flex items-center gap-2">
                    <Lock size={14} />
                    {error}
                  </div>
                )}

                <div className="space-y-1">
                  <label className="label-editorial text-[9px] opacity-50 px-1">New Password</label>
                  <input 
                    type="password" 
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-4 text-white focus:border-primary outline-none transition-all font-bold"
                    placeholder="Enter new password"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="label-editorial text-[9px] opacity-50 px-1">Confirm Password</label>
                  <input 
                    type="password" 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-4 text-white focus:border-primary outline-none transition-all font-bold"
                    placeholder="Confirm new password"
                    required
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 bg-secondary text-black rounded-xl font-black uppercase tracking-widest text-xs hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_20px_rgba(0,229,255,0.3)] disabled:opacity-50"
                >
                  {isLoading ? 'Updating...' : 'Secure Account'}
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass p-12 rounded-3xl border-white/5 text-center"
            >
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
                <CheckCircle2 size={40} />
              </div>
              <h2 className="text-2xl font-black italic uppercase tracking-tighter mb-2">Access Granted</h2>
              <p className="text-gray-500 label-editorial tracking-[0.2em] text-[8px]">Redirecting to Command Center...</p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 flex justify-center gap-6 opacity-30">
          <div className="flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.2em]">
            <Lock size={10} /> Encrypted
          </div>
          <div className="flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.2em]">
            <Shield size={10} /> Multi-Factor
          </div>
        </div>
      </div>
    </div>
  );
}
