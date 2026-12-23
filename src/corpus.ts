export type CorpusBook = {
  id: 'barhout' | 'idrisiyya' | 'burda' | 'mudariyya' | 'muhammadiyya' | 'ajnas' | 'jawshan' | 'toukhi' | 'solution18572';
  title: string;
  subtitle: string;
  pages: number | null;
  source: string;
  file?: string;
  available: boolean;
};

/**
 * Corpus de référence convenu pour Poids Mystique.
 * available indique que les pages sont déjà embarquées dans cette application,
 * et non que l'ouvrage est simplement répertorié.
 */
export const CORPUS: CorpusBook[] = [
  {
    id: 'barhout',
    title: 'Livre Barhout',
    subtitle: 'Celcelûtiye Kasidesi',
    pages: 34,
    source: '34 pages déjà intégrées depuis le document fourni.',
    file: 'Livre Barhout.pdf',
    available: true
  },
  {
    id: 'idrisiyya',
    title: 'Sirr Idrissiya',
    subtitle: 'الروضة السندسية في الأسماء الإدريسية السهرورية',
    pages: 66,
    source: '66 pages déjà intégrées depuis le document fourni.',
    file: 'Les Noms Idrīsiyya.pdf',
    available: true
  },
  {
    id: 'burda',
    title: 'Al-Burda — Muḥammad ibn Saʿīd al-Būṣīrī',
    subtitle: 'الكواكب الدرية في مدح خير البرية',
    pages: 87,
    source: 'Référence documentaire : 161 vers principaux et 7 vers additionnels. Témoins, commentaires et validations suivis séparément ; intégration applicative complète non acquise.',
    available: false
  },
  {
    id: 'mudariyya',
    title: 'Al-Mudariyya',
    subtitle: 'قصيدة المضرية',
    pages: 41,
    source: 'Recension de référence à 41 vers ; recension à 44 vers conservée séparément pour collation. Validation et intégration applicative non acquises.',
    available: false
  },
  {
    id: 'muhammadiyya',
    title: 'Al-Muhammadiyya',
    subtitle: 'القصيدة المحمدية',
    pages: 16,
    source: 'Référence documentaire : 16 vers. Validation et intégration applicative non acquises.',
    available: false
  },
  {
    id: 'ajnas',
    title: 'Kitāb al-Ajnās',
    subtitle: 'كتاب الأجناس',
    pages: 150,
    source: 'PDF arabe annoncé de 150 pages. Lots de transcription présents sur branches ; consolidation et intégration complète non acquises.',
    file: 'کتاب_الاجناس__arbic.pdf',
    available: false
  },
  {
    id: 'jawshan',
    title: 'Jawshan al-Kabīr',
    subtitle: 'دعاء الجوشن الكبير',
    pages: 566,
    source: 'PDF de 566 pages. La traduction française doit être établie depuis l’arabe, sans utiliser la colonne anglaise comme texte source.',
    file: 'Dua_Jawshan_Kabeer_Ara_Eng_Transliteration.pdf',
    available: false
  },
  {
    id: 'toukhi',
    title: 'Toukhi',
    subtitle: 'Document arabe scanné',
    pages: 36,
    source: 'PDF arabe scanné de 36 pages annoncé ; fac-similé original à rattacher et transcription à établir.',
    available: false
  },
  {
    id: 'solution18572',
    title: 'Livre Solution 18572',
    subtitle: 'Document arabe scanné',
    pages: 150,
    source: 'Titre exact : Livre Solution 18572. Auteur : Inconnu. PDF arabe scanné de 150 pages annoncé ; fac-similé original à rattacher et transcription à établir.',
    available: false
  }
];
