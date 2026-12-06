# Poids Mystique — version indépendante

Application React Native + Expo, sans Lovable.

## Règle de calcul officielle

Le moteur utilise exclusivement les valeurs d'Abjad maghrébin définies dans `src/abjad.ts`.
Aucune valeur d'Abjad mashriqi/oriental n'est utilisée.

## Corpus actuellement embarqué

- Livre Barhout — 34 pages (fac-similés embarqués)
- Les Noms Idrīsiyya — 66 pages (fac-similés embarqués)
- Jawshan al-Kabīr — PDF source de 566 pages ; page PDF 4 (salawat d’ouverture) transcrite et traduite depuis le fac-similé ; extraits arabes/français des pages PDF 6–48 présents avec statuts de vérification partielle ; pages 49–566 non traitées
- Al-Burda, Al-Mudariyya et Al-Muhammadiyya — source DOCX reçue (73 pages au total, commentaire inclus) ; 161 vers d’Al-Burda, 7 vers additionnels, 41 vers d’Al-Mudariyya et 16 vers d’Al-Muhammadiyya recensés ; seuls les vers 1–5 d’Al-Burda sont candidats dans le lecteur
- Kitāb al-Ajnās — PDF reçu, 150 pages physiques confirmées ; titre de couverture et attribution candidate examinés, corps non transcrit/traduit
- Toukhi — PDF reçu, 36 pages ; titre de la page 1 lu السر المكشوف في طب الحروف ; corps non transcrit/traduit
- Livre Solution 18572 — PDF reçu, 150 pages ; titre candidat مجربات الديربي الكبير, attribution à confirmer ; corps non transcrit/traduit

Les pages sont embarquées sous `src/asset/corpus/` et référencées exclusivement depuis `src/asset/corpusPages.ts`.

## Traductions françaises

Les traductions françaises du Jawshan sont des traductions de travail associées aux extraits indiqués ; elles ne certifient ni les sections ni le livre entier. Les autres textes sans source contrôlable ne sont pas traduits. Les statuts détaillés figurent dans `src/asset/bookIntegrationStatus.json` et `src/asset/sourcePageRegister.json`.

## Vérification

```bash
npm install
npm run typecheck
npm run test:engine
```

Les tests importent et exécutent directement `src/abjad.ts` après transpilation TypeScript. Ils ne maintiennent plus une copie indépendante de la table Abjad.

## Build Android preview

```bash
eas build --platform android --profile preview
```

Les corrections de corpus sont développées sur `content/four-books-integration-cycle11`. La branche `main` et Production restent inchangées jusqu'à validation explicite.
