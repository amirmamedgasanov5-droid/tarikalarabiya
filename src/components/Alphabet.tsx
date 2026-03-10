import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, Info, X } from 'lucide-react';
import { ALPHABET_DATA } from '../constants';
import { ArabicLetter } from '../types';

export default function Alphabet() {
  const { t } = useTranslation();
  const [selectedLetter, setSelectedLetter] = useState<ArabicLetter | null>(null);

  const playAudio = (url: string) => {
    const audio = new Audio(url);
    audio.play();
  };

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">{t('alphabet.title')}</h1>
        <p className="text-gray-500 mt-2">{t('alphabet.description')}</p>
      </header>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-4">
        {ALPHABET_DATA.map((letter) => (
          <motion.button
            key={letter.id}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedLetter(letter)}
            className="apple-card flex flex-col items-center justify-center gap-2 p-4 cursor-pointer group"
          >
            <span className="text-4xl arabic-font text-emerald-600 group-hover:text-emerald-500 transition-colors">
              {letter.letter}
            </span>
            <span className="text-sm font-medium text-gray-500">{letter.nameAz}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selectedLetter && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedLetter(null)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-8 space-y-8">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-6">
                    <div className="w-24 h-24 bg-emerald-50 rounded-2xl flex items-center justify-center text-6xl text-emerald-600 arabic-font shadow-inner">
                      {selectedLetter.letter}
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900">{selectedLetter.nameAz}</h2>
                      <p className="text-emerald-600 font-arabic text-xl mt-1">{selectedLetter.nameAr}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedLetter(null)}
                    className="p-2 hover:bg-gray-100 rounded-full text-gray-400 transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-emerald-600 font-bold">
                    <Info size={20} />
                    <h3>{t('alphabet.makhraj')}</h3>
                  </div>
                  <p className="text-gray-600 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100">
                    {selectedLetter.makhrajAz}
                  </p>
                </div>

                <div className="grid grid-cols-4 gap-4">
                  {Object.entries(selectedLetter.forms).map(([key, value]) => (
                    <div key={key} className="flex flex-col items-center gap-2">
                      <div className="w-full aspect-square bg-gray-50 rounded-xl flex items-center justify-center text-2xl arabic-font border border-gray-100">
                        {value}
                      </div>
                      <span className="text-[10px] uppercase tracking-wider font-bold text-gray-400">
                        {t(`alphabet.${key}`)}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => playAudio(selectedLetter.audioUrl)}
                  className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-emerald-200 hover:bg-emerald-600 hover:shadow-emerald-300 transition-all active:scale-95"
                >
                  <Volume2 size={24} />
                  Səsi dinlə
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
