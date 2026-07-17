import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Palette, 
  Upload, 
  Globe, 
  Info, 
  Check, 
  Eye,
  RefreshCcw,
  Layout,
  Type
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function AdminDesign() {
  const [activeTab, setActiveTab] = useState<'branding' | 'colors' | 'meta'>('branding');
  
  // Theme state
  const [theme, setTheme] = useState({
    primary: '#7C3AED',
    secondary: '#00E5FF',
    background: '#000000',
    card: '#18181b',
    text: '#ffffff',
    button: '#7C3AED',
    glow: 'rgba(124, 58, 237, 0.4)',
    border: 'rgba(255, 255, 255, 0.1)',
  });

  const [siteInfo, setSiteInfo] = useState({
    name: 'TR Games',
    description: 'The ultimate marketplace for gaming assets and accounts.',
    favicon: null,
    logo: null,
    ogImage: null,
  });

  const ColorInput = ({ label, value, onChange, id }: any) => (
    <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 group hover:border-primary/30 transition-all">
      <div className="flex flex-col">
        <label htmlFor={id} className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">{label}</label>
        <span className="text-xs font-mono text-gray-500 uppercase">{value}</span>
      </div>
      <div className="relative">
        <input 
          id={id}
          type="color" 
          value={value} 
          onChange={(e) => onChange(e.target.value)}
          className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-none"
        />
        <div className="absolute inset-0 pointer-events-none rounded-lg ring-1 ring-white/20" />
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <div className="label-editorial text-primary mb-2">Website Management</div>
          <h1 className="text-4xl heading-editorial">Visual <span className="text-secondary">Identity.</span></h1>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-3 px-6 py-4 bg-white/5 text-white rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-white/10 transition-all">
            <RefreshCcw size={16} />
            Reset Defaults
          </button>
          <button className="flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-xl font-black uppercase tracking-widest text-[10px] hover:scale-[1.02] transition-all neon-glow shadow-primary/40">
            <Check size={16} />
            Commit Changes
          </button>
        </div>
      </header>

      <div className="flex gap-2 p-1 bg-white/5 rounded-2xl w-fit">
        {[
          { id: 'branding', icon: Layout, label: 'Branding' },
          { id: 'colors', icon: Palette, label: 'Theme Colors' },
          { id: 'meta', icon: Globe, label: 'SEO & Metadata' }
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

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {activeTab === 'branding' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass p-8 rounded-3xl space-y-8"
            >
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <label className="label-editorial text-[10px] opacity-50 px-1 uppercase tracking-widest">Site Name</label>
                  <input 
                    type="text" 
                    value={siteInfo.name}
                    onChange={(e) => setSiteInfo({...siteInfo, name: e.target.value})}
                    className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-6 text-white focus:border-primary outline-none transition-all font-bold"
                  />
                </div>
                <div className="space-y-4">
                  <label className="label-editorial text-[10px] opacity-50 px-1 uppercase tracking-widest">Tagline / Title</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Ultimate Gaming Marketplace"
                    className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-6 text-white focus:border-primary outline-none transition-all font-bold"
                  />
                </div>
              </div>

              <div className="space-y-6">
                <label className="label-editorial text-[10px] opacity-50 px-1 uppercase tracking-widest">Logo & Icons</label>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white/5 border-2 border-dashed border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center gap-4 group hover:border-primary/50 transition-all cursor-pointer">
                    <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                      <Upload size={24} />
                    </div>
                    <div className="text-center">
                      <div className="text-[10px] font-black uppercase tracking-widest text-white mb-1">Site Logo</div>
                      <div className="text-[8px] font-bold text-gray-500 uppercase">SVG, PNG (Max 2MB)</div>
                    </div>
                  </div>
                  <div className="bg-white/5 border-2 border-dashed border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center gap-4 group hover:border-primary/50 transition-all cursor-pointer">
                    <div className="w-12 h-12 bg-secondary/20 rounded-xl flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                      <Upload size={24} />
                    </div>
                    <div className="text-center">
                      <div className="text-[10px] font-black uppercase tracking-widest text-white mb-1">Favicon</div>
                      <div className="text-[8px] font-bold text-gray-500 uppercase">ICO, PNG (32x32)</div>
                    </div>
                  </div>
                  <div className="bg-white/5 border-2 border-dashed border-white/10 rounded-2xl p-8 flex flex-col items-center justify-center gap-4 group hover:border-primary/50 transition-all cursor-pointer">
                    <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center text-purple-500 group-hover:scale-110 transition-transform">
                      <Upload size={24} />
                    </div>
                    <div className="text-center">
                      <div className="text-[10px] font-black uppercase tracking-widest text-white mb-1">OG Image</div>
                      <div className="text-[8px] font-bold text-gray-500 uppercase">JPEG (1200x630)</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'colors' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass p-8 rounded-3xl space-y-8"
            >
              <div className="grid md:grid-cols-2 gap-4">
                <ColorInput label="Primary Action" id="primary" value={theme.primary} onChange={(c: string) => setTheme({...theme, primary: c})} />
                <ColorInput label="Secondary Accent" id="secondary" value={theme.secondary} onChange={(c: string) => setTheme({...theme, secondary: c})} />
                <ColorInput label="Main Background" id="background" value={theme.background} onChange={(c: string) => setTheme({...theme, background: c})} />
                <ColorInput label="Card Surfaces" id="card" value={theme.card} onChange={(c: string) => setTheme({...theme, card: c})} />
                <ColorInput label="Main Text" id="text" value={theme.text} onChange={(c: string) => setTheme({...theme, text: c})} />
                <ColorInput label="Button Color" id="button" value={theme.button} onChange={(c: string) => setTheme({...theme, button: c})} />
                <ColorInput label="Glow intensity" id="glow" value={theme.glow} onChange={(c: string) => setTheme({...theme, glow: c})} />
                <ColorInput label="Borders & Dividers" id="border" value={theme.border} onChange={(c: string) => setTheme({...theme, border: c})} />
              </div>
            </motion.div>
          )}

          {activeTab === 'meta' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass p-8 rounded-3xl space-y-8"
            >
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="label-editorial text-[10px] opacity-50 px-1 uppercase tracking-widest">Meta Description</label>
                  <textarea 
                    rows={4}
                    value={siteInfo.description}
                    onChange={(e) => setSiteInfo({...siteInfo, description: e.target.value})}
                    className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-6 text-white focus:border-primary outline-none transition-all font-medium text-sm resize-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="label-editorial text-[10px] opacity-50 px-1 uppercase tracking-widest">Keywords (Comma separated)</label>
                  <input 
                    type="text" 
                    className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-6 text-white focus:border-primary outline-none transition-all font-bold"
                    placeholder="gaming, accounts, pubg, marketplace"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <div className="space-y-8">
          <div className="sticky top-8">
            <div className="label-editorial text-[9px] mb-4 px-4 opacity-50 uppercase tracking-widest">Live Preview</div>
            <div 
              className="rounded-[2.5rem] border-[8px] border-zinc-900 overflow-hidden shadow-2xl aspect-[9/16] relative group"
              style={{ backgroundColor: theme.background }}
            >
              {/* Mock App Header */}
              <div className="p-6 border-b border-white/5 flex justify-between items-center" style={{ borderColor: theme.border }}>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-primary" style={{ backgroundColor: theme.primary }} />
                  <span className="text-xs font-black uppercase tracking-tighter" style={{ color: theme.text }}>{siteInfo.name}</span>
                </div>
                <div className="w-6 h-6 rounded-full bg-white/10" />
              </div>

              {/* Mock App Body */}
              <div className="p-6 space-y-6">
                <div className="space-y-2">
                  <div className="h-4 w-2/3 bg-white/20 rounded" style={{ backgroundColor: `${theme.primary}33` }} />
                  <div className="h-8 w-full bg-white/10 rounded-lg" style={{ backgroundColor: `${theme.text}11` }} />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="aspect-square bg-zinc-800 rounded-2xl" style={{ backgroundColor: theme.card }} />
                  <div className="aspect-square bg-zinc-800 rounded-2xl" style={{ backgroundColor: theme.card }} />
                </div>

                <button 
                  className="w-full py-4 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg"
                  style={{ backgroundColor: theme.button, color: '#fff', boxShadow: `0 0 20px ${theme.glow}` }}
                >
                  Buy Now
                </button>
              </div>

              {/* Mock Nav */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-black/80 backdrop-blur-xl border-t border-white/5 flex justify-around" style={{ borderColor: theme.border }}>
                <div className="w-5 h-5 rounded bg-primary" style={{ backgroundColor: theme.primary }} />
                <div className="w-5 h-5 rounded bg-white/20" />
                <div className="w-5 h-5 rounded bg-white/20" />
                <div className="w-5 h-5 rounded bg-white/20" />
              </div>

              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm pointer-events-none">
                <div className="flex flex-col items-center gap-2">
                  <Eye className="text-white" size={32} />
                  <span className="text-[10px] font-black uppercase tracking-widest text-white">Interactive View</span>
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-500 justify-center">
              <Info size={12} className="text-primary" />
              Mobile Responsive Viewport
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
