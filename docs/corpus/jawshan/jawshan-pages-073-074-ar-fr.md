# Duʿāʾ al-Jawshan al-Kabīr — audit de collation des pages PDF 73–74

> **Important : ce document est un audit/correctif de lecture, pas l'annonce d'un nouveau lot traduit.** L'audit de la branche candidate `dev/corpus-integrity-2026-12-07` a révélé que les entrées arabes et françaises des pages 73–75 existent déjà dans `src/asset/arabicTranscriptions.ts` et `src/asset/frenchTranslations.ts`. Elles ne sont donc pas comptabilisées comme nouvelles traductions dans ce cycle.

## Source et méthode
Source primaire : `Dua_Jawshan_Kabeer_Ara_Eng_Transliteration.pdf`, pages physiques 73–74 sur 566. Les images ont été inspectées parce que l'extraction OCR arabe est défectueuse. La traduction française est établie depuis l'arabe, sans utiliser l'anglais imprimé comme source.

La rubrique anglaise « For Removal of Eye Pain » est un intertitre éditorial du PDF, non une partie du texte arabe.

## Page PDF 73

**Transcription arabe**

اللَّهُمَّ إِنِّي أَسْأَلُكَ بِاسْمِكَ  
يَا جَلِيلُ يَا جَمِيلُ

**Traduction française**

Ô Allah, je T'implore par Ton Nom :  
ô Majestueux, ô Beau.

## Page PDF 74

**Transcription arabe selon l'image et les témoins arabes**

يَا وَكِيلُ يَا كَفِيلُ يَا دَلِيلُ يَا قَبِيلُ

**Traduction française**

Ô Celui à qui l'on confie toute affaire, ô Garant, ô Guide, ô Qabīl.

**Note lexicale :** وَكِيلُ (wakīl) désigne Celui à qui l'on confie une affaire et qui en prend la charge; كَفِيلُ (kafīl), le garant ou répondant; دَلِيلُ (dalīl), le guide. قَبِيلُ (qabīl) est conservé par translittération : sa nuance exacte comme épithète divine demande une note lexicographique.

## Anomalie de transcription dans la branche d'intégration candidate

Dans `dev/corpus-integrity-2026-12-07`, l'entrée `ARABIC_TRANSCRIPTIONS.jawshan[74]` est transcrite `يَا قَابِلُ`, alors que :
- l'image de la page 74 du PDF source porte la lecture `قَبِيلُ`;
- plusieurs témoins arabes indépendants donnent `يا قبيل`.

La traduction française existante de la page 74 — « Ô Toi qui accueilles [les demandes] » — suit la lecture `قَابِلُ`. Elle doit donc être réexaminée après correction de la leçon arabe. Ne pas corriger silencieusement le dictionnaire : ouvrir une modification dédiée avec source et registre.

Les pages 73–75 sont présentes dans les dictionnaires de cette branche candidate. Toutefois, cette branche est divergente de `main` : comparaison GitHub `main...dev/corpus-integrity-2026-12-07` = 368 commits en avance et 2 en retard. Elle n'est pas fusionnée et n'est pas considérée comme l'état livré de `main`.

## Collation externe
Le témoin arabe indépendant confirme la séquence :  
« يا وكيل يا كفيل يا دليل يا قبيل ».  
Aucun texte anglais n'a servi de source à la traduction française.

## Statuts révisés
- source : pages 73–74 identifiées et images inspectées;
- transcription arabe : relue; variante d'intégration `قَابِلُ` signalée;
- traduction française : déjà présente dans la branche candidate, mais page 74 à réviser;
- comparaison : image et témoin arabe comparés;
- validation indépendante : en attente;
- intégration : déjà présente dans la branche candidate seulement; absente de `main`;
- tests : non exécutés sur une branche actualisée.
