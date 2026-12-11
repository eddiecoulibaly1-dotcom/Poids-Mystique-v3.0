# Al-Mudariyya — vérification XML native des vers 16–18, 24 et 28

Date : 2026-12-11 (cycle 10)
Branche : dev/corpus-integrity-2026-12-07
Source primaire : `Al Bourda.docx`, XML natif `word/document.xml`, paragraphes Word 203–205 et 211, 215.
Méthode : extraction directe des nœuds `w:t` du DOCX, et non OCR de la page rendue.

## Transcription arabe contrôlée

| Vers | Texte arabe natif |
|---:|---|
| 16 | فِي كُلِّ طَرْفَةِ عَيْنٍ يَطْرِفُونَ بِهَا أَهْلُ السَّمَوَاتِ وَالأَرْضِينَ أَوْ يَذَرُوا |
| 17 | مِلْءَ السَّمَوَاتِ وَالأَرْضِينَ مَعْ جَبَلٍ وَالفَرْشِ وَالعَرْشِ وَالكُرْسِيِّ وَمَا حَصَرُوا |
| 18 | مَا أَعْدَمَ اللهُ مَوْجُوداً وَأَوْجَدَ مَعْـ ـدُوماً صَلَاةً دَوَاماً لَيْسَ تَنْحَصِرُ |
| 24 | وَكُلُّ ذَلِكَ مَضْرُوبٌ بِحَقِّكَ فِي أَنْفَاسِ خَلْقِكَ إِنْ قَلُّوا وَإِنْ كَثُرُوا |
| 28 | وَالهَمُّ عَنْ كُلِّ مَا أَبْغِيهِ أَشْغَلَنِي وَقَدْ أَتَى خَاضِعاً وَالقَلْبُ مُنْكَسِرُ |

## Traduction et décision éditoriale

- **Vers 16 — non validé.** La leçon source confirme bien `أَوْ يَذَرُوا`. Le texte seul ne permet pas de déterminer sans risque l'ellipse et le sujet de « ou qu'ils délaissent ». Conserver la traduction antérieure comme brouillon, pas comme traduction validée.
- **Vers 17 — non validé.** Le DOCX confirme `الفَرْشِ`, sans voyelles permettant de trancher son sens technique dans cette énumération. Ne pas normaliser en « monde inférieur » sans témoin/commentaire.
- **Vers 18 — non validé.** Le DOCX confirme la césure typographique `مَعْـ ـدُوماً` entre deux segments et la forme `لَيْسَ تَنْحَصِرُ`. Traduction littérale de travail : « autant que Dieu réduit au néant un être existant et fait exister un être inexistant : une prière perpétuelle qui ne se laisse pas circonscrire ». La syntaxe de la proposition finale demeure à vérifier.
- **Vers 24 — traduction française ajustée et intégrée.** « Tout cela est multiplié par le droit qui T’est dû, selon les souffles de Tes créatures, qu’ils soient peu nombreux ou nombreux. » Le rendu suit `مَضْرُوبٌ بِحَقِّكَ فِي أَنْفَاسِ خَلْقِكَ`; la portée de `بِحَقِّكَ` reste une réserve de commentaire, mais n'empêche pas une traduction littérale provisoire.
- **Vers 28 — non validé.** Le DOCX confirme `وَقَدْ أَتَى خَاضِعاً`. Le sujet implicite de `أَتَى` n'est pas explicité ; ne pas lui assigner un antécédent par conjecture.

## Statuts de ce lot

- Source : 5/5 passages confirmés dans les nœuds XML du document original.
- Transcription arabe : 5/5 vérifiés ; aucune correction des graphies source.
- Traduction française : 1/5 reformulée et intégrée (vers 24) ; 4/5 conservées comme brouillons non validés.
- Comparaison : 5/5 effectuées au niveau lexical et syntaxique.
- Validation : vers 24 validé provisoirement sur le plan littéral ; 16, 17, 18 et 28 en attente d'un commentaire/témoin.
- Tests : typecheck, tests moteur, RTL, navigation et sélecteur non exécutés dans ce lot.
