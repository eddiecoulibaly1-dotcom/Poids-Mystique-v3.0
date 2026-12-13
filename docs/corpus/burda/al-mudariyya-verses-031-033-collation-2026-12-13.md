# Al-Muḍariyya — collation ciblée des vers 31 à 33

Date : 13 décembre 2026  
Branche : `dev/mudariyya-verses-031-033-collation-2026-12-13-0744`  
Base : `5ab64ab60345ed442b5d517fc99767b1aefeb0f4` (`dev/corpus-integrity-2026-12-07`)

## Sources comparées

- Source primaire du corpus : `Al Bourda.docx`, section القصيدة المضرية, vers 31–33.
- Témoin arabe indépendant : Markaz al-Fuhum, transcription arabe des 41 vers.
- Témoin de comparaison supplémentaire : Mashraba, transcription avec notes de variantes.
- Salawat a été consulté uniquement comme signal de variante sémantique ; sa traduction anglaise n'est pas utilisée comme texte source ni comme base de la traduction française.

## Vers 31

**Arabe de la copie et du témoin Markaz**

`وَاقْضِ دُيُونًا لَهَا الْأَخْلَاقُ ضَائِقَةٌ وَفَرِّجِ الْكَرْبَ عَنَّا أَنْتَ مُقْتَدِرُ`

**Traduction française contrôlée depuis l'arabe**

« Acquitte les dettes qui accablent ceux qui sont dans la gêne, et dissipe notre détresse : Tu en as le pouvoir. »

**Note philologique :** la construction `لَهَا الْأَخْلَاقُ ضَائِقَةٌ` est inhabituelle. Le mot `الأخلاق` désigne littéralement les caractères, dispositions ou conduites ; la formulation française « ceux qui sont dans la gêne » restitue le sens contextuel proposé par un témoin secondaire, mais ne rend pas chaque mot isolément. La formulation est conservée comme traduction contextuelle, non comme équivalence littérale. Ne pas remplacer silencieusement le texte arabe par une conjecture telle que `الأرزاق`.

## Vers 32

**Arabe**

`وَكُنْ لَطِيفًا بِنَا فِي كُلِّ نَازِلَةٍ لُطْفًا جَمِيلًا بِهِ الْأَهْوَالُ تَنْحَسِرُ`

**Français**

« Sois plein de douceur envers nous dans chaque épreuve, d'une bienveillance généreuse par laquelle les terreurs se dissipent. »

Le texte arabe est concordant entre la copie et le témoin Markaz. La traduction conserve la répétition rhétorique de `لَطِيفًا` et `لُطْفًا`.

## Vers 33

**Arabe**

`بِالْمُصْطَفَى الْمُجْتَبَى خَيْرِ الْأَنَامِ وَمَنْ جَلَالَةً نَزَلَتْ فِي مَدْحِهِ السُّوَرُ`

**Français révisé**

« Par l'Élu, le Choisi, le meilleur des êtres, celui à la louange duquel furent révélées les sourates, célébrant sa majesté. »

**Note philologique :** la syntaxe de `وَمَنْ جَلَالَةً` demeure elliptique/inhabituelle dans cette copie. La traduction restitue le rapport contextuel sans modifier l'arabe ni ajouter de récit explicatif. Le passage est à maintenir en validation différée jusqu'à consultation d'un commentaire ou d'une édition imprimée lisible.

## Statuts par vers et par langue

| Vers | Source | Arabe | Français | Comparaison | Validation | Intégration | Tests |
|---:|---|---|---|---|---|---|---|
| 31 | retrouvée | concordant entre deux témoins | existant, confirmé avec réserve sémantique | primaire + témoin | différée | déjà présent dans le dictionnaire | non exécutés |
| 32 | retrouvée | concordant | relu depuis l'arabe | primaire + témoin | en attente indépendante | déjà présent | non exécutés |
| 33 | retrouvée | concordant | formulation affinée dans ce dossier | primaire + témoin | différée, syntaxe à éclaircir | dictionnaire existant non modifié | non exécutés |

## Décision

- Aucune nouvelle clé de vers n'est créée.
- Aucun vers n'est dupliqué.
- Le dictionnaire applicatif n'est pas modifié dans ce lot : les clés 31–33 existent déjà et la révision documente les réserves.
- La traduction anglaise des témoins n'a pas servi de source.
- Aucun passage incertain n'est présenté comme définitivement validé.
- Les tests TypeScript, moteur, RTL, navigation, sélecteur Original/Français et régression restent à exécuter.
