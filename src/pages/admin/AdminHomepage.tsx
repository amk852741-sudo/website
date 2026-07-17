import { useState } from 'react';
import { motion, Reorder } from 'motion/react';
import { 
  GripVertical, 
  Eye, 
  EyeOff, 
  Plus, 
  Trash2, 
  Image as ImageIcon, 
  Video, 
  Edit3,
  Check,
  Layout,
  PlayCircle
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface Section {
  id: string;
  type: string;
  title: string;
  visible: boolean;
}

const initialSections: Section[] = [
  { id: 'hero', type: 'Hero Banner', title: 'Main Promotion', visible: true },
  { id: 'categories', type: 'Grid', title: 'Game Categories', visible: true },
  { id: 'featured', type: 'Slider', title: 'Featured Accounts', visible: true },
  { id: 'sellers', type: 'List', title: 'Top Sellers', visible: true },
  { id: 'faq', type: 'Accordion', title: 'Frequently Asked Questions', visible: false },
];

export default function AdminHomepage() {
  const [sections, setSections] = useState<Section[]>(initialSections);
  const [heroData, setHeroData] = useState({
    title: 'THE ULTIMATE GAMING MARKETPLACE.',
    subtitle: 'BUY & SELL PREMIUM ACCOUNTS, COINS, AND SKINS WITH ZERO RISK.',
    buttonText: 'EXPLORE NOW',
    mediaType: 'image' as 'image' | 'video',
    mediaUrl: '',
  });

  const toggleVisibility = (id: string) => {
    setSections(sections.map(s => s.id === id ? { ...s, visible: !s.visible } : s));
  };

  const removeSection = (id: string) => {
    setSections(sections.filter(s => s.id !== id));
  };

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <div className="label-editorial text-primary mb-2">Homepage Management</div>
          <h1 className="text-4xl heading-editorial">Layout <span className="text-secondary">Structure.</span></h1>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-xl font-black uppercase tracking-widest text-[10px] hover:scale-[1.02] transition-all neon-glow shadow-primary/40">
            <Check size={16} />
            Publish Layout
          </button>
        </div>
      </header>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Hero Section Config */}
        <div className="space-y-6">
          <div className="glass p-8 rounded-3xl space-y-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-black italic uppercase tracking-tighter">Hero Config</h3>
              <div className="flex bg-black/50 rounded-xl p-1">
                <button 
                  onClick={() => setHeroData({...heroData, mediaType: 'image'})}
                  className={cn(
                    "px-4 py-2 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all",
                    heroData.mediaType === 'image' ? "bg-primary text-white" : "text-gray-500"
                  )}
                >
                  <ImageIcon size={14} className="mb-1 mx-auto" />
                  Image
                </button>
                <button 
                  onClick={() => setHeroData({...heroData, mediaType: 'video'})}
                  className={cn(
                    "px-4 py-2 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all",
                    heroData.mediaType === 'video' ? "bg-primary text-white" : "text-gray-500"
                  )}
                >
                  <Video size={14} className="mb-1 mx-auto" />
                  Video
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="label-editorial text-[9px] opacity-50 px-1 uppercase tracking-widest">Headline</label>
                <input 
                  type="text" 
                  value={heroData.title}
                  onChange={(e) => setHeroData({...heroData, title: e.target.value})}
                  className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-6 text-white focus:border-primary outline-none transition-all font-black italic uppercase tracking-tighter text-xl"
                />
              </div>
              <div className="space-y-2">
                <label className="label-editorial text-[9px] opacity-50 px-1 uppercase tracking-widest">Description</label>
                <textarea 
                  rows={3}
                  value={heroData.subtitle}
                  onChange={(e) => setHeroData({...heroData, subtitle: e.target.value})}
                  className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-6 text-white focus:border-primary outline-none transition-all font-bold text-sm tracking-widest uppercase leading-relaxed resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="label-editorial text-[9px] opacity-50 px-1 uppercase tracking-widest">Button Text</label>
                  <input 
                    type="text" 
                    value={heroData.buttonText}
                    className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-6 text-white focus:border-primary outline-none transition-all font-bold text-[10px] tracking-widest"
                  />
                </div>
                <div className="space-y-2">
                  <label className="label-editorial text-[9px] opacity-50 px-1 uppercase tracking-widest">Media URL</label>
                  <input 
                    type="text" 
                    placeholder="https://..."
                    className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-6 text-white focus:border-primary outline-none transition-all font-mono text-[10px]"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="glass p-8 rounded-3xl">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-black italic uppercase tracking-tighter">Section Ordering</h3>
              <button className="p-2 bg-primary/20 text-primary rounded-lg hover:scale-110 transition-transform">
                <Plus size={20} />
              </button>
            </div>

            <Reorder.Group axis="y" values={sections} onReorder={setSections} className="space-y-3">
              {sections.map((section) => (
                <Reorder.Item 
                  key={section.id} 
                  value={section}
                  className={cn(
                    "bg-white/5 border border-white/5 p-4 rounded-2xl flex items-center justify-between group transition-all",
                    !section.visible && "opacity-40 grayscale"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <GripVertical className="text-gray-600 cursor-grab active:cursor-grabbing group-hover:text-primary transition-colors" size={20} />
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-white">{section.title}</div>
                      <div className="text-[8px] font-bold text-gray-500 uppercase tracking-[0.2em]">{section.type}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => toggleVisibility(section.id)}
                      className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-all"
                    >
                      {section.visible ? <Eye size={18} /> : <EyeOff size={18} />}
                    </button>
                    <button className="p-2 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white transition-all">
                      <Edit3 size={18} />
                    </button>
                    <button 
                      onClick={() => removeSection(section.id)}
                      className="p-2 hover:bg-red-500/10 rounded-lg text-gray-400 hover:text-red-500 transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          </div>
        </div>

        {/* Live Preview Area */}
        <div className="space-y-4">
          <div className="label-editorial text-[9px] px-4 opacity-50 uppercase tracking-widest text-center">Mobile Preview</div>
          <div className="max-w-[320px] mx-auto rounded-[3rem] border-[12px] border-zinc-900 overflow-hidden shadow-2xl aspect-[9/19] bg-black relative">
            {/* Hero Preview */}
            <div className="relative aspect-[4/5] bg-zinc-800 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10" />
              {heroData.mediaType === 'video' ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <PlayCircle size={64} className="text-white/20" />
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <ImageIcon size={64} className="text-white/10" />
                </div>
              )}
              <div className="absolute bottom-10 left-6 right-6 z-20 space-y-3">
                <h2 className="text-2xl font-black italic uppercase tracking-tighter text-white leading-tight">
                  {heroData.title}
                </h2>
                <p className="text-[8px] font-bold text-gray-300 uppercase tracking-widest leading-relaxed">
                  {heroData.subtitle}
                </p>
                <button className="px-6 py-3 bg-primary text-white text-[9px] font-black uppercase tracking-widest rounded-full">
                  {heroData.buttonText}
                </button>
              </div>
            </div>

            {/* Sections Preview */}
            <div className="p-6 space-y-8 pb-20">
              {sections.filter(s => s.visible).slice(1).map(section => (
                <div key={section.id} className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="text-[10px] font-black uppercase tracking-widest text-white">{section.title}</div>
                    <div className="text-[8px] font-black uppercase tracking-widest text-primary">See All</div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="aspect-square bg-white/5 rounded-2xl animate-pulse" />
                    <div className="aspect-square bg-white/5 rounded-2xl animate-pulse" />
                  </div>
                </div>
              ))}
            </div>

            {/* Mock Header */}
            <div className="absolute top-0 left-0 right-0 p-6 z-30 flex justify-between items-center">
              <div className="w-8 h-8 rounded bg-primary" />
              <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-xl" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
