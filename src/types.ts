export interface ArabicLetter {
  id: string;
  letter: string;
  nameAz: string;
  nameAr: string;
  makhrajAz: string;
  audioUrl: string;
  forms: {
    isolated: string;
    initial: string;
    medial: string;
    final: string;
  };
}

export interface TajweedRule {
  id: string;
  nameAz: string;
  descriptionAz: string;
  visualSchemeUrl?: string;
  examples: {
    text: string;
    surah: string;
    ayah: number;
  }[];
}

export interface UserProgress {
  completedLessons: string[];
  currentModule: string;
  streak: number;
}
