/**
 * Apparat critique succinct de la Muḥammadiyya.
 * Les lectures ne sont pas fusionnées silencieusement : le dictionnaire conserve
 * le texte de base de la Library et cet apparat expose les variantes.
 */
export const MUHAMMADIYYA_VARIANT_NOTES: Record<number, string> = {
  2: 'جَامِعَةً : lecture retenue par le témoin arabe collationné (jāmiʿatan, « largement / en englobant tous »). La vocalisation jāmiʿahu du DOCX/OCR n’est pas retenue ; vérifier sur fac-similé de l’édition source.',
  5: 'Le DOCX Library porte la lecture رُوِيَتْ (« fut abreuvée ») dans son extraction. Le témoin arabe indépendant et le dīwān imprimé consulté par ce témoin lisent خُبِيَتْ (« fut préservée / tenue en réserve »). La lecture du témoin indépendant est signalée, sans effacer la leçon Library.',
  8: 'Le premier hémistiche دِينُهُ حَقٌّ نَدِينُ بِهِ signifie « sa religion est vérité, que nous professons ». Le second مُجْمِلاً حَقّاً عَلَى عَلَمِ est transmis par le DOCX et le témoin Mashraba, mais sa syntaxe et son sens restent obscurs ; aucune traduction conjecturale n’est retenue.',
  9: 'رُوحٌ (rūḥ, « esprit / vie ») est la vocalisation du dīwān signalée par le témoin indépendant ; رَوْحٌ (rawḥ, « soulagement / repos ») est une variante possible. Le dictionnaire conserve la leçon Library رَوْحٌ.',
  12: 'Le second hémistiche est transmis comme طَاهِرٌ مِنْ سَائِرِ التُّهَمِ dans le témoin collationné. Une autre lecture imprimée est signalée par ce témoin ; elle n’est pas substituée sans contrôle du fac-similé.',
  13: 'La lecture collationnée مَكْرُمَةً signifie « par générosité ». Le DOCX/OCR Library permettait aussi la segmentation مُكْرِمُهُ (« celui qui l’honore »). Le dictionnaire retient مَكْرُمَةً selon le témoin arabe indépendant ; comparaison visuelle de la page source encore requise.'
};

export const MUHAMMADIYYA_COLLATION_STATUS = {
  source: 'Al Bourda.docx, Library, page rendue 9/10; texte arabe extrait',
  independentWitness: 'Mashraba, https://www.mashraba.org/read/muhammadiyya',
  accessDate: '2026-12-17',
  versesReviewed: 16,
  attribution: 'tradition and modern printed dīwān attribution to al-Būṣīrī; no older manuscript witness located by Mashraba; do not present attribution as manuscript-proven',
  witnessNote: 'Mashraba reports 16 verses and compares Dīwān al-Imām al-Būṣīrī, 2nd ed., pp. 173–174; its English and notes are marked AI/unreviewed by its editor',
  validation: 'verse 8 second hemistich unresolved; independent French review pending; Library facsimile comparison pending'
};
