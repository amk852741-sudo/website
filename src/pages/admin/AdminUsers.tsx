import { useState } from 'react';
import { 
  Search, 
  Filter, 
  MoreVertical, 
  UserPlus, 
  Ban, 
  ShieldCheck, 
  CheckCircle2, 
  XCircle,
  MoreHorizontal,
  Mail,
  User as UserIcon,
  Calendar
} from 'lucide-react';

const users = [
  { id: '1', name: 'Alex Thompson', email: 'alex@example.com', role: 'Seller', status: 'Verified', joined: '2024-03-12', balance: '$1,240' },
  { id: '2', name: 'Sarah Chen', email: 'sarah.c@gmail.com', role: 'Buyer', status: 'Pending', joined: '2024-03-15', balance: '$0' },
  { id: '3', name: 'Marcus Miller', email: 'marcus@gaming.io', role: 'Seller', status: 'Banned', joined: '2023-11-20', balance: '$450' },
  { id: '4', name: 'Elena Rodriguez', email: 'elena.r@outlook.com', role: 'Buyer', status: 'Verified', joined: '2024-01-05', balance: '$2,100' },
  { id: '5', name: 'Ivan Sokolov', email: 'ivan@pro-gamer.com', role: 'Seller', status: 'Verified', joined: '2024-02-28', balance: '$8,900' },
];

export default function AdminUsers() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <div className="label-editorial text-primary mb-2">User Directory</div>
          <h1 className="text-4xl heading-editorial">Player <span className="text-secondary">Management.</span></h1>
        </div>
        <button className="flex items-center gap-3 px-6 py-4 bg-primary text-white rounded-xl font-black uppercase tracking-widest text-[10px] hover:scale-[1.02] transition-all neon-glow">
          <UserPlus size={16} />
          Manual Registration
        </button>
      </header>

      <div className="flex gap-4">
        <div className="flex-grow relative group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="SEARCH USERS BY NAME, EMAIL, OR ID..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/5 rounded-2xl py-5 pl-14 pr-6 text-white focus:border-primary/50 outline-none transition-all shadow-2xl label-editorial normal-case tracking-widest text-sm"
          />
        </div>
        <button className="glass px-8 py-5 rounded-2xl flex items-center gap-4 hover:bg-white/10 transition-all label-editorial text-white tracking-widest">
          <Filter size={18} className="text-primary" />
          Filter
        </button>
      </div>

      <div className="glass rounded-3xl overflow-hidden border-white/5">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 bg-white/[0.02]">
              <th className="px-8 py-6 label-editorial text-[9px]">User Info</th>
              <th className="px-8 py-6 label-editorial text-[9px]">Role</th>
              <th className="px-8 py-6 label-editorial text-[9px]">Verification</th>
              <th className="px-8 py-6 label-editorial text-[9px]">Joined Date</th>
              <th className="px-8 py-6 label-editorial text-[9px]">Wallet Balance</th>
              <th className="px-8 py-6 label-editorial text-[9px] text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-white/[0.02] transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-primary font-black italic">
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white group-hover:text-primary transition-colors">{user.name}</div>
                      <div className="text-xs text-gray-500 flex items-center gap-2">
                        <Mail size={12} /> {user.email}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className={cn(
                    "inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider",
                    user.role === 'Seller' ? "bg-secondary/10 text-secondary" : "bg-purple-500/10 text-purple-500"
                  )}>
                    {user.role}
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className={cn(
                    "flex items-center gap-2 text-xs font-bold",
                    user.status === 'Verified' ? "text-green-500" : 
                    user.status === 'Banned' ? "text-red-500" : "text-yellow-500"
                  )}>
                    {user.status === 'Verified' && <CheckCircle2 size={16} />}
                    {user.status === 'Banned' && <XCircle size={16} />}
                    {user.status === 'Pending' && <ShieldCheck size={16} />}
                    {user.status}
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className="text-xs text-gray-400 font-medium flex items-center gap-2">
                    <Calendar size={14} className="text-gray-600" />
                    {user.joined}
                  </div>
                </td>
                <td className="px-8 py-6">
                  <div className="text-sm font-black italic tracking-tighter text-white">{user.balance}</div>
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="p-2 hover:bg-white/5 rounded-lg text-gray-500 hover:text-white transition-all">
                      <Ban size={18} />
                    </button>
                    <button className="p-2 hover:bg-white/5 rounded-lg text-gray-500 hover:text-white transition-all">
                      <MoreHorizontal size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const cn = (...classes: any[]) => classes.filter(Boolean).join(' ');
