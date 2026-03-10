import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Search, Play, Pause, Bookmark, ChevronLeft, ChevronRight, Settings2 } from 'lucide-react';

interface Surah {
  number: number;
  name: string;
  englishName: string;
  numberOfAyahs: number;
}

interface Ayah {
  number: number;
  text: string;
  numberInSurah: number;
  translations?: {
    az?: string;
    ru?: string;
    en?: string;
  };
}

export default function QuranReader() {
  const { t, i18n } = useTranslation();
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [selectedSurah, setSelectedSurah] = useState<number>(1);
  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  const [loading, setLoading] = useState(true);
  const [playingAyah, setPlayingAyah] = useState<number | null>(null);

  // Translation identifiers for Al Quran Cloud API
  const translationIds: Record<string, string> = {
    az: 'az.mammadaliyev',
    ru: 'ru.kuliev',
    en: 'en.sahih'
  };

  useEffect(() => {
    fetch('https://api.alquran.cloud/v1/surah')
      .then(res => res.json())
      .then(data => setSurahs(data.data));
  }, []);

  useEffect(() => {
    async function fetchAyahs() {
      setLoading(true);
      try {
        const arabicRes = await fetch(`https://api.alquran.cloud/v1/surah/${selectedSurah}`);
        const arabicData = await arabicRes.json();
        
        const transId = translationIds[i18n.language] || translationIds.az;
        const transRes = await fetch(`https://api.alquran.cloud/v1/surah/${selectedSurah}/${transId}`);
        const transData = await transRes.json();

        const combinedAyahs = arabicData.data.ayahs.map((ayah: any, index: number) => ({
          ...ayah,
          translation: transData.data.ayahs[index].text
        }));

        setAyahs(combinedAyahs);
      } catch (err) {
        console.error('Error fetching Quran data:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchAyahs();
  }, [selectedSurah, i18n.language]);

  const playAyah = (ayahNum: number) => {
    if (playingAyah === ayahNum) {
      setPlayingAyah(null);
      return;
    }
    setPlayingAyah(ayahNum);
    const audio = new Audio(`https://cdn.islamic.network/quran/audio/128/ar.alafasy/${ayahNum}.mp3`);
    audio.play();
    audio.onended = () => setPlayingAyah(null);
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{t('quran.title')}</h1>
          <p className="text-gray-500 mt-1">Müqəddəs kitabı oxuyun və dinləyin.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder={t('common.search')}
              className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all w-full md:w-64"
            />
          </div>
          <button className="p-2 bg-white border border-gray-200 rounded-xl text-gray-500 hover:bg-gray-50">
            <Settings2 size={20} />
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1 space-y-4">
          <div className="apple-card p-4 max-h-[600px] overflow-y-auto custom-scrollbar">
            <h2 className="font-bold text-gray-900 mb-4 px-2">Surələr</h2>
            <div className="space-y-1">
              {surahs.map((s) => (
                <button
                  key={s.number}
                  onClick={() => setSelectedSurah(s.number)}
                  className={cn(
                    "w-full flex items-center justify-between p-3 rounded-xl transition-all text-left group",
                    selectedSurah === s.number 
                      ? "bg-emerald-500 text-white shadow-lg shadow-emerald-200" 
                      : "hover:bg-emerald-50 text-gray-700"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span className={cn(
                      "text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border",
                      selectedSurah === s.number ? "border-emerald-400 bg-emerald-600" : "border-gray-200 text-gray-400"
                    )}>
                      {s.number}
                    </span>
                    <div>
                      <p className="text-sm font-bold">{s.englishName}</p>
                      <p className={cn("text-[10px]", selectedSurah === s.number ? "text-emerald-100" : "text-gray-400")}>
                        {s.numberOfAyahs} ayə
                      </p>
                    </div>
                  </div>
                  <span className={cn("arabic-font text-lg", selectedSurah === s.number ? "text-white" : "text-emerald-600")}>
                    {s.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        <main className="lg:col-span-3 space-y-6">
          <div className="apple-card min-h-[600px]">
            {loading ? (
              <div className="flex items-center justify-center h-[400px]">
                <div className="w-12 h-12 border-4 border-emerald-100 border-t-emerald-500 rounded-full animate-spin" />
              </div>
            ) : (
              <div className="space-y-12">
                <div className="text-center pb-8 border-b border-gray-50">
                  <h2 className="text-4xl arabic-font text-emerald-600 mb-2">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</h2>
                  <p className="text-gray-400 text-sm">Mərhəmətli və Rəhmli Allahın adı ilə!</p>
                </div>

                <div className="space-y-12">
                  {ayahs.map((ayah) => (
                    <motion.div 
                      key={ayah.number}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="group"
                    >
                      <div className="flex items-start justify-between gap-8 mb-6">
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center gap-2">
                            <span className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">
                              {ayah.numberInSurah}
                            </span>
                            <button 
                              onClick={() => playAyah(ayah.number)}
                              className={cn(
                                "w-8 h-8 rounded-lg flex items-center justify-center transition-all",
                                playingAyah === ayah.number ? "bg-emerald-500 text-white" : "bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                              )}
                            >
                              {playingAyah === ayah.number ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
                            </button>
                            <button className="w-8 h-8 rounded-lg bg-gray-50 text-gray-400 flex items-center justify-center hover:text-emerald-500 hover:bg-emerald-50 transition-all">
                              <Bookmark size={16} />
                            </button>
                          </div>
                        </div>
                        <div className="flex-1 text-right">
                          <p className="text-3xl arabic-font text-gray-800 leading-[2.5] mb-4">
                            {ayah.text}
                          </p>
                          <p className="text-gray-600 text-sm italic leading-relaxed text-left border-l-2 border-emerald-100 pl-4">
                            {(ayah as any).translation}
                          </p>
                        </div>
                      </div>
                      <div className="h-px bg-gray-50 w-full" />
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between">
            <button 
              disabled={selectedSurah === 1}
              onClick={() => setSelectedSurah(s => s - 1)}
              className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-xl font-bold text-gray-600 hover:bg-gray-50 disabled:opacity-50"
            >
              <ChevronLeft size={20} /> Əvvəlki
            </button>
            <button 
              disabled={selectedSurah === 114}
              onClick={() => setSelectedSurah(s => s + 1)}
              className="flex items-center gap-2 px-6 py-3 bg-emerald-500 text-white rounded-xl font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-600"
            >
              Növbəti <ChevronRight size={20} />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}
