import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Play, Info, Plus, X, Save } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { TajweedRule } from '../types';

const ADMIN_EMAIL = 'ayyubsalehov71@gmail.com';

export default function Tajweed() {
  const { t } = useTranslation();
  const [rules, setRules] = useState<TajweedRule[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newRule, setNewRule] = useState({
    nameAz: '',
    descriptionAz: '',
    examples: [{ text: '', surah: '', ayah: 1 }]
  });

  useEffect(() => {
    fetchRules();
    supabase.auth.getUser().then(({ data: { user } }) => setUser(user));
  }, []);

  const fetchRules = async () => {
    try {
      const { data, error } = await supabase
        .from('tajweed_rules')
        .select('*')
        .order('created_at', { ascending: true });

      if (error) throw error;
      setRules(data || []);
    } catch (err) {
      console.error('Error fetching rules:', err);
      // Fallback to static data if table doesn't exist yet
      import('../constants').then(m => setRules(m.TAJWEED_RULES));
    } finally {
      setLoading(false);
    }
  };

  const handleAddRule = async () => {
    try {
      const { error } = await supabase
        .from('tajweed_rules')
        .insert([{
          name_az: newRule.nameAz,
          description_az: newRule.descriptionAz,
          examples: newRule.examples
        }]);

      if (error) throw error;
      setShowAddModal(false);
      fetchRules();
      setNewRule({ nameAz: '', descriptionAz: '', examples: [{ text: '', surah: '', ayah: 1 }] });
    } catch (err: any) {
      alert('Xəta: ' + err.message);
    }
  };

  const isAdmin = user?.email === ADMIN_EMAIL;

  if (loading) return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="w-10 h-10 border-4 border-emerald-100 border-t-emerald-500 rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{t('tajweed.title')}</h1>
          <p className="text-gray-500 mt-2">{t('tajweed.description')}</p>
        </div>
        {isAdmin && (
          <button 
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-6 py-3 bg-emerald-500 text-white rounded-2xl font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-600 transition-all"
          >
            <Plus size={20} />
            Qayda Əlavə Et
          </button>
        )}
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {rules.map((rule, idx) => (
          <motion.div
            key={rule.id}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="apple-card space-y-6"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
                <Music size={24} />
              </div>
              <h2 className="text-xl font-bold text-gray-900">{rule.nameAz}</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100">
                <Info size={20} className="text-emerald-500 mt-1 shrink-0" />
                <p className="text-gray-600 text-sm leading-relaxed">{rule.descriptionAz}</p>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider">Nümunələr</h3>
                <div className="space-y-2">
                  {rule.examples.map((ex, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-white border border-gray-100 rounded-lg group hover:border-emerald-200 transition-colors">
                      <div className="flex items-center gap-4">
                        <button className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Play size={14} fill="currentColor" />
                        </button>
                        <span className="text-2xl arabic-font text-gray-800">{ex.text}</span>
                      </div>
                      <span className="text-xs text-gray-400 font-medium">{ex.surah}, {ex.ayah}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <button className="w-full py-3 border-2 border-emerald-500 text-emerald-600 rounded-xl font-bold text-sm hover:bg-emerald-50 transition-colors">
              Dərsə başla
            </button>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-bold text-gray-900">Yeni Təcvid Qaydası</h2>
                  <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-gray-100 rounded-xl text-gray-400">
                    <X size={24} />
                  </button>
                </div>

                <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Qayda Adı</label>
                    <input 
                      type="text"
                      value={newRule.nameAz}
                      onChange={e => setNewRule({...newRule, nameAz: e.target.value})}
                      className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none"
                      placeholder="Məsələn: Mədd (Uzatma)"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">İzahı</label>
                    <textarea 
                      value={newRule.descriptionAz}
                      onChange={e => setNewRule({...newRule, descriptionAz: e.target.value})}
                      className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none min-h-[100px]"
                      placeholder="Qayda haqqında ətraflı məlumat..."
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-bold text-gray-400 uppercase tracking-wider">Nümunələr</label>
                      <button 
                        onClick={() => setNewRule({...newRule, examples: [...newRule.examples, { text: '', surah: '', ayah: 1 }]})}
                        className="text-xs font-bold text-emerald-600 hover:underline"
                      >
                        + Nümunə Əlavə Et
                      </button>
                    </div>
                    {newRule.examples.map((ex, i) => (
                      <div key={i} className="grid grid-cols-12 gap-3 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                        <div className="col-span-6">
                          <input 
                            type="text"
                            value={ex.text}
                            onChange={e => {
                              const newEx = [...newRule.examples];
                              newEx[i].text = e.target.value;
                              setNewRule({...newRule, examples: newEx});
                            }}
                            className="w-full p-3 bg-white border border-gray-100 rounded-xl text-2xl arabic-font text-right"
                            placeholder="Ərəbcə mətn"
                          />
                        </div>
                        <div className="col-span-4">
                          <input 
                            type="text"
                            value={ex.surah}
                            onChange={e => {
                              const newEx = [...newRule.examples];
                              newEx[i].surah = e.target.value;
                              setNewRule({...newRule, examples: newEx});
                            }}
                            className="w-full p-3 bg-white border border-gray-100 rounded-xl"
                            placeholder="Surə adı"
                          />
                        </div>
                        <div className="col-span-2">
                          <input 
                            type="number"
                            value={ex.ayah}
                            onChange={e => {
                              const newEx = [...newRule.examples];
                              newEx[i].ayah = parseInt(e.target.value);
                              setNewRule({...newRule, examples: newEx});
                            }}
                            className="w-full p-3 bg-white border border-gray-100 rounded-xl"
                            placeholder="Ayə"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex gap-4">
                  <button 
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold hover:bg-gray-200 transition-all"
                  >
                    Ləğv Et
                  </button>
                  <button 
                    onClick={handleAddRule}
                    className="flex-1 py-4 bg-emerald-500 text-white rounded-2xl font-bold shadow-lg shadow-emerald-200 hover:bg-emerald-600 transition-all flex items-center justify-center gap-2"
                  >
                    <Save size={20} />
                    Yadda Saxla
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
