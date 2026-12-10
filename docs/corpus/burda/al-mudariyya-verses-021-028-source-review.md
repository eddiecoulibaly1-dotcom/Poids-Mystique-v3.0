# Al-Mudariyya — revue source des vers 21 à 28

- Source : `Al Bourda.docx`, partie « القصيدة المضرية », page rendue 8/10, texte extrait du document Word.
- Portée : vers 21–28.
- Branche : `dev/corpus-integrity-2026-12-07`.
- Statut : comparaison primaire documentée ; validation indépendante encore requise.
- Méthode : comparaison du texte arabe source avec les huit entrées françaises du dictionnaire. Les graphies arabes de la copie sont parfois altérées par l'extraction; les formes douteuses sont signalées au lieu d'être normalisées silencieusement.

| Vers | Texte arabe de la source (lecture diplomatique/normalisée avec réserve) | Traduction française examinée | État |
|---:|---|---|---|
| 21 | وَعَدَّ أَضْعَافِ مَا قَدْ مَرَّ مِنْ عَدَدٍ مَعَ ضِعْفِ أَضْعَافِهِ يَا مَنْ لَهُ الْقَدَرُ | Et autant que plusieurs fois le nombre déjà mentionné, multiplié encore par ses multiples, ô Toi qui détiens la puissance. | Sens général conservé ; construction numérique à confronter à une édition mieux vocalisée. |
| 22 | كَمَا تُحِبُّ وَتَرْضَى سَيِّدِي وَكَمَا أَمَرْتَنَا أَنْ نُصَلِّي أَنْتَ مُقْتَدِرٌ | Selon ce que Tu aimes et agrées, mon Seigneur, et conformément à l’ordre que Tu nous as donné de prier ; Tu en as le pouvoir. | Comparaison primaire effectuée ; la copie comporte une lecture OCR imparfaite autour de أَنْتَ مُقْتَدِرٌ. |
| 23 | مَعَ السَّلَامِ كَمَا قَدْ مَرَّ مِنْ عَدَدٍ رَبِّي وَضَاعِفْهُمَا وَالْفَضْلُ مُنْتَشِرٌ | Ajoute-y les salutations, selon le nombre déjà évoqué, mon Seigneur ; multiplie ces deux dons, car Ta grâce est immense. | Sens conservé ; « salutations » peut être précisé en « salutations de paix ». |
| 24 | وَكُلُّ ذَلِكَ مَضْرُوبٌ بِحَقِّكَ فِي أَنْفَاسِ خَلْقِكَ إِنْ قَلُّوا وَإِنْ كَثُرُوا | Et tout cela est multiplié selon le nombre des souffles de Tes créatures, qu’ils soient peu nombreux ou nombreux. | Traduction française révisée et intégrée. La nuance de أَنْفَاس et le lien syntaxique de بِحَقِّكَ restent à confirmer. |
| 25 | يَا رَبِّ وَاغْفِرْ لِقَارِئِهَا وَسَامِعِهَا وَالْمُسْلِمِينَ جَمِيعًا أَيْنَمَا حَضَرُوا | Seigneur, pardonne à celui qui la récite, à celui qui l’écoute et à tous les musulmans, où qu’ils se trouvent. | Sens conservé. |
| 26 | وَوَالِدِينَا وَأَهْلِينَا وَجِيرَتِنَا وَكُلُّنَا سَيِّدِي لِلْعَفْوِ مُفْتَقِرٌ | Pardonne aussi à nos parents, à nos familles, à nos voisins ; nous tous, mon Seigneur, avons besoin de Ton pardon. | Sens conservé. |
| 27 | وَقَدْ أَتَيْتُ ذُنُوبًا لَا عِدَادَ لَهَا لَكِنَّ عَفْوَكَ لَا يُبْقِي وَلَا يَذَرُ | J’ai commis d’innombrables péchés, mais Ton pardon ne laisse subsister aucune faute. | Le texte extrait affiche une forme dégradée autour de أَتَيْتُ ; transcription à revérifier sur l’image/source arabe. |
| 28 | وَالْهَمُّ عَنْ كُلِّ مَا أَبْغِيهِ أَشْغَلَنِي وَقَدْ أَتَى خَاضِعًا وَالْقَلْبُ مُنْكَسِرٌ | Le souci m’a détourné de tout ce que je désirais ; et il est venu humblement, le cœur brisé. | Sens général conservé ; graphie de أَبْغِيهِ et structure du premier hémistiche à confirmer sur une copie mieux lisible. |

## Décision éditoriale

- Huit vers ont été confrontés au texte de la source.
- Une formulation française (vers 24) a été corrigée pour ne pas effacer l'image des « souffles » (*anfās*).
- Les vers 21, 22, 23, 27 et 28 gardent des réserves de lecture ou de nuance.
- Aucun passage incertain n'est déclaré définitivement validé.
- Aucune intégration de page-image n'est revendiquée : le dictionnaire textuel est distinct du corpus de scans embarqué.
- Tests TypeScript, RTL, navigation, sélecteur Original/Français et régression : à exécuter.


## Confrontation indépendante ajoutée

Deux témoins externes ont été consultés le 10 décembre 2026 :

- Mashraba, « The Muḍariyya », 41 vers, notamment les lignes 45–53 : https://www.mashraba.org/read/mudariyya
- Naseem al-Sham, transcription publiée le 08/09/2013, lignes 58–73 : https://naseemalsham.com/subjects/view/42201

Constats :
- Les vers 21–24 confirment notamment **أَنْفَاسِ خَلْقِكَ** : « les souffles de Tes créatures ». La correction française du vers 24 est donc appuyée par deux témoins indépendants.
- Le vers 27 confirme **وَقَدْ أَتَيْتُ ذُنُوبًا** (première personne) dans les témoins consultés.
- Le vers 28 porte **وَقَدْ أَتَى خَاضِعًا** (troisième personne) dans les deux témoins. La traduction du dictionnaire a été ajustée pour ne plus convertir silencieusement أتى en أتيت.
- Mashraba signale une variante d'ordre entre les vers 21–23 selon les témoins ; le présent corpus conserve l'ordre du document fourni.
- Les variantes de lecture et de structure sont consignées, non fusionnées.

La comparaison indépendante porte ici sur les formes arabes et leur ordre. Elle ne constitue pas encore une validation française finale par un relecteur humain spécialisé.
