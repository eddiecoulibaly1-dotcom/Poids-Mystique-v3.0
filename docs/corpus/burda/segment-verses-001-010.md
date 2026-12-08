# Al-Burda — lot vérifié 1–10

Date de traitement : 8 décembre 2026, cycle de 16:02 UTC
Branche : `dev/corpus-integrity-2026-12-07`

## Source et méthode

- Source Library : `Al Bourda.docx` (73 pages annoncées dans le document), fichier `file_0000000046fc8210abec17c5acd51bc3`.
- Le texte a été extrait du XML natif du DOCX après matérialisation du fichier. Cette méthode a permis de retrouver l'ordre exact des caractères arabes, que l'extraction de lecture en ligne présentait en ordre visuel dégradé.
- Il ne s'agit pas d'un PDF scanné : aucun recours à une image OCR n'a été nécessaire pour ce lot.
- Comparaison : les dix vers arabes du XML ont été confrontés caractère par caractère aux dix entrées ajoutées au dictionnaire arabe.
- La traduction française a été faite depuis l'arabe, non depuis une traduction tierce.

## Lot traité

| Vers | Arabe source | Français | Comparaison | Relecture indépendante | Intégration |
|---|---|---|---|---|---|
| 1–10 | Transcrits depuis le XML natif | Traduits | Confrontation au texte XML effectuée | En attente | Dictionnaires lecteur mis à jour |

Les termes botaniques `al-bahār` et `al-ʿanam` du vers 8 sont conservés en translittération : leur identification botanique précise n'est pas imposée par la source.

## Traduction française du lot

1. Est-ce le souvenir de voisins à Dhū Salam qui mêle à tes larmes un sang coulant de tes yeux ?
2. Ou bien le vent a-t-il soufflé du côté de Kāẓima, et l’éclair a-t-il brillé dans l’obscurité depuis Iḍam ?
3. Qu’ont donc tes yeux : lorsque tu leur dis « cessez », ils débordent ? Et qu’a ton cœur : lorsque tu lui dis « reprends tes esprits », il s’égare ?
4. Le passionné croit-il que l’amour peut rester caché, alors que ses larmes coulent et que son cœur brûle ?
5. Sans l’amour, tu n’aurais pas versé de larmes sur les vestiges, ni veillé au souvenir du ban et du repère visible à l’horizon.
6. Et le souvenir des tentes et de ceux qui les habitent ne t’aurait pas donné les deux teintes des larmes et de l’amaigrissement.
7. Comment peux-tu nier un amour, alors que les témoins impartiaux que sont les larmes et la maladie en témoignent contre toi ?
8. Le désir a tracé sur tes joues deux lignes, celles des larmes et de l’amaigrissement, semblables au bahār et à l’ʿanam (termes botaniques conservés dans leur forme arabe translittérée).
9. Oui, l’apparition nocturne de celle que j’aime est passée et m’a privé de sommeil ; l’amour se dresse devant les plaisirs et les accompagne de douleur.
10. Ô vous qui me blâmez pour cet amour courtois et chaste, excusez-moi ; si vous aviez été équitables, vous ne m’auriez pas blâmé.

## Commits

- Arabe : `0d947723de1fd7cd1f73dd0200087e6e3fade7d8`
- Français : `c4868b53e0fc36651740265e4fd4774a7c46eb9b`

## Statut

Ce lot est intégré dans les dictionnaires du lecteur, mais n'est pas déclaré validé indépendamment. Les tests TypeScript, navigation et sélecteur de langue doivent encore être exécutés. Les vers 11–161, les vers additionnels, Al-Mudariyya (41 vers), Al-Muhammadiyya (16 vers) et le commentaire restent à traiter.
