import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  ShoppingCart, 
  Tag, 
  Settings, 
  LogOut, 
  Shield, 
  AlertCircle,
  FileText,
  BarChart3,
  MessageSquare,
  Ticket,
  Lock,
  Globe,
  Database,
  Palette,
  Home,
  Gamepad2,
  Layers,
  Image as ImageIcon,
  CreditCard,
  Percent,
  Megaphone,
  PlusSquare,
  Code
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useTranslation } from 'react-i18next';

interface SidebarItemProps {
  to: string;
  icon: any;
  label: string;
}

function SidebarItem({ to, icon: Icon, label }: SidebarItemProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) => cn(
        "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group",
        isActive 
          ? "bg-primary/20 text-primary border border-primary/20 shadow-[0_0_15px_rgba(124,58,237,0.1)]" 
          : "text-gray-500 hover:text-white hover:bg-white/5"
      )}
    >
      <Icon size={18} className={cn(
        "transition-transform duration-300 group-hover:scale-110",
        "group-[.active]:text-primary"
      )} />
      <span className="font-bold text-[11px] uppercase tracking-wider">{label}</span>
    </NavLink>
  );
}

export default function Sidebar() {
  const { t } = useTranslation();

  return (
    <div className="w-64 h-screen sticky top-0 bg-zinc-950 border-r border-white/5 p-6 flex flex-col">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
          <Shield size={20} className="text-black" />
        </div>
        <div>
          <h2 className="text-lg font-black italic uppercase tracking-tighter leading-none">TR Games</h2>
          <p className="text-[8px] font-black uppercase tracking-[0.2em] text-primary">Command Center</p>
        </div>
      </div>

      <nav className="flex-grow space-y-1 overflow-y-auto pr-2 custom-scrollbar pb-10">
        <div className="label-editorial text-[9px] mb-2 px-4 opacity-30 uppercase">Main</div>
        <SidebarItem to="/admin/dashboard" icon={LayoutDashboard} label="Analytics" />
        
        <div className="label-editorial text-[9px] mt-6 mb-2 px-4 opacity-30 uppercase">Website</div>
        <SidebarItem to="/admin/design" icon={Palette} label="Design & Colors" />
        <SidebarItem to="/admin/homepage" icon={Home} label="Homepage" />
        <SidebarItem to="/admin/builder" icon={PlusSquare} label="Page Builder" />
        <SidebarItem to="/admin/media" icon={ImageIcon} label="Media Library" />
        
        <div className="label-editorial text-[9px] mt-6 mb-2 px-4 opacity-30 uppercase">Catalog</div>
        <SidebarItem to="/admin/games" icon={Gamepad2} label="Games" />
        <SidebarItem to="/admin/categories" icon={Layers} label="Categories" />
        <SidebarItem to="/admin/listings" icon={Tag} label="Products" />
        
        <div className="label-editorial text-[9px] mt-6 mb-2 px-4 opacity-30 uppercase">Commerce</div>
        <SidebarItem to="/admin/orders" icon={ShoppingCart} label="Orders" />
        <SidebarItem to="/admin/payments" icon={CreditCard} label="Gateways" />
        <SidebarItem to="/admin/commissions" icon={Percent} label="Commissions" />
        <SidebarItem to="/admin/wallets" icon={Database} label="Wallets" />

        <div className="label-editorial text-[9px] mt-6 mb-2 px-4 opacity-30 uppercase">Users & Social</div>
        <SidebarItem to="/admin/users" icon={Users} label="User Directory" />
        <SidebarItem to="/admin/tickets" icon={Ticket} label="Support" />
        <SidebarItem to="/admin/marketing" icon={Megaphone} label="Ads & Popups" />
        
        <div className="label-editorial text-[9px] mt-6 mb-2 px-4 opacity-30 uppercase">Core</div>
        <SidebarItem to="/admin/pages" icon={FileText} label="Custom Pages" />
        <SidebarItem to="/admin/languages" icon={Globe} label="Languages" />
        <SidebarItem to="/admin/settings" icon={Settings} label="System" />
        <SidebarItem to="/admin/security" icon={Lock} label="Security" />
      </nav>

      <div className="mt-auto pt-6 border-t border-white/5">
        <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-500/10 transition-all w-full group">
          <LogOut size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-bold text-[11px] uppercase tracking-wider">Terminate Session</span>
        </button>
      </div>
    </div>
  );
}
