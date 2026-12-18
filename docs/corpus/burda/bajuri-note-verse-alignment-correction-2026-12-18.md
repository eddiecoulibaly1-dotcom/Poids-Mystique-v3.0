# Correction des renvois note/vers — commentaire d’al-Bājūrī

Date : 18 décembre 2026, 03:51 UTC  
Branche : `dev/bajuri-commentary-verse-alignment-audit-2026-12-18-0351`

## Constat

L’audit du catalogue, des modules et des registres a révélé que plusieurs champs `associatedVerse` reprenaient le numéro de la note de commentaire, alors que le texte arabe cité dans `arabicVerse` correspond à un autre numéro dans la numérotation indépendante de la qasida.

La confrontation directe des hémistiches avec *al-ʿUmda fī Iʿrāb al-Burda*, pages textuelles 5–6, établit notamment :
- « مُحَمَّدٌ سَيِّدُ الْكَوْنَيْنِ » = vers 34 ;
- « مُتَنَزِّهٌ عَنْ شَرِيكٍ » = vers 42 ;
- « لَوْ نَاسَبَتْ قَدْرَهُ آيَاتُهُ » = vers 46 ;
- « لَمْ يَمْتَحِنَّا » = vers 47 ;
- « أَعْيَا الْوَرَى » = vers 48 ;
- « كَالشَّمْسِ » = vers 49 ;
- « وَكَيْفَ يُدْرِكُ » = vers 50 ;
- « فَمَبْلَغُ الْعِلْمِ » = vers 51.

Source indépendante : [al-ʿUmda, page textuelle 5](https://khzanah.com/books/23652/text/ar/5) et [page textuelle 6](https://khzanah.com/books/23652/text/ar/6).

## Correspondances corrigées

| Note de commentaire | Vers de la qasida |
|---:|---:|
| 35 | 34 |
| 36 | 35 |
| 37 | 36 |
| 38 | 37 |
| 39 | 38 |
| 40 | 39 |
| 41 | 40 |
| 42 | 41 |
| 43 | 42 |
| 44 | 43 |
| 45 | 44 |
| 46 | 45 — glose non encore transcrite |
| 47 | 46 |
| 48 | 47 |
| 49 | 48 |
| 50 | 49 |
| 51 | 50 |

## Fichiers corrigés

- `src/asset/bajuriCommentary035To040.ts` (contient les notes 35–42)
- `src/asset/bajuriCommentary043To045.ts`
- `src/asset/bajuriCommentary047To051.ts`
- Les trois registres individuels correspondants
- `docs/corpus/target-books-status.json`

Aucun texte arabe ni aucune traduction n’a été réécrit dans cette correction; seuls les renvois `associatedVerse` et les statuts documentaires ont été rectifiés.

## Réserves

1. La note 46, associée au vers 45 (« فإن فضل رسول الله ليس له حد فيعرب عنه ناطق بفم »), n’a pas encore été transcrite ni traduite depuis le commentaire d’al-Bājūrī. Elle demeure le prochain segment.
2. Les notes corrigées restent des brouillons non validés; le fac-similé original et une relecture indépendante restent nécessaires.
3. La source Library `Al Bourda.docx` contient le poème, mais ne contient pas les pages intégrales du commentaire; le PDF arabe d’al-Bājūrī demeure la source distincte.

## Tests et livraison

Contrôles statiques des correspondances et JSON effectués après modification. TypeScript complet, tests moteur, RTL, navigation, sélecteur et régression non exécutés dans cet environnement. Aucun déploiement Preview ni APK produit dans ce cycle. Production, `main` et `release` n’ont pas été modifiés.
