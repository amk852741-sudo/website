import { useState } from 'react';
import { 
  CreditCard, 
  ShieldCheck, 
  Globe, 
  Lock, 
  Settings2, 
  RefreshCcw, 
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Save
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface Gateway {
  id: string;
  name: string;
  enabled: boolean;
  mode: 'sandbox' | 'production';
  icon: string;
  description: string;
}

const initialGateways: Gateway[] = [
  { id: 'stripe', name: 'Stripe', enabled: true, mode: 'production', icon: '', description: 'Accept Credit/Debit Cards globally.' },
  { id: 'paypal', name: 'PayPal', enabled: true, mode: 'sandbox', icon: '', description: 'Standard PayPal checkout & subscriptions.' },
  { id: 'vodafone', name: 'Vodafone Cash', enabled: false, mode: 'production', icon: '', description: 'Local wallet transfers in Egypt.' },
  { id: 'instapay', name: 'InstaPay', enabled: true, mode: 'production', icon: '', description: 'Direct bank transfers via IPN.' },
];

export default function AdminPayments() {
  const [gateways, setGateways] = useState<Gateway[]>(initialGateways);
  const [selectedGateway, setSelectedGateway] = useState<Gateway | null>(gateways[0]);

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <div className="label-editorial text-primary mb-2">Commerce Config</div>
          <h1 className="text-4xl heading-editorial">Payment <span className="text-secondary">Infrastructure.</span></h1>
        </div>
        <button className="flex items-center gap-3 px-8 py-4 bg-primary text-white rounded-xl font-black uppercase tracking-widest text-[10px] hover:scale-[1.02] transition-all neon-glow shadow-primary/40">
          <Save size={16} />
          Save Global Config
        </button>
      </header>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="space-y-4">
          <div className="label-editorial text-[9px] px-4 opacity-50 uppercase tracking-widest">Available Gateways</div>
          {gateways.map((gw) => (
            <button
              key={gw.id}
              onClick={() => setSelectedGateway(gw)}
              className={cn(
                "w-full text-left glass p-5 rounded-2xl border-white/5 transition-all flex items-center justify-between group",
                selectedGateway?.id === gw.id ? "bg-primary/10 border-primary/30 ring-1 ring-primary/20" : "hover:bg-white/5"
              )}
            >
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center text-white font-black italic",
                  gw.enabled ? "bg-green-500/20 text-green-500" : "bg-gray-500/20 text-gray-500"
                )}>
                  {gw.name.charAt(0)}
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-white group-hover:text-primary transition-colors">{gw.name}</div>
                  <div className="text-[8px] font-bold text-gray-500 uppercase tracking-widest">{gw.mode}</div>
                </div>
              </div>
              {gw.enabled && <CheckCircle2 size={16} className="text-green-500" />}
            </button>
          ))}
          
          <div className="p-6 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl space-y-3">
            <div className="flex items-center gap-2 text-yellow-500 text-[10px] font-black uppercase tracking-widest">
              <AlertTriangle size={14} /> Security Advisory
            </div>
            <p className="text-[9px] font-bold text-yellow-500/80 uppercase tracking-widest leading-relaxed">
              Always ensure your webhooks are signed and use the latest API versions for maximum security.
            </p>
          </div>
        </div>

        <div className="lg:col-span-2">
          {selectedGateway ? (
            <div className="glass p-8 rounded-3xl space-y-8">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-1">{selectedGateway.name} Integration</h3>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">{selectedGateway.description}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex bg-black/50 rounded-xl p-1">
                    <button 
                      className={cn(
                        "px-4 py-2 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all",
                        selectedGateway.mode === 'sandbox' ? "bg-yellow-500 text-black" : "text-gray-500"
                      )}
                    >
                      Sandbox
                    </button>
                    <button 
                      className={cn(
                        "px-4 py-2 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all",
                        selectedGateway.mode === 'production' ? "bg-green-500 text-white" : "text-gray-500"
                      )}
                    >
                      Live
                    </button>
                  </div>
                  <button className={cn(
                    "px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
                    selectedGateway.enabled ? "bg-red-500/10 text-red-500" : "bg-green-500 text-white"
                  )}>
                    {selectedGateway.enabled ? 'Deactivate' : 'Activate Gateway'}
                  </button>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="label-editorial text-[9px] opacity-50 px-1 uppercase tracking-widest">Public / API Key</label>
                    <div className="relative group">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" size={16} />
                      <input 
                        type="password" 
                        value="pk_live_51M..."
                        className="w-full bg-black/50 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:border-primary outline-none transition-all font-mono text-xs"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="label-editorial text-[9px] opacity-50 px-1 uppercase tracking-widest">Webhook Secret</label>
                    <div className="relative group">
                      <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" size={16} />
                      <input 
                        type="password" 
                        value="whsec_821..."
                        className="w-full bg-black/50 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:border-primary outline-none transition-all font-mono text-xs"
                      />
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="label-editorial text-[9px] opacity-50 px-1 uppercase tracking-widest">Secret Key</label>
                    <div className="relative group">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" size={16} />
                      <input 
                        type="password" 
                        value="sk_live_v91..."
                        className="w-full bg-black/50 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:border-primary outline-none transition-all font-mono text-xs"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="label-editorial text-[9px] opacity-50 px-1 uppercase tracking-widest">Webhook URL</label>
                    <div className="flex items-center gap-2">
                      <input 
                        type="text" 
                        readOnly
                        value="https://api.trgames.com/v1/webhooks/stripe"
                        className="w-full bg-black/50 border border-white/10 rounded-xl py-4 px-6 text-gray-500 font-mono text-[10px]"
                      />
                      <button className="p-4 bg-white/5 hover:bg-white/10 rounded-xl transition-all">
                        <ExternalLink size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-white/5 flex gap-4">
                <button className="flex items-center gap-3 px-6 py-3 bg-white/5 text-white rounded-xl font-black uppercase tracking-widest text-[9px] hover:bg-white/10 transition-all">
                  <RefreshCcw size={14} />
                  Test Connection
                </button>
                <div className="flex items-center gap-2 text-[9px] font-bold text-green-500 uppercase tracking-widest">
                  <CheckCircle2 size={14} /> Systems Linked
                </div>
              </div>
            </div>
          ) : (
            <div className="glass h-full rounded-3xl flex flex-col items-center justify-center text-gray-500 gap-4 opacity-50">
              <CreditCard size={64} strokeWidth={1} />
              <div className="text-[10px] font-black uppercase tracking-[0.2em]">Select a gateway to configure</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
