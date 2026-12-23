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
 * available signifie que le contenu est réellement embarqué dans le lecteur,
 * et non que l'ouvrage est simplement catalogué ou qu'une branche de travail existe.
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
    title: 'Al-Burda',
    subtitle: 'الكواكب الدرية في مدح خير البرية — محمد بن سعيد البوصيري',
    pages: 87,
    source: 'Témoin Library Al Bourda.docx et témoins imprimés d’al-Bājūrī. Les vers, additions et commentaires restent à consolider et valider.',
    available: false
  },
  {
    id: 'mudariyya',
    title: 'Al-Mudariyya',
    subtitle: 'القصيدة المضَرية',
    pages: null,
    source: 'Témoin Library Al Bourda.docx : 41 vers signalés ; variantes à collationner.',
    available: false
  },
  {
    id: 'muhammadiyya',
    title: 'Al-Muhammadiyya',
    subtitle: 'القصيدة المحمدية',
    pages: null,
    source: 'Témoin Library Al Bourda.docx : 16 vers signalés ; variantes à collationner.',
    available: false
  },
  {
    id: 'ajnas',
    title: 'Kitāb al-Ajnās',
    subtitle: 'كتاب الأجناس',
    pages: 150,
    source: 'PDF arabe attendu : کتاب_الاجناس__arbic.pdf. Lots de transcription antérieurs repérés jusqu’aux pages 61–62 ; source complète et intégration à vérifier.',
    file: 'کتاب_الاجناس__arbic.pdf',
    available: false
  },
  {
    id: 'jawshan',
    title: 'Jawshan al-Kabīr',
    subtitle: 'دعاء الجوشن الكبير',
    pages: 566,
    source: 'PDF arabe/anglais/translittération disponible dans Library. La traduction française doit être établie depuis l’arabe.',
    file: 'Dua_Jawshan_Kabeer_Ara_Eng_Transliteration.pdf',
    available: false
  },
  {
    id: 'toukhi',
    title: 'Toukhi',
    subtitle: 'Document arabe scanné',
    pages: 36,
    source: 'PDF arabe scanné attendu ; fichier original non retrouvé dans cette vérification.',
    available: false
  },
  {
    id: 'solution18572',
    title: 'Livre Solution 18572',
    subtitle: 'Auteur : Inconnu',
    pages: 150,
    source: 'PDF arabe scanné attendu ; titre et auteur conservés exactement, fichier original à récupérer.',
    available: false
  }
];
