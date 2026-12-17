/**
 * Apparat critique succinct de la Muḥammadiyya.
 * Les lectures ne sont pas fusionnées silencieusement : le dictionnaire conserve
 * le texte de base de la Library et cet apparat expose les variantes.
 */
export const MUHAMMADIYYA_VARIANT_NOTES: Record<number, string> = {
  2: 'جَامِعَةً : lecture retenue par le témoin arabe collationné (jāmiʿatan, « largement / en englobant tous »). La vocalisation jāmiʿahu du DOCX/OCR n’est pas retenue ; vérifier sur fac-similé de l’édition source.',
  5: 'Le DOCX Library porte la lecture رُوِيَتْ (« fut abreuvée ») dans son extraction. Le témoin arabe indépendant et le dīwān imprimé consulté par ce témoin lisent خُبِيَتْ (« fut préservée / tenue en réserve »). La lecture du témoin indépendant est signalée, sans effacer la leçon Library.',
  8: 'Deux leçons circulent : دِينُهُ حَقٌّ نَدِينُ بِهِ (« sa religion est vérité, que nous professons »), transmise dans la transcription Library ; et دِينُهُ حَقٌّ النَّذِيرُ بِهِ, lue par le témoin indépendant. Les deux hémistiches demeurent difficiles à interpréter. Traduction de base conservée selon la leçon Library.',
  9: 'رُوحٌ (rūḥ, « esprit / vie ») est la vocalisation du dīwān signalée par le témoin indépendant ; رَوْحٌ (rawḥ, « soulagement / repos ») est une variante possible. Le dictionnaire conserve la leçon Library رَوْحٌ.',
  12: 'Le second hémistiche est transmis comme طَاهِرٌ مِنْ سَائِرِ التُّهَمِ dans le témoin collationné. Une autre lecture imprimée est signalée par ce témoin ; elle n’est pas substituée sans contrôle du fac-similé.',
  13: 'La lecture collationnée مَكْرُمَةً signifie « par générosité ». Le DOCX/OCR Library permettait aussi la segmentation مُكْرِمُهُ (« celui qui l’honore »). Le dictionnaire retient مَكْرُمَةً selon le témoin arabe indépendant ; comparaison visuelle de la page source encore requise.'
};

export const MUHAMMADIYYA_COLLATION_STATUS = {
  source: 'Al Bourda.docx, Library, page rendue 9/10; texte arabe extrait',
  independentWitness: 'Mashraba, https://www.mashraba.org/read/muhammadiyya',
  accessDate: '2026-12-17',
  versesReviewed: 16,
  validation: 'independent editorial review pending; Library facsimile comparison pending'
};
