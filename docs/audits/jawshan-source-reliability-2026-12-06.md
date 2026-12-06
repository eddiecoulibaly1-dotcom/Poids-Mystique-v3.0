# Audit de fiabilité Jawshan — 6 décembre 2026

## Source examinée
Library: `Dua_Jawshan_Kabeer_Ara_Eng_Transliteration (1)(1).pdf`, 566 pages.

## Constat vérifiable
Les pages PDF 6 à 14 sont bien les premières sections du Jawshan al-Kabir. L'extraction textuelle associe les pages 6–9 à « For Success in Difficult Works » et les pages 10–14 à « For Victory & Prosperity ». Les translittérations anglaises des pages 6–14 confirment notamment les séquences phonétiques déjà utilisées dans le registre.

En revanche, l'extraction arabe produite par le parseur contient des caractères mal décodés/illisibles (police embarquée ou encodage). Cette extraction ne constitue donc pas une preuve suffisante de transcription arabe exacte. Les chaînes arabes actuellement enregistrées dans `arabicTranscriptions.ts` ne doivent pas être considérées comme définitivement certifiées sur la seule base de cette extraction. Les traductions françaises sont des traductions de travail, pas des traductions validées.

## Rectification de statut
Pour les pages 6 à 14 :
- source reçue : oui ;
- section et translittération anglaise repérées : oui ;
- transcription arabe : candidate à recontrôler visuellement ;
- traduction française : provisoire ;
- comparaison arabe mot à mot : non établie par l'extraction textuelle ;
- validation définitive : non ;
- intégration dans le lecteur : présente, mais marquée provisoire.

Aucun contenu n'est supprimé. Cette rectification évite de confondre présence dans le lecteur et fiabilité philologique.

## Étapes nécessaires
1. Extraire les pages 6–14 en images haute résolution réellement inspectables.
2. Vérifier chaque mot arabe, les points, signes diacritiques et limites de ligne contre le rendu.
3. Comparer la traduction française à l'arabe corrigé, pas seulement à la translittération anglaise.
4. Ne changer le statut en « comparé » qu'après cette confrontation.

## Al-Burda
Le DOCX fourni contient une transcription candidate des trois compositions : 161 vers d'Al-Burda, 41 d'Al-Mudariyya et 16 d'Al-Muhammadiyya. Le document mentionne aussi sept vers additionnels. Les scans de l'édition ne sont pas présents dans le DOCX ; la comparaison avec l'imprimé reste bloquée. Les textes ne sont pas encore traduits en français.

## Sources manquantes
- Kitāb al-Ajnās : aucun original authentifiable retrouvé.
- Toukhi : titre/édition à identifier et source originale absente.
