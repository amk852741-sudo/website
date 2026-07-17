/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ChevronRight, Play, Star, ShieldCheck, Zap } from 'lucide-react';

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Background Glows */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-[-100px] right-[-100px] w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-100px] left-[-100px] w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px]" />
          <img 
            src="/src/assets/images/gaming_hero_banner_1784299596160.jpg" 
            className="absolute inset-0 w-full h-full object-cover opacity-20 mask-image-gradient"
            alt="Hero Background"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/30 rounded-full mb-8"
              >
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                <span className="label-editorial text-primary tracking-[0.2em]">Premium Account Escrow</span>
              </motion.div>
              
              <h1 className="text-7xl md:text-8xl heading-editorial mb-8">
                {t('hero.title1')} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  {t('hero.title2')}
                </span>
              </h1>
              
              <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-md leading-relaxed">
                {t('hero.subtitle')}
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  to="/marketplace"
                  className="px-10 py-5 bg-white text-black rounded-xl font-black uppercase tracking-widest hover:scale-105 transition-all shadow-2xl"
                >
                  {t('hero.buyNow')}
                </Link>
                <Link
                  to="/auth/role"
                  className="px-10 py-5 bg-transparent border border-white/20 text-white rounded-xl font-black uppercase tracking-widest backdrop-blur-sm hover:bg-white/5 transition-all"
                >
                  {t('hero.sellNow')}
                </Link>
              </div>

              {/* Stats */}
              <div className="mt-16 flex gap-16">
                <div>
                  <div className="text-4xl font-black text-secondary italic tracking-tighter">42K+</div>
                  <div className="label-editorial mt-1">Verified Trades</div>
                </div>
                <div>
                  <div className="text-4xl font-black text-white italic tracking-tighter">$12M+</div>
                  <div className="label-editorial mt-1">Total Volume</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative hidden lg:flex items-center justify-center"
            >
              <div className="relative w-[450px] h-[550px] rounded-[2.5rem] overflow-hidden glass shadow-2xl group">
                <div className="h-2/3 relative overflow-hidden flex items-center justify-center">
                  <img 
                    src="/src/assets/images/gaming_hero_banner_1784299596160.jpg"
                    className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-1000"
                    alt="Featured Item"
                  />
                  <div className="relative z-10 text-center">
                    <div className="label-editorial text-secondary tracking-[0.4em] mb-2">Featured Asset</div>
                    <div className="text-5xl font-black italic uppercase tracking-tighter text-white">Radiant Elite</div>
                  </div>
                  <div className="absolute top-6 right-6 bg-black/60 px-3 py-1 rounded-full label-editorial text-white border border-white/10">
                    ID: #8821
                  </div>
                </div>
                
                <div className="p-8 bg-zinc-900/50">
                  <div className="flex justify-between items-center mb-8">
                    <div>
                      <div className="label-editorial mb-1">Category</div>
                      <div className="text-white font-bold text-lg italic uppercase">Valorant</div>
                    </div>
                    <div className="text-right">
                      <div className="label-editorial mb-1">Market Price</div>
                      <div className="text-secondary text-2xl font-black italic">$2,450.00</div>
                    </div>
                  </div>
                  
                  <button className="w-full py-4 bg-gradient-to-r from-primary to-accent rounded-xl text-[11px] font-black uppercase tracking-[0.2em] shadow-[0_10px_20px_rgba(124,58,237,0.3)] hover:brightness-110 transition-all">
                    Purchase Securely
                  </button>
                </div>
              </div>

              {/* Floating Decorative Cards */}
              <div className="absolute -bottom-8 -left-12 p-5 glass rounded-2xl shadow-2xl flex items-center gap-4 animate-bounce-subtle z-20">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-orange-400 to-red-500 shadow-lg"></div>
                <div>
                  <div className="label-editorial text-[8px]">Recent Sale</div>
                  <div className="text-xs font-black uppercase italic">Fortnite OG Account</div>
                  <div className="text-xs text-secondary font-bold">$850.00</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Ticker Section */}
      <div className="h-16 bg-black/40 border-y border-white/5 flex items-center gap-12 overflow-hidden">
        <div className="bg-primary px-10 h-full flex items-center skew-x-[-20deg] ml-[-15px]">
          <span className="skew-x-[20deg] label-editorial text-white tracking-[0.3em] whitespace-nowrap">Trending Now</span>
        </div>
        <div className="flex items-center gap-16 label-editorial text-gray-500 whitespace-nowrap animate-marquee">
          {['League of Legends', 'PUBG Mobile', 'Fortnite', 'FC 24', 'Roblox', 'Valorant', 'Clash of Clans'].map(game => (
            <span key={game} className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_rgba(0,229,255,0.8)]"></span> {game}
            </span>
          ))}
        </div>
      </div>

      {/* Featured Games Section */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Trending Games</h2>
            <p className="text-gray-500">Discover accounts for the most popular games right now.</p>
          </div>
          <Link to="/games" className="text-primary font-bold hover:underline">View All Games</Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {featuredGames.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden glass border-transparent group-hover:border-primary/50 transition-all mb-3 relative">
                <img 
                  src={game.banner} 
                  alt={game.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <button className="w-full py-2 bg-primary text-white rounded-lg text-xs font-bold">
                    View Listings
                  </button>
                </div>
              </div>
              <h3 className="text-white font-bold text-sm text-center">{game.name}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-card/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-6">Why Choose TR Games?</h2>
            <p className="text-gray-400">We prioritize security and user experience above everything else.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Escrow Protection',
                desc: 'Your funds are held securely in our system until you confirm the delivery and account details.',
                icon: <ShieldCheck className="w-8 h-8 text-primary" />,
                color: 'bg-primary/10'
              },
              {
                title: 'Fast & Instant',
                desc: 'Verified listings are delivered instantly. Start playing with your new account in minutes.',
                icon: <Zap className="w-8 h-8 text-secondary" />,
                color: 'bg-secondary/10'
              },
              {
                title: '24/7 Support',
                desc: 'Our dedicated support team is available around the clock to assist you with any issues.',
                icon: <MessageSquare className="w-8 h-8 text-accent" />,
                color: 'bg-accent/10'
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="glass p-8 rounded-3xl"
              >
                <div className={`${feature.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const featuredGames = [
  { id: '1', name: 'Valorant', banner: 'https://images.unsplash.com/photo-1624138784614-87fd1b6528f8?q=80&w=400&h=533&auto=format&fit=crop' },
  { id: '2', name: 'Fortnite', banner: 'https://images.unsplash.com/photo-1589241062272-c0a000072dfa?q=80&w=400&h=533&auto=format&fit=crop' },
  { id: '3', name: 'PUBG Mobile', banner: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=400&h=533&auto=format&fit=crop' },
  { id: '4', name: 'League of Legends', banner: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?q=80&w=400&h=533&auto=format&fit=crop' },
  { id: '5', name: 'Minecraft', banner: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?q=80&w=400&h=533&auto=format&fit=crop' },
  { id: '6', name: 'Free Fire', banner: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400&h=533&auto=format&fit=crop' },
];

import { MessageSquare } from 'lucide-react';
