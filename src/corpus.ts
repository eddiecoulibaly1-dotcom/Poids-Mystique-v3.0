export type CorpusPart = {
  id: string;
  title: string;
  originalLanguage: 'ar';
  frenchLanguage: 'fr';
  expectedVerses: number | null;
  sourceStatus: 'received_candidate' | 'required';
  transcriptionStatus: 'candidate_unverified' | 'not_started' | 'partial_candidate_integrated';
  translationStatus: 'not_started' | 'partial_working_translation';
  comparisonStatus: 'not_compared';
  validationStatus: 'not_validated';
  integrationStatus: 'catalog_only' | 'reader_existing' | 'reader_partial';
};

export type CorpusBook = {
  id: 'quran' | 'dalail' | 'burda' | 'ajnass' | 'jawshan' | 'toukhi' | 'barhout' | 'idrisiyya' | 'solution18572';
  title: string;
  subtitle: string;
  pages: number | null;
  source: string;
  file?: string;
  available: boolean;
  sourceStatus?: 'received_candidate' | 'required';
  parts?: CorpusPart[];
};

export const CORPUS: CorpusBook[] = [
  { id: 'quran', title: 'Coran', subtitle: 'القرآن الكريم', pages: null, source: 'Corpus à intégrer depuis une édition autorisée.', available: false },
  { id: 'dalail', title: 'Dalā’il al-Khayrāt', subtitle: 'دلائل الخيرات', pages: null, source: 'Corpus à intégrer depuis une édition autorisée.', available: false },
  {
    id: 'burda', title: 'Al-Burda et deux qasidas', subtitle: 'الكواكب الدرية في مدح خير البرية', pages: 161,
    source: 'Al Bourda.docx reçu : 161 vers d’Al-Burda, 7 vers additionnels distincts, 41 vers d’Al-Mudariyya et 16 vers d’Al-Muhammadiyya. Les vers 1–5 d’Al-Burda sont intégrés au lecteur comme transcription candidate et traduction française de travail ; numérotation par vers, sans pagination imprimée établie.',
    file: 'Al Bourda.docx', available: false, sourceStatus: 'received_candidate',
    parts: [
      { id: 'al-burda', title: 'Qasîda Al-Burda', originalLanguage: 'ar', frenchLanguage: 'fr', expectedVerses: 161, sourceStatus: 'received_candidate', transcriptionStatus: 'partial_candidate_integrated', translationStatus: 'partial_working_translation', comparisonStatus: 'not_compared', validationStatus: 'not_validated', integrationStatus: 'reader_partial' },
      { id: 'al-mudariyya', title: 'Qasîda Al-Mudariyya', originalLanguage: 'ar', frenchLanguage: 'fr', expectedVerses: 41, sourceStatus: 'received_candidate', transcriptionStatus: 'candidate_unverified', translationStatus: 'not_started', comparisonStatus: 'not_compared', validationStatus: 'not_validated', integrationStatus: 'catalog_only' },
      { id: 'al-muhammadiyya', title: 'Qasîda Al-Muhammadiyya', originalLanguage: 'ar', frenchLanguage: 'fr', expectedVerses: 16, sourceStatus: 'received_candidate', transcriptionStatus: 'candidate_unverified', translationStatus: 'not_started', comparisonStatus: 'not_compared', validationStatus: 'not_validated', integrationStatus: 'catalog_only' }
    ]
  },
  { id: 'ajnass', title: 'Kitāb al-Ajnās', subtitle: 'كتاب الأجناس', pages: 200, source: 'PDF scanné reçu : کتاب_الاجناس__arbic.pdf (fichier Library matérialisé et vérifié : 200 pages physiques ; un doublon nommé (1) existe aussi). Couverture PDF page 2 inspectée : titre كتاب الأجناس ; nom lu provisoirement لاصف بن برخيا (à confirmer) ; sous-titre يشتمل على استخدامات وعزائم وخواتم وغيرها. Corps non transcrit/traduit.', file: 'کتاب_الاجناس__arbic.pdf', available: false, sourceStatus: 'received_candidate' },
  { id: 'jawshan', title: 'Jawshan al-Kabīr', subtitle: 'دعاء الجوشن الكبير', pages: 566, source: 'PDF reçu dans la Library : Dua_Jawshan_Kabeer_Ara_Eng_Transliteration(1).pdf. 566 pages ; arabe, translittération et anglais imprimé. Les données arabes/françaises du dépôt couvrent les pages PDF 6–46 ; pages 43–46 ont été réintégrées après inspection des scans, validation limitée aux invocations visibles. Pages 6–14 à revoir visuellement. Page 47 : scan consulté, lignes arabes de la première invocation difficiles à lire ; transcription suspendue. Pages 48–566 non traitées. Les fac-similés ne sont pas embarqués dans corpusPages.ts.', file: 'Dua_Jawshan_Kabeer_Ara_Eng_Transliteration (1)(1).pdf', available: false, sourceStatus: 'received_candidate' },
  { id: 'toukhi', title: 'Toukhi — السر المكشوف في طب الحروف (titre provisoire)', subtitle: 'Utilisation des lettres et guérisons', pages: 36, source: 'PDF scanné reçu : Toukhi utilisation des lettres et guerisons .(1).pdf. Couverture/page 1 inspectée ; auteur non identifié avec certitude ; corps non transcrit/traduit.', file: 'Toukhi utilisation des lettres et guerisons .(1).pdf', available: false, sourceStatus: 'received_candidate' },
  { id: 'solution18572', title: 'Majarrabāt al-Dayrabī al-Kabīr (lecture de couverture à confirmer)', subtitle: 'مجربات الديربي الكبير — المسمى بفتح الملك المجيد المؤلف لنفع العبيد', pages: 150, source: 'PDF reçu : Livre solution 18572.pdf (150 pages). Page de titre PDF 1 inspectée visuellement : lecture du titre مجربات الديربي الكبير et attribution تأليف العلامة الشيخ أحمد الديربي ; confirmer sur les pages liminaires avant validation définitive. Corps non transcrit/traduit.', file: 'Livre solution 18572.pdf', available: false, sourceStatus: 'received_candidate' },
  { id: 'barhout', title: 'Livre Barhout', subtitle: 'Celcelûtiye Kasidesi', pages: 34, source: 'Pages issues du PDF fourni par l’utilisateur.', file: 'Livre Barhout.pdf', available: true, sourceStatus: 'received_candidate' },
  { id: 'idrisiyya', title: 'Les Noms Idrīsiyya', subtitle: 'الروضة السندسية في الأسماء الإدريسية السهرورية', pages: 66, source: 'Pages issues du PDF fourni par l’utilisateur.', file: 'Les Noms Idrīsiyya.pdf', available: true, sourceStatus: 'received_candidate' }
];
