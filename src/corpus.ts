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
  id: 'quran' | 'dalail' | 'burda' | 'burda-additional' | 'al-mudariyya' | 'al-muhammadiyya' | 'ajnass' | 'jawshan' | 'toukhi' | 'barhout' | 'idrisiyya' | 'solution18572';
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
    source: 'Al Bourda.docx reçu : 161 vers d’Al-Burda, 7 vers additionnels distincts, 41 vers d’Al-Mudariyya et 16 vers d’Al-Muhammadiyya. Les vers canoniques 1–75 d’Al-Burda sont intégrés au lecteur comme transcription issue du DOCX et traduction française de travail ; pour les vers 51–65, les étiquettes du DOCX sont décalées de +1 (DOCX 52–66 = canonique 51–65) ; comparaison textuelle partielle avec des témoins secondaires, comparaison visuelle au fac-similé non effectuée, validation éditoriale non prononcée ; numérotation par vers, sans pagination imprimée établie.',
    file: 'Al Bourda.docx', available: false, sourceStatus: 'received_candidate',
    parts: [
      { id: 'al-burda', title: 'Qasîda Al-Burda', originalLanguage: 'ar', frenchLanguage: 'fr', expectedVerses: 161, sourceStatus: 'received_candidate', transcriptionStatus: 'partial_candidate_integrated', translationStatus: 'partial_working_translation', comparisonStatus: 'not_compared', validationStatus: 'not_validated', integrationStatus: 'reader_partial' },
      { id: 'al-mudariyya', title: 'Qasîda Al-Mudariyya', originalLanguage: 'ar', frenchLanguage: 'fr', expectedVerses: 41, sourceStatus: 'received_candidate', transcriptionStatus: 'candidate_unverified', translationStatus: 'partial_working_translation', comparisonStatus: 'not_compared', validationStatus: 'not_validated', integrationStatus: 'reader_partial' },
      { id: 'al-muhammadiyya', title: 'Qasîda Al-Muhammadiyya', originalLanguage: 'ar', frenchLanguage: 'fr', expectedVerses: 16, sourceStatus: 'received_candidate', transcriptionStatus: 'candidate_unverified', translationStatus: 'partial_working_translation', comparisonStatus: 'not_compared', validationStatus: 'not_validated', integrationStatus: 'reader_partial' }
    ]
  },
  {
    id: 'burda-additional', title: 'Al-Burda — vers additionnels', subtitle: 'الأبيات الملحقة في بعض النسخ', pages: 7,
    source: 'Al Bourda.docx, page 7, paragraphes Word 179–185. Al-Bājūrī les signale dans certaines copies ; Salawat les présente comme ajouts postérieurs, hors du texte original. Sept vers affichés séparément en arabe et en français de travail ; validation éditoriale et comparaison au fac-similé en attente. Le dernier vers annonce 160 vers, contre 161 numérotés dans le corps principal du DOCX.',
    file: 'Al Bourda.docx', available: false, sourceStatus: 'received_candidate'
  },
  {
    id: 'al-mudariyya', title: 'Qasîda Al-Mudariyya', subtitle: 'القصيدة المضرية في الصلاة على خير البرية', pages: 41,
    source: 'Al Bourda.docx, paragraphes Word 187–227. 41 vers arabes candidats et 41 traductions françaises de travail présents dans les fichiers linguistiques. Comparaison au fac-similé imprimé non effectuée ; lectures signalées aux vers 2 et 4.',
    file: 'Al Bourda.docx', available: false, sourceStatus: 'received_candidate'
  },
  {
    id: 'al-muhammadiyya', title: 'Qasîda Al-Muhammadiyya', subtitle: 'القصيدة المحمدية للإمام البوصيري', pages: 16,
    source: 'Al Bourda.docx, paragraphes Word 229–244. 16 vers arabes candidats et 16 traductions françaises de travail présents dans les fichiers linguistiques. Comparaison au fac-similé imprimé non effectuée ; lectures signalées aux vers 8 et 13.',
    file: 'Al Bourda.docx', available: false, sourceStatus: 'received_candidate'
  },
  { id: 'ajnass', title: 'Kitāb al-Ajnās', subtitle: 'كتاب الأجناس', pages: 200, source: 'Deux fichiers distincts retrouvés dans la Library. Le fichier exact کتاب_الاجناس__arbic.pdf compte 200 pages physiques (pagination physique à conserver, malgré la référence initiale de 150 pages) ; sa page 2 porte visuellement كتاب الأجناس, لاصف بن برخيا et يشتمل على استخدامات وعزائم وخواتم وغيرها. La copie suffixée کتاب_الاجناس__arbic(1).pdf compte 150 pages physiques et porte la même couverture. Le nom لاصف بن برخيا est confirmé comme texte imprimé sous le titre, sans conclure à lui seul qu’il s’agit formellement d’une attribution d’auteur. Ne pas fusionner les paginations ; transcription/traduction intérieure à poursuivre.', file: 'کتاب_الاجناس__arbic.pdf', available: false, sourceStatus: 'received_candidate' },
  { id: 'jawshan', title: 'Jawshan al-Kabīr', subtitle: 'دعاء الجوشن الكبير', pages: 566, source: "PDF reçu dans la Library : Dua_Jawshan_Kabeer_Ara_Eng_Transliteration.pdf, 566 pages. Arabe, translittération et anglais imprimé. Extraits arabes/français présents dans les fichiers linguistiques jusqu’à la page PDF 116 avec des lacunes ; pages 105–106 examinées mais non transcrites faute de lecture arabe sûre ; pages 107–116 comportent des extraits transcrits depuis les fac-similés et traduits depuis l’arabe, contrôle limité aux passages effectivement visibles. Aucune page entière n’est déclarée achevée. La page 96 conserve une lecture incertaine. Aucune page entière n’est déclarée achevée ; les fac-similés ne sont pas embarqués dans corpusPages.ts.", file: 'Dua_Jawshan_Kabeer_Ara_Eng_Transliteration.pdf', available: false, sourceStatus: 'received_candidate' },
  { id: 'toukhi', title: 'Toukhi — السر المكشوف في طب الحروف (titre provisoire)', subtitle: 'Utilisation des lettres et guérisons', pages: 36, source: 'PDF scanné reçu : Toukhi utilisation des lettres et guerisons .(1).pdf, 36 pages. Le titre imprimé السر المكشوف في طب الحروف est lisible sur la couverture. Les pages PDF 6–8 ont été ouvertes en images ; elles montrent des rubriques de lettres (notamment الماء، الطاء، الدال، الكاف، النون، السين) et des paragraphes de propriétés/traitements. Ces pages ont été examinées mais ne sont pas encore transcrites ni traduites. Auteur non confirmé.', file: 'Toukhi utilisation des lettres et guerisons .(1).pdf', available: false, sourceStatus: 'received_candidate' },
  { id: 'solution18572', title: 'Livre Solution 18572', subtitle: 'Auteur : Inconnu', pages: 150, source: 'PDF reçu : Livre solution 18572.pdf, 150 pages (pages 1–4 rendues visuellement). Page de titre : titre lisible مجربات الديربي الكبير ; sous-titre المسمى بفتح الملك المجيد المؤلف لنفع العبيد ; ligne d’attribution lisible تأليف العالم العلامة الشيخ أحمد الديربي. Une mention biographique/secondaire apparaît plus bas et reste à déchiffrer ; la ligne principale d’attribution est confirmée visuellement, mais les mentions secondaires ne sont pas attribuées. Pages 2 blanche, page 3 introduction arabe, page 4 suite de l’introduction. Corps non transcrit/traduit.', file: 'Livre solution 18572.pdf', available: false, sourceStatus: 'received_candidate' },
  { id: 'barhout', title: 'Livre Barhout', subtitle: 'Celcelûtiye Kasidesi', pages: 34, source: 'Pages issues du PDF fourni par l’utilisateur.', file: 'Livre Barhout.pdf', available: true, sourceStatus: 'received_candidate' },
  { id: 'idrisiyya', title: 'Les Noms Idrīsiyya', subtitle: 'الروضة السندسية في الأسماء الإدريسية السهرورية', pages: 66, source: 'Pages issues du PDF fourni par l’utilisateur.', file: 'Les Noms Idrīsiyya.pdf', available: true, sourceStatus: 'received_candidate' }
];
