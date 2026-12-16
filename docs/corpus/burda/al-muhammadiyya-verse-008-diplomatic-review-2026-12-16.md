# Al-Muhammadiyya — vers 8 : transcription diplomatique et réserve de traduction

Date : 2026-12-16  
Source : Library, `Al Bourda.docx`, section « القصيدة المحمدية لإلمام البوصيري », page rendue 9/10, vers numéroté 8. Le document natif a été lu dans son intégralité (10 pages rendues, 541 lignes extraites).

## Texte source disponible

Extraction native visible :

```arabic
مُحَمَّدٌ دِينُهُ حَقٌّ نَدِينُ بِهِ مُحَمَّدٌ مُجْمَلًا حَقًّا عَلَى عَلَمِ
```

La vocalisation ci-dessus est une présentation de lecture prudente, non une nouvelle preuve indépendante : l'extraction OCR/texte du DOCX est endommagée par endroits. La suite `مجملا حقا على علم` est conservée sans correction conjecturale.

## Traduction française provisoire

« Muhammad : sa religion est vérité, et c’est par elle que nous professons notre foi ; Muhammad est, dans son ensemble, une vérité établie sur un savoir [ou un signe] certain. »

**Réserve philologique :** la construction finale `مجملا حقا على علم` n'est pas suffisamment sûre dans la copie textuelle disponible pour choisir définitivement entre les valeurs de `مجملاً`, `حقاً` et `على علم`. La traduction de cette proposition reste provisoire et ne doit pas être présentée comme validée. Aucune variante n'a été insérée dans le poème canonique.

## Audit des dictionnaires et de l'intégration

Le registre général lu sur la branche de développement au 16 décembre 2026 indique 16 clés arabes et 16 clés françaises pour Al-Muhammadiyya, mais la collation ne vaut pas validation indépendante. La vue Original/Français doit encore être vérifiée par tests.

Une anomalie de structure exige une réparation distincte : dans `src/asset/arabicTranscriptions.ts`, le contenu visible sous la clé numérique 24 de l'objet `burda` contient un long texte de prose relatif aux chapitres célestes et aux anges, manifestement étranger au poème Al-Burda. Ne pas déplacer ni supprimer ce texte sans retrouver sa source et son identifiant de corpus. Ce signalement bloque toute certification de l'intégrité du dictionnaire arabe.

## Statuts — vers 8

- Source : disponible (DOCX natif, page rendue 9/10).
- Transcription arabe : séquence extraite et conservée ; vocalisation non certifiée.
- Traduction française : provisoire, réserve sur la proposition finale.
- Comparaison : confrontation au texte arabe extrait ; second témoin indépendant non disponible dans ce cycle.
- Validation : en attente.
- Intégration : clé déjà présente dans le dictionnaire selon le registre ; aucune modification de dictionnaire dans ce lot.
- Tests : non exécutés dans cet environnement.

## Périmètre

Aucune modification de `main`, `release` ou Production. Aucun déploiement Preview ni APK n'est revendiqué.
