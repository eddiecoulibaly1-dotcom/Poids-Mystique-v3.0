# Al-Muḥammadiyya — collation des 16 vers et correction du vers 13

Date : 17 décembre 2026  
Branche : `dev/muhammadiyya-verses-001-016-ar-fr-2026-12-17-1452`

## Audit et reprise

La source Library `Al Bourda.docx` a été relue, pages rendues 9–10. La page 9 contient les 41 vers de la Muḍariyya suivis des 16 vers de la Muḥammadiyya. Les dictionnaires de l'application contenaient déjà 16 clés arabes et 16 clés françaises pour `muhammadiyya`; aucune nouvelle traduction complète n'a donc été comptée ni dupliquée.

La page publique de collation arabe Mashraba donne les 16 vers dans le même ordre et cite les pages 173–174 d'un dīwān imprimé comme témoin de comparaison. Son propre appareil signale des variantes et précise que ses notes et traductions anglaises automatisées n'ont pas été relues par un humain. Seul le texte arabe et les indications de variantes ont été utilisés ici, pas la traduction anglaise.

## Correction effective

Vers 13 — lecture arabe retenue après collation :

`مُحَمَّدٌ ضَاحِكٌ لِلضَّيْفِ مَكْرُمَةً · مُحَمَّدٌ جَارُهُ وَاللَّهِ لَمْ يُضَمِ`

Traduction française révisée :

« Muhammad sourit à son hôte par générosité ; par Dieu, son voisin n’est jamais lésé. »

La leçon `مُكْرِمُهُ` (« il l'honore ») est signalée comme segmentation concurrente de l'extraction Library/OCR, non supprimée du dossier critique.

## Variantes documentées

- Vers 2 : vocalisation de `جامعة`, lecture jāmiʿatan retenue par le témoin indépendant.
- Vers 5 : Library/OCR `رُوِيَتْ` ; témoin imprimé collationné `خُبِيَتْ`. Les deux sont signalés, la leçon Library reste visible.
- Vers 8 : `ندين به` dans la source Library contre `النذير به` dans le témoin indépendant ; sens des deux hémistiches incertain.
- Vers 9 : `رَوْحٌ` dans la source Library contre `رُوحٌ` dans le dīwān collationné.
- Vers 12 : `طاهر من سائر التهم` retenu, variante imprimée mentionnée par le témoin.
- Vers 13 : `مكرمةً` retenu après collation, avec la segmentation concurrente conservée.

## Intégration

Le lecteur utilisait déjà `getArabicTranscription('muhammadiyya', page)` et `getFrenchTranslation('muhammadiyya', page)`. Les dictionnaires conservent leurs 16 clés dans chaque langue. L'apparat des variantes a été raccordé à `App.tsx` et apparaît sous le vers concerné, sans remplacer le texte original ni la traduction.

## Contrôles

- Clés arabes : 1–16, 16 entrées.
- Clés françaises : 1–16, 16 entrées.
- Parité des clés : conforme.
- TypeScript / tests moteur / navigation / RTL : non exécutés dans cet environnement.
- Validation indépendante et comparaison visuelle du fac-similé Library : en attente.
- Preview : non déployée.
- APK : indisponible.

Aucun changement sur `main`, `release` ou Production. Aucun APK Release signé ou publié.
