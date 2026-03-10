import { BrowserRouter as Router, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Music, 
  Settings, 
  Menu, 
  X,
  ChevronRight,
  GraduationCap,
  LogOut
} from 'lucide-react';
import { useState, useEffect } from 'react';
import './i18n/config';
import { cn } from './lib/utils';
import { supabase } from './lib/supabase';
import { User } from '@supabase/supabase-js';

// Components
import Dashboard from './components/Dashboard';
import Alphabet from './components/Alphabet';
import Tajweed from './components/Tajweed';
import QuranReader from './components/QuranReader';
import SettingsView from './components/Settings';
import Auth from './components/Auth';

function Sidebar({ isOpen, setIsOpen, user }: { isOpen: boolean; setIsOpen: (v: boolean) => void; user: User | null }) {
  const { t } = useTranslation();
  const location = useLocation();

  const menuItems = [
    { path: '/', icon: LayoutDashboard, label: t('common.dashboard') },
    { path: '/alphabet', icon: GraduationCap, label: t('common.alphabet') },
    { path: '/tajweed', icon: Music, label: t('common.tajweed') },
    { path: '/quran', icon: BookOpen, label: t('common.quran') },
    { path: '/settings', icon: Settings, label: t('common.settings') },
  ];

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{ x: isOpen ? 0 : -280 }}
        className={cn(
          "fixed top-0 left-0 bottom-0 w-[280px] bg-white border-r border-gray-100 z-50 lg:translate-x-0 transition-all duration-300",
          !isOpen && "lg:w-[80px]"
        )}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
              <BookOpen size={24} />
            </div>
            {isOpen && (
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-bold text-xl text-gray-800 whitespace-nowrap"
              >
                Tariq al-Arabiyya
              </motion.span>
            )}
          </div>

          <nav className="flex-1 px-4 space-y-2 mt-4">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-4 p-3 rounded-xl transition-all duration-200 group",
                    isActive 
                      ? "bg-emerald-50 text-emerald-600" 
                      : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                  )}
                >
                  <item.icon size={22} className={cn(isActive ? "text-emerald-600" : "text-gray-400 group-hover:text-gray-600")} />
                  {isOpen && <span className="font-medium">{item.label}</span>}
                  {isOpen && isActive && (
                    <motion.div layoutId="active" className="ml-auto">
                      <ChevronRight size={16} />
                    </motion.div>
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t border-gray-50 space-y-2">
            {user && isOpen && (
              <button 
                onClick={handleLogout}
                className="w-full flex items-center gap-3 p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors font-medium"
              >
                <LogOut size={20} />
                <span>Çıxış</span>
              </button>
            )}
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-gray-50 text-gray-400 lg:flex hidden"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </motion.aside>
    </>
  );
}

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-12 h-12 border-4 border-emerald-100 border-t-emerald-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50/50 flex">
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} user={user} />
        
        <main className={cn(
          "flex-1 transition-all duration-300 min-w-0",
          isSidebarOpen ? "lg:ml-[280px]" : "lg:ml-[80px]"
        )}>
          <header className="h-16 bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-30 px-6 flex items-center justify-between">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg text-gray-500"
            >
              <Menu size={20} />
            </button>
            
            <div className="flex items-center gap-4 ml-auto">
              <div className="flex flex-col items-end">
                <span className="text-sm font-semibold text-gray-900">{user.email?.split('@')[0]}</span>
                <span className="text-xs text-gray-500">
                  {user.email === 'ayyubsalehov71@gmail.com' ? 'Admin' : 'Tələbə'}
                </span>
              </div>
              <div className="w-10 h-10 rounded-full bg-emerald-100 border-2 border-white shadow-sm overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`} alt="Avatar" referrerPolicy="no-referrer" />
              </div>
            </div>
          </header>

          <div className="p-6 lg:p-10 max-w-7xl mx-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/alphabet" element={<Alphabet />} />
              <Route path="/tajweed" element={<Tajweed />} />
              <Route path="/quran" element={<QuranReader />} />
              <Route path="/settings" element={<SettingsView />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}
