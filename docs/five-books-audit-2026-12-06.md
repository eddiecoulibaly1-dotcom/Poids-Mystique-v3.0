# Poids Mystique v3.0 — audit documentaire du 6 décembre 2026

Branche : `content/four-books-integration-cycle11`

## Sources consultées sur les images

- **Kitāb al-Ajnās** — `کتاب_الاجناس__arbic.pdf` : la lecture directe de la pagination des images montre **200 pages physiques**, et non 150. Pages PDF 1 à 3 inspectées. La page 2 porte `كتاب الأجناس`, le nom lu sur le scan est `لاصف بن برخيا` (lecture à confirmer), et le sous-titre visible est `يشتمل على استخدامات وعزائم وخواتم وغيرها`. Aucun texte du corps n'a été transcrit/traduit.
- **Toukhi** — `Toukhi utilisation des lettres et guerisons .(1).pdf` : 36 pages. Pages 1 à 3 inspectées en image. La page 1 porte le titre `السر المكتوف في طب الحروف`. Les pages intérieures montrent du texte arabe ; auteur non certifié. Aucun passage du corps n'a été transcrit/traduit dans ce cycle.
- **Livre Solution 18572** — `Livre solution 18572.pdf` : 150 pages. Page de titre PDF 1 inspectée. Lecture candidate : `مجربات الديربي الكبير`, sous-titre `المسمى بفتح الملك المجيد المؤلف لنفع العبيد`, attribution `تأليف العلامة الشيخ أحمد الديربي`. Identification à confirmer par les pages liminaires ; corps non transcrit/traduit.
- **Jawshan al-Kabīr** — `Dua_Jawshan_Kabeer_Ara_Eng_Transliteration.pdf` : 566 pages. Pages PDF 6 à 10 inspectées sur images et texte extrait. La page 6 commence la première section `(1) For Success in Difficult Works`; page 7 poursuit les Noms ; page 8 poursuit la même section ; page 9 porte la formule de clôture ; page 10 commence la section 2. Aucun nouveau segment n'a été intégré pendant ce cycle.
- **Al-Burda / Al-Mudariyya / Al-Muhammadiyya** — `Al Bourda.docx` : lecture du document complet par l'index Library. L'extrait confirme le titre `الكواكب الدرية في مدح خير البرية المعروفة بـ البردة`, l'attribution à الإمام البوصيري, Al-Burda 161 vers plus 7 vers additionnels distincts, Al-Mudariyya 41 vers, Al-Muhammadiyya 16 vers. Les paragraphes RTL extraits présentent des glyphes/diacritiques déplacés ; les vers non comparés restent candidats.

## Registre et intégration

- `src/corpus.ts` : pagination Ajnass corrigée à 200 pages ; référence catalogue pointée vers le fichier sans suffixe.
- `src/asset/sourcePageRegister.json` : Ajnass marqué comme source reçue, 200 pages ; pages 1–3 enregistrées comme inspectées avec statuts prudents ; titre Toukhi et identification candidate du livre 18572 enregistrés.
- `src/asset/bookIntegrationStatus.json` : pagination et provenance Ajnass corrigées ; blocage reformulé comme transcription/traduction à faire, et non source manquante.
- `src/corpus.ts` : apostrophe ASCII non échappée dans la description Jawshan remplacée par une apostrophe typographique après diagnostic TypeScript.

## Tests et limites

La CI du commit antérieur `bf2eac73963a1623bccc6e7872ac8371d1074249` a échoué au contrôle TypeScript : `src/corpus.ts(41)`, chaîne interrompue par l'apostrophe de « d'être ». La correction est dans ce cycle, mais aucune exécution GitHub Actions n'a été associée aux commits de correction lors de la vérification. TypeScript, tests Abjad, export Android et Preview restent donc non confirmés.

Aucune page intérieure de Kitāb al-Ajnās, Toukhi ou Solution 18572 n'est déclarée transcrite/traduite. Aucun déploiement Production ni APK Release.


## Correctifs du cycle suivant

- Toukhi, image PDF page 1 : le titre lisible est `السر المكشوف في طب الحروف` ; l'ancienne lecture `المكتوف` est corrigée comme lecture candidate. Pages 2–4 inspectées ; les rubriques `كشف الرجال` et `حرف الألف` sont visibles page 2. Aucun passage de corps transcrit/traduit.
- Kitāb al-Ajnās : image page 4/200 inspectée ; introduction arabe visible mais non transcrite. Le fichier consulté comporte 200 pages physiques, ce qui contredit les 150 annoncées dans la demande ; conserver cette divergence au registre.
- CI run 47647240368 : `npm run typecheck` réussi ; `npm run test:engine` échoue sur `register.books.length`, valeur réelle 5 contre attente obsolète 4. Le script contient aussi des attentes périmées (`ajnass`/`toukhi` en source `required`, Jawshan limité à 42 pages) ; elles sont réalignées sur les registres actuels.
- Jawshan : le catalogue et l'indicateur lecteur sont étendus à la plage de contrôle 15–46, sans déclarer les pages complètes (validation toujours limitée aux extraits visibles).


## Cycle de contrôle documentaire — 6 décembre 2026, 13:55 UTC

- **Jawshan** : les images originales PDF pages 6 à 10 ont été affichées directement depuis la Library. Les invocations visibles correspondent aux entrées arabes et françaises déjà présentes dans `arabicTranscriptions.ts` et `frenchTranslations.ts`. Le registre marque désormais ces pages `visual_compared`, avec validation limitée aux extraits visibles ; aucune page entière ni section complète n'est déclarée achevée.
- **Kitāb al-Ajnās** : correction d'une erreur d'audit antérieure. Le lecteur de pages Files affiche explicitement les pages 4/150 et 5/150 ; le PDF consulté compte donc **150 pages**, conformément à l'indication de l'utilisateur, et non 200. La page 5 montre l'ouverture `بسم الله الرحمن الرحيم` et un paragraphe introductif arabe visible. Celui-ci n'a pas encore été transcrit ni traduit. Le registre, le catalogue et le statut d'intégration ont été corrigés de 200 à 150.
- **Toukhi** : images PDF pages 2 à 4 réexaminées. La page 2 montre les rubriques `كشف الرجال` et `حرف الألف`; les pages suivantes montrent notamment les rubriques `حرف الباء`, `حرف الجيم`, `حرف الدال`, `حرف الفاء` et `حرف الواو`. Le petit corps manuscrit n'a pas été transcrit ; ne pas le reconstruire depuis les images basse résolution.
- **Livre Solution 18572** : la page de titre PDF 1 et les pages 2–3 ont été affichées. La page 1 porte une composition de titre calligraphiée ; la lecture antérieure `مجربات الديربي الكبير` et l'attribution au Shaykh Ahmad al-Dayrabi demeurent candidates, à confirmer sur une image haute résolution et les pages liminaires. La page 3 contient une introduction arabe, non transcrite.
- **Al-Burda** : le DOCX de 73 pages est toujours la source disponible ; le registre confirme 161 vers, 7 vers additionnels distincts, 41 vers de la Mudariyya et 16 vers de la Muhammadiyya. Seuls les vers 1–5 sont intégrés comme candidats avec traduction de travail.
- **CI** : le commit `c75dcda81636f1098966225e35dafad94fa603ad` a une exécution Quality checks terminée en échec (run 204). Aucun statut de checks n'est disponible pour les commits de correction de ce cycle au moment de l'audit. Preview non confirmée.

Aucune nouvelle page n'a été intégralement transcrite et traduite pendant ce contrôle. Production et APK Release restent inchangées.


## Rectification après matérialisation du PDF Ajnās — 6 décembre 2026

La lecture Files affichait une plage de 150 pages, mais la matérialisation du fichier Library `کتاب_الاجناس__arbic(1).pdf` et l'inspection locale du PDF donnent `Pages: 200` via `pdfinfo`. Les images physiques 150 et 200 ont été rendues ; la page 150 porte le folio 150 et la page 200 porte le folio 200 avec la table des matières. La pagination de référence du fichier actuellement archivé est donc **200 pages physiques**. La valeur 150 inscrite temporairement dans le catalogue lors du contrôle précédent était erronée et a été rétablie à 200 dans `src/corpus.ts`, `sourcePageRegister.json` et `bookIntegrationStatus.json`.

La page imprimée 5 a été rendue à 300 dpi. Son texte arabe a été transcrit sans ajouter de vocalisation absente du scan ; un mot après `في محبة الأصفيا` est marqué `⟦عاردا؟⟧` comme lecture incertaine. La dernière proposition est interrompue en bas de page après `ذكر`. Une traduction française de travail a été ajoutée dans le lecteur, en conservant explicitement ces deux limites. Statut : candidat transcrit/traduit, seconde relecture requise ; aucune validation définitive.

La CI du commit `fb2802dd` a confirmé TypeScript, mais échoué dans `scripts/test-engine.mjs` sur une assertion obsolète qui exigeait que toutes les parties d'Al-Burda aient une traduction française `not_started`, alors que les vers 1–5 ont une traduction de travail enregistrée. L'assertion a été corrigée pour distinguer Al-Burda de la Mudariyya et de la Muhammadiyya ; des assertions Ajnās page 5 ont été ajoutées. Le commit de correction est `83fd014d58d1afda0553a3387ffc85e6db24b6bb`. La nouvelle CI reste à confirmer.


## Lot Ajnās — pages imprimées 5–6

- Page 5 : transcription arabe candidate non vocalisée et traduction française de travail intégrées au lecteur. Le mot `عاردا` après `في محبة الأصفيا` est explicitement marqué incertain ; la dernière phrase est interrompue après `ذكر`.
- Page 6 : transcription arabe candidate non vocalisée et traduction française de travail intégrées. Les lectures `ميططرون` et `رقيائيل` sont signalées comme incertaines ; l'enchaînement `فبهت حتى قتله` est conservé sans correction et son ambiguïté est indiquée dans la traduction.
- Les deux pages ont été rendues depuis le PDF matérialisé à 300 dpi. Statut des deux pages : transcription/traduction candidates, seconde relecture requise ; aucune validation définitive.
- CI run 229 (commit de contenu antérieur) : installation des dépendances en cours au dernier contrôle ; typecheck/tests/build non encore confirmés.


## État final du cycle — 6 décembre 2026, 14:06 UTC

- Kitāb al-Ajnās : pages imprimées 5 et 6 ont maintenant chacune une transcription arabe candidate non vocalisée et une traduction française de travail dans les fichiers du lecteur. Les incertitudes restent explicites : `عاردا` (p. 5), `ميططرون` et `رقيائيل` (p. 6), ainsi que l'enchaînement `فبهت حتى قتله`. Statut : seconde relecture requise ; aucune validation définitive.
- Pagination : le PDF Library matérialisé comporte 200 pages physiques, confirmé par `pdfinfo` et le rendu de la page finale portant le folio 200. La plage de 150 pages affichée par Files est incomplète. Le catalogue et les deux registres indiquent désormais 200.
- Tests : le script de régression a été adapté pour distinguer la traduction de travail d'Al-Burda vers 1–5 de l'état non traduit des deux autres qasidas, et pour tester Ajnās pages 5–6 et leurs marqueurs d'incertitude. Le dernier run observé (nº 229) utilisait un commit antérieur et échouait sur l'ancienne assertion de statut français Ajnās ; il ne valide pas le dernier correctif de test (`2965c07d`). Aucun run associé à ce dernier commit n'a été retourné. Le typecheck a réussi sur le commit du run 229 ; les tests Abjad/corpus ont échoué sur cette assertion.
- Preview : aucune Preview Vercel associée à la branche ; la recherche des déploiements de cette branche retourne zéro résultat et aucun projet Vercel n'est relié à ce dépôt via la connexion disponible. Pas de Preview confirmée.
- Production et Release APK : non touchées.


## Audit d'exécution supplémentaire — 6 décembre 2026, 16:55 UTC

- **État Git** : branche `content/four-books-integration-cycle11`. Le commit audité avant correction est `47cb458230baee7fd5616d1ef9a56a8bf4068db6`.
- **CI run 245** (`47670213221`) : installation réussie, TypeScript réussi, moteur Abjad réussi ; test de corpus échoué à `scripts/test-engine.mjs:58`. La cause est une assertion périmée qui attendait la progression Jawshan jusqu'à PDF 46, alors que le catalogue, le registre et les données de transcription comprennent maintenant les pages 47–48. Le contrôle d'interface attendait également l'ancienne borne 46 alors que `App.tsx` annonce déjà les extraits comparés jusqu'à 48.
- **Correction appliquée sur la branche** : assertions du catalogue et de l'interface mises à jour vers la borne 48 ; assertions de statut Jawshan alignées sur `pages_6_to_48_transcribed_excerpt_candidates` et `excerpt_only_not_full_page_validation`. Commit : `146b03a967f12098cd1a1875161f2c728a9290b2`. Une nouvelle exécution CI est nécessaire pour prouver le correctif ; aucun résultat postérieur n'est encore observé.
- **Jawshan** : consultation directe des pages PDF 3–4 du fichier de 566 pages. Page 3 : préface en anglais, sans texte de prière arabe à intégrer. Page 4 : formule arabe d'ouverture `اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَآلِ مُحَمَّدٍ`, déjà présente dans les données arabes et françaises du dépôt ; aucune duplication créée. La traduction existante est : « Ô Allah, répands Tes bénédictions sur Muhammad et sur la famille de Muhammad. » Le contrôle confirme seulement cette formule, pas la page entière.
- **Al-Burda** : relecture du DOCX Library `Al Bourda.docx` : 73 pages documentaires, 248 paragraphes. Les séquences annoncées dans le registre sont présentes : Al-Burda 161 vers, 7 vers additionnels séparés, Al-Mudariyya 41 vers, Al-Muhammadiyya 16 vers. L'extraction RTL affichée déplace des glyphes et diacritiques ; aucun nouveau vers n'est ajouté sur cette seule base. Les vers 1–5 restent candidats non validés.
- **Divergence Ajnās à résoudre sans confondre les copies** : `src/corpus.ts` indique 150 pages pour la copie `کتاب_الاجناس__arbic(1).pdf`, tandis que `sourcePageRegister.json` et `bookIntegrationStatus.json` décrivent une copie matérialisée de 200 pages et une dernière page portant le folio 200. Ce contrôle ne permet pas d'établir que les deux entrées désignent exactement le même binaire. Ne pas remplacer l'une par l'autre ni renuméroter les pages avant comparaison des identifiants/fichiers originaux. Pages 5–6 restent candidates, avec incertitudes déjà consignées ; pas de nouvelle page transcrite/traduite ce cycle.
- **Toukhi et Livre Solution 18572** : les registres du dépôt conservent respectivement 36 et 150 pages et leurs lectures de titre candidates. Les recherches Library ciblées de ce cycle n'ont pas retourné leurs PDF nommés ; les références documentaires antérieures restent à rattacher sans ambiguïté aux fichiers binaires exacts. Pas de nouvelle transcription du corps.
- **Preview** : aucun déploiement Preview vérifié pour cette branche. Production et APK Release non touchées.


## Cycle de travail — 6 décembre 2026, 22:00 UTC

- **Jawshan al-Kabīr** : les images PDF 55–58 ont été affichées directement. Les pages 55–56 portent « يا صانع كل مصنوع يا خالق كل مخلوق » et « يا رازق كل مرزوق يا مالك كل مملوك » ; les pages 57–58 portent « يا كاشف كل مكروب يا فارِج كل مهموم » et « يا راحم كل مرحوم يا ناصر كل مخذول ». Les quatre extraits ont été transcrits depuis l'arabe et traduits en français dans `arabicTranscriptions.ts` et `frenchTranslations.ts`. Le registre `sourcePageRegister.json` et `bookIntegrationStatus.json` les marque `visual_compared`, `validated_excerpt_only`, `reader_arabic_and_french` : validation limitée aux deux invocations visibles par page, aucune page entière déclarée achevée.
- **Tests / défaut détecté** : le run 276 (commit `9b518fa`) a réussi l'installation npm, mais le TypeScript a échoué à `src/asset/arabicTranscriptions.ts(80,5)` à cause d'une virgule manquante après l'entrée de la page 54. La virgule a été ajoutée dans le commit `a699f529`. Les assertions obsolètes de progression Jawshan ont été alignées sur la page 58 et l'attente d'état du registre a été mise à jour dans `scripts/test-engine.mjs`. Ces correctifs postérieurs ne sont pas encore couverts par un run CI observé.
- **Catalogue et lecteur** : la progression catalogue et le marqueur de comparaison visuelle ont été étendus à PDF 58 ; la borne n'implique pas une validation intégrale des pages.
- **Autres ouvrages** : pas de nouveau segment transcrit/traduit pour Al-Burda, Al-Mudariyya, Al-Muhammadiyya, Ajnās, Toukhi ou Solution 18572 pendant ce cycle. Les sources restent enregistrées ; Ajnās reste la copie de référence 150 pages, avec la copie alternative de 200 pages séparée. Le titre Toukhi `السر المكشوف في طب الحروف` et le titre/auteur candidats de Solution 18572 ne sont pas déclarés bibliographiquement définitifs.
- **Preview** : le contexte Vercel lié ne contient aucun projet associé à `eddiecoulibaly1-dotcom/Poids-Mystique-v3.0`; aucun déploiement Preview ne peut être confirmé.
- Production, fusion et APK Release non touchées.
