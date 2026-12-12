# Al-Burda — collation et commentaire abrégé d’Ibrāhīm al-Bājūrī, clés 61–70

Date du lot : 2026-12-12

## Périmètre et numérotation

Les clés internes 61 à 70 du dictionnaire correspondent aux vers imprimés 60 à 69 dans l’édition consultée. Le décalage d’une unité est conservé : aucune clé de l’application n’est renumérotée.

- Poème arabe : dix clés existantes, comparées à l’édition numérisée.
- Traduction française du poème : cinq entrées révisées (63, 64, 65, 67, 70) ; les cinq autres ont été relues et conservées.
- Commentaire : transcription arabe et traduction française des dix notes (60–69) de la version abrégée du commentaire attribué à Ibrāhīm al-Bājūrī.
- Intégration : nouveau module `src/asset/burdaCommentary.ts`; affichage du texte arabe de la glose en vue Original et de sa traduction en vue Français dans le lecteur Al-Burda.

## Source principale du commentaire

PDF numérisé : *al-Kawākib al-durriyya / al-Burda*, portant la mention « مختصر شرح شيخ الإسلام الشيخ إبراهيم الباجوري », fichier consulté :
https://kutub.nur.nu/Arabic/Busiri_Burda_text-collection/Bajuri_Sharh-alBurda_2.pdf

Les notes des vers imprimés 60–69 sont situées aux pages imprimées 46–48 (extraction textuelle PDF, lignes correspondant aux notes 61–70). Le document est une version abrégée : ce lot ne prétend donc pas traduire l’intégralité de la Ḥāshiya originale.

Témoins de contrôle complémentaires :
- *Qaṣīdat al-Burda maʿa sharḥihā ʿAṣīdat al-shahda*, p. 171–172, pour les images du feu, de l’Euphrate et de Sāwa : https://www.arabicdawateislami.net/bookslibrary/1186/page/171
- Même ouvrage, p. 177, pour la surdité/aveuglement figurés et l’annonce du kāhin : https://www.arabicdawateislami.net/bookslibrary/1186/page/177
- Même ouvrage, p. 180, pour la syntaxe de « يقفو أثر » et la fuite successive des démons : https://www.arabicdawateislami.net/bookslibrary/1186/page/180
- Notice bibliographique de l’édition de la Ḥāshiya d’al-Bājūrī, Le Caire, 1887, 88 pages : https://www.bibliotheque.nat.tn/BNT/doc/SYRACUSE/6240597/

## Tableau de suivi

| Clé app | Vers imprimé | Source arabe du poème | Glose arabe | Traduction française de la glose | Comparaison / validation |
|---:|---:|---|---|---|---|
| 61 | 60 | Présente, comparée | Transcrite | Intégrée | OCR « بعبدان النار » et « أنهموا » incertain ; à revoir sur image |
| 62 | 61 | Présente, comparée | Transcrite | Intégrée | Explication de l’īwān, des créneaux et de la désunion |
| 63 | 62 | Présente, comparée | Transcrite | Intégrée | Référent de « عليه » explicitement laissé ouvert |
| 64 | 63 | Présente, comparée | Transcrite | Intégrée | Sāwa, retrait de l’eau et porteur d’eau |
| 65 | 64 | Présente, comparée | Transcrite | Intégrée | Image croisée de l’humidité et de l’embrasement |
| 66 | 65 | Présente, comparée | Transcrite | Intégrée | Les djinns dans les montagnes et vallées |
| 67 | 66 | Présente, comparée | Transcrite | Intégrée | « لم تشم » expliqué comme absence de regard réceptif |
| 68 | 67 | Présente, comparée | Transcrite | Intégrée | Kāhin et compagnon parmi les djinns |
| 69 | 68 | Présente, comparée | Transcrite | Intégrée | « وفق ما في الأرض من صنم » demeure une image difficile |
| 70 | 69 | Présente, comparée | Transcrite | Intégrée | OCR « يقذفوا » corrigé en « يقفو » par le vers et l’explication |

## Révisions du poème français

- Clé 63 : explicite la personnification du fleuve, tout en signalant l’ambiguïté du pronom et de l’image.
- Clé 64 : distingue la peine des habitants de Sāwa, l’assèchement du lac et le retour furieux du porteur d’eau.
- Clé 65 : restitue la symétrie entre l’humidité attribuée au feu et l’ardeur attribuée à l’eau.
- Clé 67 : rend « لم تشم » par « ne fut pas aperçu », conformément à l’explication qui le rapporte au regard.
- Clé 70 : restitue la fuite en chaîne des démons, sans réduire l’expression à un seul démon isolé.

## Limites documentaires

1. Les images PDF n’ont pas pu être extraites dans cet environnement : le serveur PDF a refusé le téléchargement et l’outil de capture n’a pas rendu les pages. L’extraction textuelle du PDF a été utilisée ; les lectures OCR incertaines sont signalées dans le module.
2. La lecture « بعبدان النار » à la clé 61 est conservée comme incertaine ; ne pas la corriger silencieusement.
3. La version numérisée consultée est un abrégé du commentaire d’al-Bājūrī. La Ḥāshiya originale de 1887 (88 pages) est identifiée bibliographiquement, mais son exemplaire intégral n’a pas encore été téléchargé ni collationné.
4. La validation indépendante définitive des dix gloses reste en attente, malgré les témoins de contrôle complémentaires.

## Tests

- Vérification statique des clés 61–70 et des séparateurs : à exécuter en CI.
- `npm run typecheck` : à exécuter en CI.
- `npm run test:engine` : à exécuter en CI.
- RTL, navigation, sélecteur Original/Français et régression : à exécuter après validation du build.
- APK/Preview : aucune disponibilité déclarée avant résultat CI et contrôle du fichier.
