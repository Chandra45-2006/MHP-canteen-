import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Users, Utensils, Star, Award, Heart, Leaf } from 'lucide-react';

interface AboutViewProps {
  onBack: () => void;
}

export default function AboutView({ onBack }: AboutViewProps) {
  const stats = [
    { label: 'Daily Orders', value: '500+' },
    { label: 'Menu Items', value: '60+' },
    { label: 'Happy Students', value: '5000+' },
    { label: 'Years Running', value: '8+' },
  ];

  const team = [
    { name: 'Chef Ravi Kumar', role: 'Head Chef', img: 'https://i.pravatar.cc/150?u=chef1' },
    { name: 'Priya Sharma', role: 'Operations Manager', img: 'https://i.pravatar.cc/150?u=mgr1' },
    { name: 'Arun Reddy', role: 'Quality Control', img: 'https://i.pravatar.cc/150?u=qc1' },
  ];

  return (
    <div className="min-h-screen bg-surface">
      {/* Navbar */}
      <header className="fixed top-0 w-full z-50 glass-effect border-b border-outline-variant/20 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/favicon.png" alt="MHP Canteen" className="w-8 h-8 object-contain" />
            <span className="text-2xl font-black tracking-tight text-primary">MHP Smart Canteen</span>
          </div>
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-outline hover:text-primary transition-all group font-bold text-sm"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Menu
          </button>
        </div>
      </header>

      <main className="pt-24 pb-20">
        {/* Hero */}
        <section className="relative h-72 overflow-hidden mb-20">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1400&auto=format&fit=crop"
            alt="Canteen"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/40 flex items-center px-12">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} className="text-white space-y-4">
              <span className="text-xs font-black uppercase tracking-widest bg-white/20 px-4 py-1.5 rounded-full">Our Story</span>
              <h1 className="text-5xl font-black leading-tight">About MHP<br />Smart Canteen</h1>
              <p className="text-white/80 max-w-lg text-lg">Serving fresh, nutritious meals to the Vignan University community since 2016.</p>
            </motion.div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-6 space-y-20">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white border border-outline-variant/20 rounded-2xl p-8 text-center shadow-ambient"
              >
                <p className="text-4xl font-black text-primary mb-2">{s.value}</p>
                <p className="text-sm font-semibold text-on-surface-variant">{s.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Mission */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <span className="text-xs font-black uppercase tracking-widest text-primary">Our Mission</span>
              <h2 className="text-4xl font-black text-on-surface leading-tight">Food that fuels<br />great minds</h2>
              <p className="text-on-surface-variant leading-relaxed">
                MHP Smart Canteen was founded with a simple belief — students and faculty deserve fresh, affordable, and delicious food that keeps them energized throughout the day.
              </p>
              <p className="text-on-surface-variant leading-relaxed">
                We source ingredients locally, prepare everything fresh daily, and use smart ordering technology to reduce wait times and food waste.
              </p>
            </motion.div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: <Leaf className="w-6 h-6" />, title: 'Fresh Daily', desc: 'All items prepared fresh every morning' },
                { icon: <Heart className="w-6 h-6" />, title: 'Made with Love', desc: 'Every dish crafted with care' },
                { icon: <Award className="w-6 h-6" />, title: 'Quality First', desc: 'Highest hygiene and quality standards' },
                { icon: <Users className="w-6 h-6" />, title: 'Community', desc: 'Built for the Vignan family' },
              ].map((v, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="bg-white border border-outline-variant/20 rounded-2xl p-6 shadow-ambient"
                >
                  <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-3">
                    {v.icon}
                  </div>
                  <p className="font-bold text-on-surface text-sm">{v.title}</p>
                  <p className="text-xs text-on-surface-variant mt-1">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Team */}
          <div>
            <div className="text-center mb-12">
              <span className="text-xs font-black uppercase tracking-widest text-primary">The People</span>
              <h2 className="text-4xl font-black text-on-surface mt-2">Meet Our Team</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {team.map((member, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15 }}
                  className="bg-white border border-outline-variant/20 rounded-3xl p-8 text-center shadow-ambient"
                >
                  <img src={member.img} alt={member.name} className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-primary-fixed object-cover" />
                  <p className="font-black text-on-surface text-lg">{member.name}</p>
                  <p className="text-sm text-primary font-semibold mt-1">{member.role}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="w-full border-t border-outline-variant/20 bg-surface-container-low py-8 px-6">
        <div className="max-w-7xl mx-auto text-center text-xs font-bold text-outline">
          © 2024 MHP Smart Canteen Vignan University. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
