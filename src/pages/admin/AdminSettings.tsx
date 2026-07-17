import { useState } from 'react';
import { 
  Settings, 
  Mail, 
  Phone, 
  Globe, 
  Share2, 
  BarChart3, 
  Shield, 
  Save,
  MessageSquare,
  Facebook,
  Twitter,
  Instagram,
  Youtube
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function AdminSettings() {
  const [activeTab, setActiveTab] = useState<'general' | 'contact' | 'social' | 'analytics'>('general');

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <div className="label-editorial text-primary mb-2">Core Configuration</div>
          <h1 className="text-4xl heading-editorial">System <span className="text-secondary">Environment.</span></h1>
        </div>
        <button className="flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-xl font-black uppercase tracking-widest text-[10px] hover:scale-[1.02] transition-all neon-glow shadow-primary/40">
          <Save size={16} />
          Save Settings
        </button>
      </header>

      <div className="flex gap-2 p-1 bg-white/5 rounded-2xl w-fit">
        {[
          { id: 'general', icon: Settings, label: 'General' },
          { id: 'contact', icon: Phone, label: 'Contact Info' },
          { id: 'social', icon: Share2, label: 'Social Links' },
          { id: 'analytics', icon: BarChart3, label: 'Tracking & Pixels' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "flex items-center gap-3 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
              activeTab === tab.id ? "bg-primary text-white shadow-lg" : "text-gray-500 hover:text-white hover:bg-white/5"
            )}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="glass p-8 rounded-3xl border-white/5 max-w-4xl">
        {activeTab === 'general' && (
          <div className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="label-editorial text-[9px] opacity-50 px-1 uppercase tracking-widest">Site Name</label>
                <input 
                  type="text" 
                  defaultValue="TR Games"
                  className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-6 text-white focus:border-primary outline-none transition-all font-bold"
                />
              </div>
              <div className="space-y-2">
                <label className="label-editorial text-[9px] opacity-50 px-1 uppercase tracking-widest">Support Email</label>
                <input 
                  type="email" 
                  defaultValue="support@trgames.com"
                  className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-6 text-white focus:border-primary outline-none transition-all font-bold"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="label-editorial text-[9px] opacity-50 px-1 uppercase tracking-widest">Maintenance Mode</label>
              <div className="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/5">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-white mb-1">Status: Operational</div>
                  <div className="text-[8px] font-bold text-gray-500 uppercase">When active, only admins can access the frontend.</div>
                </div>
                <div className="w-12 h-6 bg-gray-800 rounded-full relative cursor-pointer group">
                  <div className="absolute left-1 top-1 w-4 h-4 bg-gray-600 rounded-full transition-all group-hover:bg-primary" />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="label-editorial text-[9px] opacity-50 px-1 uppercase tracking-widest">Public Phone Number</label>
                <div className="relative group">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" size={16} />
                  <input type="text" className="w-full bg-black/50 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:border-primary outline-none transition-all font-bold" defaultValue="+20 100 000 0000" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="label-editorial text-[9px] opacity-50 px-1 uppercase tracking-widest">WhatsApp Business</label>
                <div className="relative group">
                  <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" size={16} />
                  <input type="text" className="w-full bg-black/50 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:border-primary outline-none transition-all font-bold" defaultValue="+20 100 000 0000" />
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <label className="label-editorial text-[9px] opacity-50 px-1 uppercase tracking-widest">Office Address</label>
              <textarea rows={3} className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-6 text-white focus:border-primary outline-none transition-all font-bold resize-none" defaultValue="New Cairo, Egypt" />
            </div>
          </div>
        )}

        {activeTab === 'social' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="label-editorial text-[9px] opacity-50 px-1 uppercase tracking-widest flex items-center gap-2"><Facebook size={12} /> Facebook</label>
              <input type="text" className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-6 text-white focus:border-primary outline-none transition-all font-mono text-xs" placeholder="https://facebook.com/..." />
            </div>
            <div className="space-y-2">
              <label className="label-editorial text-[9px] opacity-50 px-1 uppercase tracking-widest flex items-center gap-2"><Twitter size={12} /> X / Twitter</label>
              <input type="text" className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-6 text-white focus:border-primary outline-none transition-all font-mono text-xs" placeholder="https://x.com/..." />
            </div>
            <div className="space-y-2">
              <label className="label-editorial text-[9px] opacity-50 px-1 uppercase tracking-widest flex items-center gap-2"><Instagram size={12} /> Instagram</label>
              <input type="text" className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-6 text-white focus:border-primary outline-none transition-all font-mono text-xs" placeholder="https://instagram.com/..." />
            </div>
            <div className="space-y-2">
              <label className="label-editorial text-[9px] opacity-50 px-1 uppercase tracking-widest flex items-center gap-2"><Youtube size={12} /> YouTube</label>
              <input type="text" className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-6 text-white focus:border-primary outline-none transition-all font-mono text-xs" placeholder="https://youtube.com/..." />
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="label-editorial text-[9px] opacity-50 px-1 uppercase tracking-widest">Google Analytics (G-XXXXX)</label>
              <input type="text" className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-6 text-white focus:border-primary outline-none transition-all font-mono text-xs" placeholder="G-123456789" />
            </div>
            <div className="space-y-2">
              <label className="label-editorial text-[9px] opacity-50 px-1 uppercase tracking-widest">Facebook Pixel ID</label>
              <input type="text" className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-6 text-white focus:border-primary outline-none transition-all font-mono text-xs" placeholder="123456789012345" />
            </div>
            <div className="space-y-2">
              <label className="label-editorial text-[9px] opacity-50 px-1 uppercase tracking-widest">Google Tag Manager (GTM-XXXXX)</label>
              <input type="text" className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-6 text-white focus:border-primary outline-none transition-all font-mono text-xs" placeholder="GTM-ABCDEF" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
