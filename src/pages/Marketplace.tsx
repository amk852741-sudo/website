/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Search, Filter, SlidersHorizontal, ChevronDown, Gamepad2 } from 'lucide-react';
import { useState } from 'react';

export default function Marketplace() {
  const { t } = useTranslation();
  const [selectedGame, setSelectedGame] = useState('All Games');

  return (
    <div className="pt-24 pb-20 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16">
          <div className="label-editorial text-primary mb-2">{t('marketplace.discovery')}</div>
          <h1 className="text-6xl heading-editorial mb-4">
            {t('marketplace.title1')} <span className="text-secondary">{t('marketplace.title2')}</span>
          </h1>
          <p className="text-gray-400 label-editorial normal-case lowercase tracking-wider">{t('marketplace.subtitle')}</p>
        </header>

        {/* Filters & Search */}
        <div className="flex flex-col lg:flex-row gap-6 mb-20">
          <div className="flex-grow relative group">
            <Search className="absolute left-6 rtl:left-auto rtl:right-6 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-primary transition-colors" size={18} />
            <input 
              type="text" 
              placeholder={t('marketplace.searchPlaceholder')} 
              className="w-full bg-white/5 border border-white/5 rounded-2xl py-5 pl-14 pr-6 rtl:pl-6 rtl:pr-14 text-white focus:border-primary/50 outline-none transition-all shadow-2xl label-editorial normal-case tracking-widest text-sm"
            />
          </div>
          
          <div className="flex gap-4">
            <button className="glass px-8 py-5 rounded-2xl flex items-center gap-4 hover:bg-white/10 transition-all label-editorial text-white tracking-widest">
              <Gamepad2 size={18} className="text-secondary" />
              {selectedGame}
              <ChevronDown size={14} className="text-gray-500" />
            </button>
            <button className="glass px-8 py-5 rounded-2xl flex items-center gap-4 hover:bg-white/10 transition-all label-editorial text-white tracking-widest">
              <SlidersHorizontal size={18} className="text-primary" />
              {t('marketplace.filter')}
            </button>
          </div>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          {mockListings.map((listing, i) => (
            <motion.div
              key={listing.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -10 }}
              className="glass rounded-[2rem] overflow-hidden group border-transparent hover:border-primary/30 transition-all shadow-2xl"
            >
              <div className="relative aspect-[4/5] overflow-hidden flex items-center justify-center">
                <img 
                  src={listing.image} 
                  alt={listing.title} 
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 group-hover:opacity-100 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                
                <div className="absolute top-6 left-6 rtl:left-auto rtl:right-6 glass px-3 py-1 rounded-full label-editorial text-[8px] text-white tracking-widest">
                  {listing.game}
                </div>
                
                <div className="absolute bottom-6 left-6 right-6 text-left rtl:text-right">
                  <div className="label-editorial text-secondary mb-1">{t('marketplace.eliteListing')}</div>
                  <h3 className="text-white font-black italic uppercase text-lg tracking-tighter leading-none mb-4">{listing.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {listing.tags.map(tag => (
                      <span key={tag} className="text-[8px] font-black uppercase tracking-widest bg-white/10 text-gray-300 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="p-8 bg-zinc-900/50">
                <div className="flex items-center justify-between mb-2">
                  <div className="label-editorial">{t('marketplace.marketValue')}</div>
                  <div className="text-2xl font-black italic text-white tracking-tighter">${listing.price}</div>
                </div>
                <button className="w-full mt-4 py-4 bg-white text-black rounded-xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-secondary transition-all active:scale-95">
                  {t('marketplace.purchaseAsset')}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

const mockListings = [
  {
    id: '1',
    title: 'Immortal Valorant - Reaver & Prime Skins',
    game: 'Valorant',
    price: 350,
    image: 'https://images.unsplash.com/photo-1624138784614-87fd1b6528f8?q=80&w=600&auto=format&fit=crop',
    tags: ['Immortal', '50+ Skins', 'Region: EU'],
    verified: true
  },
  {
    id: '2',
    title: 'OG Fortnite Account - Renegade Raider',
    game: 'Fortnite',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1589241062272-c0a000072dfa?q=80&w=600&auto=format&fit=crop',
    tags: ['OG', 'Rare Skins', 'Full Access'],
    verified: true
  },
  {
    id: '3',
    title: 'League of Legends - Level 400 - All Champs',
    game: 'LoL',
    price: 250,
    image: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?q=80&w=600&auto=format&fit=crop',
    tags: ['Diamond', '200+ Skins', 'Region: NA'],
    verified: false
  },
  {
    id: '4',
    title: 'Clash of Clans - TH15 Max - 5k Gems',
    game: 'CoC',
    price: 450,
    image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=600&auto=format&fit=crop',
    tags: ['Max TH', 'High Hero Levels'],
    verified: true
  },
  {
    id: '5',
    title: 'CS2 Account - Global Elite - Dragon Lore',
    game: 'CS2',
    price: 2500,
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=600&auto=format&fit=crop',
    tags: ['Global Elite', 'Prime', 'Rare Knife'],
    verified: true
  },
  {
    id: '6',
    title: 'Genshin Impact - AR 60 - Raiden C6',
    game: 'Genshin',
    price: 800,
    image: 'https://images.unsplash.com/photo-1614680376593-902f74cf0d41?q=80&w=600&auto=format&fit=crop',
    tags: ['AR 60', 'C6 Raiden', 'Region: ASIA'],
    verified: false
  },
  {
    id: '7',
    title: 'Apex Legends - Predator - 20 Kill Badge',
    game: 'Apex',
    price: 550,
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=600&auto=format&fit=crop',
    tags: ['Predator', 'Wraith Main', 'Heirlooms'],
    verified: true
  },
  {
    id: '8',
    title: 'Roblox - Limited Items - 100k Robux',
    game: 'Roblox',
    price: 600,
    image: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=600&auto=format&fit=crop',
    tags: ['Limiteds', 'Group Owner'],
    verified: true
  }
];
