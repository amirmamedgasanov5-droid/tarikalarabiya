import { useTranslation } from 'react-i18next';
import { Globe, Moon, Sun, Type, Bell, Shield, LogOut } from 'lucide-react';

export default function Settings() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const sections = [
    {
      title: t('common.language'),
      icon: Globe,
      content: (
        <div className="flex gap-3">
          {[
            { code: 'az', label: 'Azərbaycan' },
            { code: 'ru', label: 'Русский' },
            { code: 'en', label: 'English' },
          ].map((lang) => (
            <button
              key={lang.code}
              onClick={() => changeLanguage(lang.code)}
              className={cn(
                "px-4 py-2 rounded-xl text-sm font-bold transition-all",
                i18n.language === lang.code 
                  ? "bg-emerald-500 text-white shadow-lg shadow-emerald-200" 
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              )}
            >
              {lang.label}
            </button>
          ))}
        </div>
      )
    },
    {
      title: t('common.theme'),
      icon: Sun,
      content: (
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-emerald-200">
            <Sun size={18} /> Light
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-600 rounded-xl text-sm font-bold opacity-50 cursor-not-allowed">
            <Moon size={18} /> Dark (Tezliklə)
          </button>
        </div>
      )
    },
    {
      title: t('common.fontSize'),
      icon: Type,
      content: (
        <div className="flex items-center gap-4">
          <input type="range" min="14" max="24" defaultValue="18" className="flex-1 accent-emerald-500" />
          <span className="text-sm font-bold text-gray-500">18px</span>
        </div>
      )
    },
    {
      title: 'Bildirişlər',
      icon: Bell,
      content: (
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">Gündəlik xatırlatmalar</span>
          <div className="w-12 h-6 bg-emerald-500 rounded-full relative">
            <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">{t('common.settings')}</h1>
        <p className="text-gray-500 mt-2">Tətbiqi öz istəyinizə uyğun tənzimləyin.</p>
      </header>

      <div className="space-y-4">
        {sections.map((section, idx) => (
          <div key={idx} className="apple-card flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400">
                <section.icon size={20} />
              </div>
              <h3 className="font-bold text-gray-900">{section.title}</h3>
            </div>
            <div className="w-full sm:w-auto">
              {section.content}
            </div>
          </div>
        ))}
      </div>

      <div className="pt-8 border-t border-gray-100 space-y-4">
        <button className="w-full flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl hover:bg-gray-50 transition-colors group">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-500">
              <Shield size={20} />
            </div>
            <span className="font-bold text-gray-900">Məxfilik Siyasəti</span>
          </div>
          <ChevronRight size={20} className="text-gray-300 group-hover:text-gray-500" />
        </button>

        <button className="w-full flex items-center justify-between p-4 bg-red-50 border border-red-100 rounded-2xl hover:bg-red-100 transition-colors group">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-red-500 shadow-sm">
              <LogOut size={20} />
            </div>
            <span className="font-bold text-red-600">Hesabdan çıx</span>
          </div>
        </button>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}

function ChevronRight({ size, className }: { size: number; className?: string }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="m9 18 6-6-6-6"/>
    </svg>
  );
}
