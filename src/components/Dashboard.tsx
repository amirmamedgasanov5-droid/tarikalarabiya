import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { BookOpen, Star, Trophy, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export default function Dashboard() {
  const { t } = useTranslation();
  const [progress, setProgress] = useState({ letters: 0, rules: 0 });

  useEffect(() => {
    async function fetchProgress() {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data } = await supabase
          .from('user_progress')
          .select('lesson_id')
          .eq('user_id', user.id);
        
        if (data) {
          // Simple mock logic for now since we don't have all lessons in DB yet
          setProgress({
            letters: data.filter(p => p.lesson_id.includes('alphabet')).length,
            rules: data.filter(p => p.lesson_id.includes('tajweed')).length
          });
        }
      }
    }
    fetchProgress();
  }, []);

  const stats = [
    { label: 'Öyrənilən hərflər', value: `${progress.letters}/28`, icon: BookOpen, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Təcvid qaydaları', value: `${progress.rules}/15`, icon: Star, color: 'text-amber-500', bg: 'bg-amber-50' },
    { label: 'Gündəlik hədəf', value: '80%', icon: Trophy, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { label: 'Öyrənmə vaxtı', value: '4.5 s', icon: Clock, color: 'text-purple-500', bg: 'bg-purple-50' },
  ];

  return (
    <div className="space-y-8">
      <header>
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold text-gray-900"
        >
          {t('common.welcome')} 👋
        </motion.h1>
        <p className="text-gray-500 mt-2">Ərəb dili və Quran yolunda irəliləyişinizə nəzər salın.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="apple-card flex items-center gap-4"
          >
            <div className={`w-12 h-12 ${stat.bg} rounded-2xl flex items-center justify-center ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
              <p className="text-xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <section className="apple-card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Davam et</h2>
              <Link to="/alphabet" className="text-emerald-600 text-sm font-semibold flex items-center gap-1 hover:underline">
                Hamısına bax <ArrowRight size={16} />
              </Link>
            </div>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-xl border border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer group">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-colors">
                    <BookOpen size={20} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">Dərs {i}: Əlifba əsasları</h3>
                    <p className="text-sm text-gray-500">Mövzu: Hərflərin yazılış formaları</p>
                  </div>
                  <div className="w-24 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: `${i * 30}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="apple-card bg-emerald-600 text-white border-none">
            <h2 className="text-xl font-bold mb-2">Günün Ayəsi</h2>
            <p className="text-emerald-50 text-sm mb-6">"Rəbbinin adını zikr et və bütün varlığınla Ona bağlan!" (Muzzəmmil, 8)</p>
            <button className="w-full py-3 bg-white text-emerald-600 rounded-xl font-bold text-sm shadow-lg shadow-emerald-900/20 hover:bg-emerald-50 transition-colors">
              Quranı aç
            </button>
          </section>

          <section className="apple-card">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Liderlik lövhəsi</h2>
            <div className="space-y-4">
              {[
                { name: 'Əli M.', points: 1250, avatar: 'https://picsum.photos/seed/1/40/40' },
                { name: 'Zəhra K.', points: 1100, avatar: 'https://picsum.photos/seed/2/40/40' },
                { name: 'Ömər F.', points: 950, avatar: 'https://picsum.photos/seed/3/40/40' },
              ].map((user, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <span className="text-sm font-bold text-gray-400 w-4">{idx + 1}</span>
                  <img src={user.avatar} alt="" className="w-10 h-10 rounded-full" referrerPolicy="no-referrer" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.points} xal</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
