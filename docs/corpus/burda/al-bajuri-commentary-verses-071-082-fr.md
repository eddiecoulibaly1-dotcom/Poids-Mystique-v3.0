# Al-Burda — collation et traduction de la glose d’al-Bājūrī, vers 71–82

Date : 12 décembre 2026

## Source et périmètre

Source primaire : *الكواكب الدرية في مدح خير البرية* avec le *مختصر شرح شيخ الإسلام إبراهيم الباجوري* en marge, PDF numérisé hébergé par Kutub Nur :
https://kutub.nur.nu/Arabic/Busiri_Burda_text-collection/Bajuri_Sharh-alBurda_2.pdf

Les passages exploités sont les pages imprimées 48 à 51 (pagination visible dans le document), extraites dans la couche texte/OCR du PDF aux lignes correspondant aux gloses numérotées 71–82. Les citations et traductions sont conservées dans `src/asset/burdaCommentary.ts`, clés internes 72–83; la clé 71 contient la glose de la transition du vers imprimé 70. La propriété `sourceVerse` suit la convention du module existant (clé interne moins un).

La source OCR présente une variante graphique autour de `يقفو أثر` / `يقذفوا إثر`. La traduction retient provisoirement la leçon explicative `يقفو أثر`; une vérification sur l’image imprimée reste requise. Le commentaire identifie explicitement `المسيح` à Yūnus dans la glose du vers 72; cette identification inhabituelle est reproduite comme leçon de l’auteur, sans correction silencieuse.

## Lot intégré

- Glose de transition après le vers 70.
- Vers 71 : comparaison des démons fuyards aux guerriers d’Abraha; vocabulaire de l’armée, des cailloux et des paumes.
- Vers 72 : rejet des cailloux et comparaison avec Yūnus; anomalie d’identification `المسيح` signalée.
- Vers 73 : arbres se soumettant à l’appel; sens linguistique de « prosternation » et récit rapporté.
- Vers 74 : branches figurées comme une écriture tracée en ligne.
- Vers 75 : nuage protecteur, chaleur du zénith et récit du voyage vers la Syrie.
- Vers 76 : serment par la lune fendue et explication du rapport de ressemblance.
- Vers 77 : grotte de Thawr, sens de `خير`, `كرم`, `طرف` et `عمي`.
- Vers 78 : explication de `فالصدق`, `الصديق` et `لم يرما`.
- Vers 79 : colombe et araignée; fonctions grammaticales et raison de l’erreur des poursuivants.
- Vers 80 : protection divine, armures superposées et forteresses.
- Vers 81 : lexique de la protection et du refuge.
- Vers 82 : demande humble, suffisance des deux demeures et sens de `الندى`.

## Statuts

| Segment | Source | Arabe | Français | Comparaison | Validation | Intégration | Tests |
|---|---|---|---|---|---|---|---|
| Gloses 71–82 | PDF, pages 48–51 | Transcrites depuis la couche OCR | Traduites | Comparées au texte de la glose et aux vers cités | Relecture spécialisée en attente | Module du lecteur | TypeScript et tests UI en attente |

## Réserves

1. Vérifier visuellement la ligne OCR autour de `يقفو أثر` sur la page imprimée 48.
2. Confirmer la lecture du nom `المسيح` dans la glose du vers 72; la source l’identifie à Yūnus.
3. Le récit rapporté à propos de l’arbre est traduit comme récit du commentateur, non comme constat historique indépendant.
4. Les gloses précédant le vers 70 et la suite après le vers 82 ne sont pas déclarées traduites dans ce lot.

## Intégration applicative

Le module `src/asset/burdaCommentary.ts` étend la table de commentaires jusqu’à la clé interne 83. Le getter existant `getBurdaCommentary(key)` continue d’alimenter les vues Original et Français; aucune modification de dictionnaire de poème n’a été nécessaire.
