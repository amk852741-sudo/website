import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Edit3, 
  Trash2, 
  Eye, 
  EyeOff,
  ChevronRight,
  PlusCircle,
  Pin,
  MessageSquare,
  Package,
  CheckCircle2
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface Game {
  id: string;
  name: string;
  description: string;
  listings: number;
  status: 'active' | 'hidden';
  order: number;
  color: string;
  image: string;
  pinned: boolean;
}

const initialGames: Game[] = [
  { id: '1', name: 'PUBG Mobile', description: 'Premium accounts and UC skins.', listings: 432, status: 'active', order: 1, color: '#FFD700', image: '', pinned: true },
  { id: '2', name: 'Free Fire', description: 'Diamonds and account bundles.', listings: 281, status: 'active', order: 2, color: '#FF4500', image: '', pinned: true },
  { id: '3', name: 'Valorant', description: 'Skins, ranks, and point cards.', listings: 156, status: 'active', order: 3, color: '#FF4655', image: '', pinned: false },
  { id: '4', name: 'Fortnite', description: 'OG accounts and V-Bucks.', listings: 92, status: 'hidden', order: 4, color: '#6A0DAD', image: '', pinned: false },
];

export default function AdminGames() {
  const [games, setGames] = useState<Game[]>(initialGames);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-end">
        <div>
          <div className="label-editorial text-primary mb-2">Catalog Management</div>
          <h1 className="text-4xl heading-editorial">Game <span className="text-secondary">Library.</span></h1>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-3 px-6 py-4 bg-primary text-white rounded-xl font-black uppercase tracking-widest text-[10px] hover:scale-[1.02] transition-all neon-glow"
        >
          <PlusCircle size={18} />
          Register New Game
        </button>
      </header>

      <div className="flex gap-4">
        <div className="flex-grow relative group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="SEARCH GAMES BY TITLE OR KEYWORD..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/5 rounded-2xl py-5 pl-14 pr-6 text-white focus:border-primary/50 outline-none transition-all label-editorial normal-case tracking-widest text-sm"
          />
        </div>
        <button className="glass px-8 py-5 rounded-2xl flex items-center gap-4 hover:bg-white/10 transition-all label-editorial text-white tracking-widest">
          <Filter size={18} className="text-primary" />
          Refine
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {games.map((game) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              key={game.id}
              className={cn(
                "glass p-6 rounded-3xl relative overflow-hidden group border-white/5 hover:border-primary/30 transition-all",
                game.status === 'hidden' && "opacity-60 grayscale"
              )}
            >
              <div className="flex justify-between items-start mb-6">
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-black shadow-lg"
                  style={{ backgroundColor: game.color }}
                >
                  <Gamepad2 size={28} />
                </div>
                <div className="flex gap-1">
                  <button className="p-2 hover:bg-white/5 rounded-lg text-gray-500 hover:text-white transition-all">
                    <Pin size={16} className={game.pinned ? "text-primary" : ""} />
                  </button>
                  <button className="p-2 hover:bg-white/5 rounded-lg text-gray-500 hover:text-white transition-all">
                    <Edit3 size={16} />
                  </button>
                  <button className="p-2 hover:bg-red-500/10 rounded-lg text-gray-500 hover:text-red-500 transition-all">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-xl font-black italic uppercase tracking-tighter text-white group-hover:text-primary transition-colors">{game.name}</h3>
                    {game.status === 'active' ? (
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                    ) : (
                      <div className="w-2 h-2 bg-gray-500 rounded-full" />
                    )}
                  </div>
                  <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest line-clamp-2">{game.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.2em] text-gray-600">
                      <Package size={10} /> Active Listings
                    </div>
                    <div className="text-lg font-black italic tracking-tighter text-white">{game.listings}</div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.2em] text-gray-600">
                      <ChevronRight size={10} /> Order ID
                    </div>
                    <div className="text-lg font-black italic tracking-tighter text-white">#{game.order}</div>
                  </div>
                </div>

                <button className="w-full py-3 bg-white/5 hover:bg-primary/20 text-gray-400 hover:text-primary rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">
                  Manage Sub-Categories
                </button>
              </div>

              {/* Decorative background logo */}
              <div 
                className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-125 transition-transform duration-500 pointer-events-none"
                style={{ color: game.color }}
              >
                <Gamepad2 size={120} />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
