import { ArabicLetter, TajweedRule } from './types';

export const ALPHABET_DATA: ArabicLetter[] = [
  { id: '1', letter: 'أ', nameAz: 'Əlif', nameAr: 'ألف', makhrajAz: 'Boğazın ən aşağı hissəsindən çıxır.', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/1.mp3', forms: { isolated: 'أ', initial: 'أـ', medial: 'ـأـ', final: 'ـأ' } },
  { id: '2', letter: 'ب', nameAz: 'Bə', nameAr: 'باء', makhrajAz: 'Dodaqların bir-birinə bərk sıxılması ilə çıxır.', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/2.mp3', forms: { isolated: 'ب', initial: 'بـ', medial: 'ـبـ', final: 'ـب' } },
  { id: '3', letter: 'ت', nameAz: 'Tə', nameAr: 'تاء', makhrajAz: 'Dilin ucu ön üst dişlərin ətinə toxunur.', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/3.mp3', forms: { isolated: 'ت', initial: 'تـ', medial: 'ـتـ', final: 'ـت' } },
  { id: '4', letter: 'ث', nameAz: 'Sə', nameAr: 'ثاء', makhrajAz: 'Dilin ucu ön üst və alt dişlərin arasına qoyulur (pəltək).', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/4.mp3', forms: { isolated: 'ث', initial: 'ثـ', medial: 'ـثـ', final: 'ـث' } },
  { id: '5', letter: 'ج', nameAz: 'Cim', nameAr: 'جيم', makhrajAz: 'Dilin ortası üst damağa toxunur.', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/5.mp3', forms: { isolated: 'ج', initial: 'جـ', medial: 'ـجـ', final: 'ـج' } },
  { id: '6', letter: 'ح', nameAz: 'Hə', nameAr: 'حاء', makhrajAz: 'Boğazın orta hissəsindən çıxır.', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/6.mp3', forms: { isolated: 'ح', initial: 'حـ', medial: 'ـحـ', final: 'ـح' } },
  { id: '7', letter: 'خ', nameAz: 'Xə', nameAr: 'خاء', makhrajAz: 'Boğazın üst hissəsindən çıxır.', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/7.mp3', forms: { isolated: 'خ', initial: 'خـ', medial: 'ـخـ', final: 'ـخ' } },
  { id: '8', letter: 'د', nameAz: 'Dəl', nameAr: 'دال', makhrajAz: 'Dilin ucu ön üst dişlərin ətinə toxunur.', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/8.mp3', forms: { isolated: 'د', initial: 'دـ', medial: 'ـدـ', final: 'ـد' } },
  { id: '9', letter: 'ذ', nameAz: 'Zəl', nameAr: 'ذال', makhrajAz: 'Dilin ucu ön üst və alt dişlərin arasına qoyulur (pəltək).', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/9.mp3', forms: { isolated: 'ذ', initial: 'ذـ', medial: 'ـذـ', final: 'ـذ' } },
  { id: '10', letter: 'ر', nameAz: 'Ra', nameAr: 'راء', makhrajAz: 'Dilin ucu üst damağa yaxın hissəyə toxunur.', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/10.mp3', forms: { isolated: 'ر', initial: 'رـ', medial: 'ـرـ', final: 'ـر' } },
  { id: '11', letter: 'ز', nameAz: 'Zə', nameAr: 'زاي', makhrajAz: 'Dilin ucu alt dişlərin kənarına yaxınlaşır.', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/11.mp3', forms: { isolated: 'ز', initial: 'زـ', medial: 'ـزـ', final: 'ـز' } },
  { id: '12', letter: 'س', nameAz: 'Sin', nameAr: 'سين', makhrajAz: 'Dilin ucu alt dişlərin kənarına yaxınlaşır (fit səsi).', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/12.mp3', forms: { isolated: 'س', initial: 'سـ', medial: 'ـسـ', final: 'ـس' } },
  { id: '13', letter: 'ش', nameAz: 'Şin', nameAr: 'شين', makhrajAz: 'Dilin ortası üst damağa toxunur.', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/13.mp3', forms: { isolated: 'ش', initial: 'şـ', medial: 'ـşـ', final: 'ـş' } },
  { id: '14', letter: 'ص', nameAz: 'Sad', nameAr: 'صاد', makhrajAz: 'Dilin ucu alt dişlərin kənarına yaxınlaşır (qalın).', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/14.mp3', forms: { isolated: 'ص', initial: 'صـ', medial: 'ـصـ', final: 'ـص' } },
  { id: '15', letter: 'ض', nameAz: 'Dad', nameAr: 'ضاد', makhrajAz: 'Dilin yan tərəfi üst azı dişlərinə toxunur.', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/15.mp3', forms: { isolated: 'ض', initial: 'ضـ', medial: 'ـضـ', final: 'ـض' } },
  { id: '16', letter: 'ط', nameAz: 'Ta', nameAr: 'طاء', makhrajAz: 'Dilin ucu ön üst dişlərin ətinə toxunur (qalın).', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/16.mp3', forms: { isolated: 'ط', initial: 'طـ', medial: 'ـطـ', final: 'ـط' } },
  { id: '17', letter: 'ظ', nameAz: 'Za', nameAr: 'ظاء', makhrajAz: 'Dilin ucu ön üst və alt dişlərin arasına qoyulur (qalın pəltək).', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/17.mp3', forms: { isolated: 'ظ', initial: 'ظـ', medial: 'ـظـ', final: 'ـظ' } },
  { id: '18', letter: 'ع', nameAz: 'Ayn', nameAr: 'عين', makhrajAz: 'Boğazın orta hissəsindən çıxır.', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/18.mp3', forms: { isolated: 'ع', initial: 'عـ', medial: 'ـعـ', final: 'ـع' } },
  { id: '19', letter: 'غ', nameAz: 'Ğayn', nameAr: 'غين', makhrajAz: 'Boğazın üst hissəsindən çıxır.', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/19.mp3', forms: { isolated: 'غ', initial: 'غـ', medial: 'ـغـ', final: 'ـغ' } },
  { id: '20', letter: 'ف', nameAz: 'Fə', nameAr: 'فاء', makhrajAz: 'Ön üst dişlərin ucu alt dodağın daxili hissəsinə toxunur.', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/20.mp3', forms: { isolated: 'ف', initial: 'فـ', medial: 'ـفـ', final: 'ـف' } },
  { id: '21', letter: 'ق', nameAz: 'Qaf', nameAr: 'قاف', makhrajAz: 'Dilin ən kökü üst damağa toxunur.', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/21.mp3', forms: { isolated: 'ق', initial: 'قـ', medial: 'ـقـ', final: 'ـق' } },
  { id: '22', letter: 'ك', nameAz: 'Kəf', nameAr: 'كاف', makhrajAz: 'Dilin kökü üst damağa toxunur (Qaf-dan bir az aşağı).', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/22.mp3', forms: { isolated: 'ك', initial: 'كـ', medial: 'ـكـ', final: 'ـك' } },
  { id: '23', letter: 'ل', nameAz: 'Ləm', nameAr: 'لام', makhrajAz: 'Dilin ucu və yanları üst damağa toxunur.', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/23.mp3', forms: { isolated: 'ل', initial: 'لـ', medial: 'ـلـ', final: 'ـل' } },
  { id: '24', letter: 'م', nameAz: 'Mim', nameAr: 'ميم', makhrajAz: 'Dodaqların bir-birinə yüngülcə toxunması ilə çıxır.', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/24.mp3', forms: { isolated: 'م', initial: 'مـ', medial: 'ـمـ', final: 'ـم' } },
  { id: '25', letter: 'ن', nameAz: 'Nun', nameAr: 'نون', makhrajAz: 'Dilin ucu üst damağa toxunur.', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/25.mp3', forms: { isolated: 'ن', initial: 'نـ', medial: 'ـنـ', final: 'ـن' } },
  { id: '26', letter: 'ه', nameAz: 'Hə', nameAr: 'هاء', makhrajAz: 'Boğazın ən aşağı hissəsindən çıxır.', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/26.mp3', forms: { isolated: 'ه', initial: 'هـ', medial: 'ـهـ', final: 'ـه' } },
  { id: '27', letter: 'و', nameAz: 'Vav', nameAr: 'واو', makhrajAz: 'Dodaqların irəli uzadılıb dairəvi formaya salınması ilə çıxır.', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/27.mp3', forms: { isolated: 'و', initial: 'وـ', medial: 'ـوـ', final: 'ـو' } },
  { id: '28', letter: 'ي', nameAz: 'Ya', nameAr: 'ياء', makhrajAz: 'Dilin ortası üst damağa toxunur.', audioUrl: 'https://www.arabicreadingacademy.com/audio/alphabet/28.mp3', forms: { isolated: 'ي', initial: 'يـ', medial: 'ـيـ', final: 'ـي' } }
];

export const TAJWEED_RULES: TajweedRule[] = [
  {
    id: 'madd',
    nameAz: 'Mədd (Uzatma)',
    descriptionAz: 'Hərfi uzadaraq oxumaq qaydasıdır. Əlif, Vav və Ya hərfləri ilə baş verir.',
    examples: [
      { text: 'قَالَ', surah: 'Bəqərə', ayah: 30 },
      { text: 'يَقُولُ', surah: 'Bəqərə', ayah: 8 }
    ]
  },
  {
    id: 'qalqala',
    nameAz: 'Qəlqələ (Yellətmə)',
    descriptionAz: 'Qaf, Ta, Bə, Cim, Dəl hərfləri sükunlu gəldikdə səsin yellədilməsi.',
    examples: [
      { text: 'الْفَلَقِ', surah: 'Fələq', ayah: 1 },
      { text: 'حَبْلٌ', surah: 'Məsəd', ayah: 5 }
    ]
  }
];
