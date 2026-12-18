# Al-Burda — commentaire d'al-Bājūrī, notes 47–51

Date : 18 décembre 2026. Source : *Bajuri_Sharh-alBurda_2.pdf*, page PDF 45, page imprimée 44. Texte arabe consulté dans l'extraction indexée publique : https://kutub.nur.nu/Arabic/Busiri_Burda_text-collection/Bajuri_Sharh-alBurda_2.pdf#page=45.

## Audit et point de reprise

La branche précédente a été relue : le module 43–45 existe et App.tsx possède une carte sur la page PDF 44. Le catalogue confirme que le commentaire est encore incomplet. Le document Library *Al Bourda.docx* fournit les poèmes mais ne contient pas les 73 pages du commentaire. Le PDF public d'al-Bājūrī est donc la source distincte des gloses.

La recherche arabe de la page 45 présente les vers 47–51 et les cinq commentaires correspondants. La note 46 commence par une continuation au haut de la page 45 (« ليس له غاية ومنتهى... »), mais son début est sur la page précédente et n'a pas été retrouvé intégralement dans ce lot. Elle n'est pas déclarée traitée.

## Lot réalisé

Cinq gloses ont été transcrites en arabe et traduites directement en français, sans utiliser la traduction anglaise :
- Note/vers 47 : proportion entre les signes prophétiques et le rang du Prophète; explication de « traces effacées ».
- Note/vers 48 : épreuve, voie claire, désir intense, doute et perplexité.
- Note/vers 49 : incapacité des créatures à saisir sa réalité; précisions grammaticales sur يُرى et في.
- Note/vers 50 : comparaison au soleil, affaiblissement du regard et sens de أمم.
- Note/vers 51 : interrogation de réprobation, opposition entre ce monde et l'au-delà, explication de قوم نيام et الحلم.

Les textes arabes et traductions françaises sont dans `src/asset/bajuriCommentary047To051.ts`.

## Réserves

La source accessible est une extraction arabe indexée, pas une image de page vérifiée. La validation visuelle est donc en attente. Les points particuliers sont : note 47 (terminologie théologique sur le Coran récité/non récité), note 49 (lexème rare المنْتَحِم), note 50 (vocalisation de أمم), note 51 (vocalisation de تسلوا et portée de الحلم). Aucun de ces cinq commentaires n'est compté comme définitivement validé.

## Intégration

Le module est importé dans `App.tsx`. Une carte de commentaire est ajoutée pour la page PDF 45 (pagination imprimée 44), avec affichage Original/Français et réserves. Le lecteur conserve séparément les notes 43–45 sur la page PDF 44. La continuation de la note 46 n'est pas incluse.

## Statuts

- Source : extraction arabe publique retrouvée.
- Transcription arabe : 5/5.
- Traduction française : 5/5, premiers jets directs de l'arabe.
- Comparaison : 5/5 alignements note/vers et contrôle de la glose indexée.
- Validation définitive : 0/5.
- Intégration : 5/5 dans le code du lecteur.
- Tests : présence statique seulement; TypeScript, RTL, navigation, sélecteur et régression non exécutés.
- Preview : non déployée.
- APK : indisponible; aucune compilation, aucun téléchargement ni contrôle d'intégrité.
- Production, main et release : non modifiés.

## Prochaine tranche

Terminer d'abord la note 46 à partir de la page précédente, puis continuer au-delà de la note 51 dans l'ordre des pages arabes. Les autres poèmes de la première priorité restent à collationner/valider avant Kitāb al-Ajnās.
