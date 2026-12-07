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
    source: 'Al Bourda.docx reçu : 161 vers d’Al-Burda, 7 vers additionnels distincts, 41 vers d’Al-Mudariyya et 16 vers d’Al-Muhammadiyya. Les vers 1–10 d’Al-Burda sont intégrés au lecteur comme transcription issue du DOCX et traduction française de travail ; comparaison avec un fac-similé imprimé non effectuée, validation éditoriale non prononcée ; numérotation par vers, sans pagination imprimée établie.',
    file: 'Al Bourda.docx', available: false, sourceStatus: 'received_candidate',
    parts: [
      { id: 'al-burda', title: 'Qasîda Al-Burda', originalLanguage: 'ar', frenchLanguage: 'fr', expectedVerses: 161, sourceStatus: 'received_candidate', transcriptionStatus: 'partial_candidate_integrated', translationStatus: 'partial_working_translation', comparisonStatus: 'not_compared', validationStatus: 'not_validated', integrationStatus: 'reader_partial' },
      { id: 'al-mudariyya', title: 'Qasîda Al-Mudariyya', originalLanguage: 'ar', frenchLanguage: 'fr', expectedVerses: 41, sourceStatus: 'received_candidate', transcriptionStatus: 'candidate_unverified', translationStatus: 'not_started', comparisonStatus: 'not_compared', validationStatus: 'not_validated', integrationStatus: 'catalog_only' },
      { id: 'al-muhammadiyya', title: 'Qasîda Al-Muhammadiyya', originalLanguage: 'ar', frenchLanguage: 'fr', expectedVerses: 16, sourceStatus: 'received_candidate', transcriptionStatus: 'candidate_unverified', translationStatus: 'not_started', comparisonStatus: 'not_compared', validationStatus: 'not_validated', integrationStatus: 'catalog_only' }
    ]
  },
  { id: 'ajnass', title: 'Kitāb al-Ajnās', subtitle: 'كتاب الأجناس', pages: 150, source: 'PDF scanné reçu : کتاب_الاجناس__arbic(1).pdf dans la Library. Lecture effective du lecteur de pages : 150 pages physiques (pages 1–4 rendues ; la page 2 porte كتاب الأجناس, لاصف بن برخيا et يشتمل على استخدامات وعزائم وخواتم وغيرها). Le nom d’auteur reste à confirmer. Les pages intérieures ne sont pas encore transcrites/traduites. La valeur antérieure de 200 pages était erronée et est corrigée ici.', file: 'کتاب_الاجناس__arbic.pdf', available: false, sourceStatus: 'received_candidate' },
  { id: 'jawshan', title: 'Jawshan al-Kabīr', subtitle: 'دعاء الجوشن الكبير', pages: 566, source: 'PDF reçu dans la Library : Dua_Jawshan_Kabeer_Ara_Eng_Transliteration(1).pdf. 566 pages ; arabe, translittération et anglais imprimé. Les données arabes/françaises du dépôt couvrent les pages PDF 6–72. Les pages 71–72 viennent d’être transcrites/traduites depuis les fac-similés originaux et comparées visuellement ; validation éditoriale finale non prononcée. Les pages 63–64 restent à réauditer. Les fac-similés ne sont pas embarqués dans corpusPages.ts. Les pages PDF 59–62 sont présentes dans le registre, mais leur correspondance avec le fac-similé doit être réauditée avant validation. Les pages PDF 63–64 restent des entrées candidates antérieures dont la correspondance doit être réauditée : une vérification directe des pages physiques 65–67 a montré que la page 65 porte « يا ملجئي عند اضطراري يا معيني عند مفزعي », la page 66 le refrain et la page 67 « يا علام الغيوب يا غفار الذنوب ». Ces trois pages physiques sont maintenant transcrites et traduites depuis les fac-similés ; comparaison visuelle effectuée, validation intégrale non prononcée. Pages PDF 68–70 de la section 12 ajoutées depuis les images originales ; transcription et traduction intégrées, comparaison visuelle effectuée, validation éditoriale finale en attente. Les fac-similés ne sont pas embarqués dans corpusPages.ts.', file: 'Dua_Jawshan_Kabeer_Ara_Eng_Transliteration (1)(1).pdf', available: false, sourceStatus: 'received_candidate' },
  { id: 'toukhi', title: 'Toukhi — السر المكشوف في طب الحروف (titre provisoire)', subtitle: 'Utilisation des lettres et guérisons', pages: 36, source: 'PDF scanné reçu : Toukhi utilisation des lettres et guerisons .(1).pdf, 36 pages. Page 1 examinée visuellement : le titre imprimé est السر المكشوف في طب الحروف (lecture confirmée sur l’image), et non السر المكتوف. Les pages 2–4 montrent les rubriques كشف الرجال, حرف الألف, حرف الباء, حرف الجيم, حرف الدال, حرف الفاء et حرف الواو. Auteur non confirmé ; corps non transcrit/traduit.', file: 'Toukhi utilisation des lettres et guerisons .(1).pdf', available: false, sourceStatus: 'received_candidate' },
  { id: 'solution18572', title: 'Majarrabāt al-Dayrabī al-Kabīr (lecture de couverture à confirmer)', subtitle: 'مجربات الديربي الكبير — المسمى بفتح الملك المجيد المؤلف لنفع العبيد', pages: 150, source: 'PDF reçu : Livre solution 18572.pdf, 150 pages (pages 1–4 rendues visuellement). Page de titre : titre lu مجربات الديربي الكبير ; sous-titre المسمى بفتح الملك المجيد المؤلف لنفع العبيد ; ligne d’attribution contient العلامة الشيخ أحمد الديربي, mais la page comporte aussi une mention biographique/auteur secondaire difficile à lire. Attribution bibliographique définitive non validée. Pages 2 blanche, page 3 introduction arabe, page 4 suite de l’introduction. Corps non transcrit/traduit.', file: 'Livre solution 18572.pdf', available: false, sourceStatus: 'received_candidate' },
  { id: 'barhout', title: 'Livre Barhout', subtitle: 'Celcelûtiye Kasidesi', pages: 34, source: 'Pages issues du PDF fourni par l’utilisateur.', file: 'Livre Barhout.pdf', available: true, sourceStatus: 'received_candidate' },
  { id: 'idrisiyya', title: 'Les Noms Idrīsiyya', subtitle: 'الروضة السندسية في الأسماء الإدريسية السهرورية', pages: 66, source: 'Pages issues du PDF fourni par l’utilisateur.', file: 'Les Noms Idrīsiyya.pdf', available: true, sourceStatus: 'received_candidate' }
];
