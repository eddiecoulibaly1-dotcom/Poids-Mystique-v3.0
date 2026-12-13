import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import ts from 'typescript';
const source = await readFile(new URL('../src/abjad.ts', import.meta.url), 'utf8');
const compiled = ts.transpile(source, { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, strict: true });
const exports = {};
vm.runInNewContext(compiled, { exports, module: { exports } });
const engine = exports;
const base = engine.calculateAbjad('محمد');
assert.equal(base.total, 92);
assert.deepEqual({ ...base.byElement }, { Feu: 80, Terre: 0, Air: 0, Eau: 12 });
assert.equal(base.letters.length, 4);
const withShadda = engine.calculateAbjad('مُحَمَّد', { ...engine.DEFAULT_NORMALIZATION, countShaddaAsDouble: true });
assert.equal(withShadda.total, 132);
assert.equal(withShadda.byElement.Feu, 120);
assert.equal(withShadda.letters.length, 5);
assert.equal(engine.calculateAbjad('مُحَمَّد').total, 92);
const alifVariants = engine.calculateAbjad('أإآٱ');
assert.equal(alifVariants.total, 4);
assert.equal(alifVariants.normalized, 'اااا');
const distinctEndings = engine.calculateAbjad('ةى');
assert.equal(distinctEndings.total, 0);
assert.deepEqual([...distinctEndings.ignored], ['ة', 'ى']);
const normalizedEndings = engine.calculateAbjad('ةى', { ...engine.DEFAULT_NORMALIZATION, taMarbutaToHa: true, alifMaqsuraToYa: true });
assert.equal(normalizedEndings.total, 15);
console.log('OK — moteur Abjad');
const register = JSON.parse(await readFile(new URL('../src/asset/bookIntegrationStatus.json', import.meta.url), 'utf8'));
assert.equal(register.books.length, 5);
const burda = register.books.find(book => book.id === 'burda');
assert.deepEqual(burda.parts.map(part => part.expectedVerses), [161, 41, 16]);
assert.equal(burda.parts.find(part => part.id === 'al-burda').french, 'vers_1_to_40_working_translation');
assert.equal(burda.parts.find(part => part.id === 'al-burda').integration, 'reader_verses_1_to_40');
assert.equal(burda.parts.find(part => part.id === 'al-burda').integrationStatus, 'reader_verses_1_to_40');
assert.equal(burda.parts.find(part => part.id === 'al-burda').comparison, 'partial_visual_comparison_verses_21_to_30_plus_textual_witness_comparison_verses_31_to_40');
const arabicCorpusForBurda = await readFile(new URL('../src/asset/arabicTranscriptions.ts', import.meta.url), 'utf8');
const normalizeArabicForComparison = value => value.normalize('NFD').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '').replace(/\s+/g, ' ').trim();
for (const [verse, arabic] of Object.entries({
  1: 'أمن تذكر جيران بذي سلم مزجت دمعا جرى من مقلة بدم',
  2: 'أم هبت الريح من تلقاء كاظمة وأومض البرق في الظلماء من إضم',
  3: 'فما لعينيك إن قلت اكففا همتا وما لقلبك إن قلت استفق يهم',
  4: 'أيحسب الصب أن الحب منكتم ما بين منسجم منه ومضطرم',
  5: 'لولا الهوى لم ترق دمعا على طلل ولا أرقت لذكر البان والعلم'
})) assert.ok(normalizeArabicForComparison(arabicCorpusForBurda).includes(normalizeArabicForComparison(arabic)), `Missing Al-Burda Arabic candidate verse ${verse}`);

const burda31to40 = {"31":"وَرَاوَدَتْهُ الْجِبَالُ الشُّمُّ مِنْ ذَهَبٍ عَنْ نَفْسِهِ فَأَرَاهَا أَيَّمَا شَمَمِ","32":"وَأَكَّدَتْ زُهْدَهُ فِيهَا ضَرُورَتُهُ إِنَّ الضَّرُورَةَ لَا تَعْدُو عَلَى الْعِصَمِ","33":"وَكَيْفَ تَدْعُو إِلَى الدُّنْيَا ضَرُورَةُ مَنْ لَوْلَاهُ لَمْ تُخْرَجِ الدُّنْيَا مِنَ الْعَدَمِ","34":"مُحَمَّدٌ سَيِّدُ الْكَوْنَيْنِ وَالثَّقَلَيْنِ وَالْفَرِيقَيْنِ مِنْ عُرْبٍ وَمِنْ عَجَمِ","35":"نَبِيُّنَا الْآمِرُ النَّاهِي فَلَا أَحَدٌ أَبَرُّ فِي قَوْلِ لَا مِنْهُ وَلَا نَعَمِ","36":"هُوَ الْحَبِيبُ الَّذِي تُرْجَى شَفَاعَتُهُ لِكُلِّ هَوْلٍ مِنَ الْأَهْوَالِ مُقْتَحَمِ","37":"دَعَا إِلَى اللَّهِ فَالْمُسْتَمْسِكُونَ بِهِ مُسْتَمْسِكُونَ بِحَبْلٍ غَيْرِ مُنْفَصِمِ","38":"فَاقَ النَّبِيِّينَ فِي خَلْقٍ وَفِي خُلُقٍ وَلَمْ يُدَانُوهُ فِي عِلْمٍ وَلَا كَرَمِ","39":"وَكُلُّهُمْ مِنْ رَسُولِ اللَّهِ مُلْتَمِسٌ غَرْفًا مِنَ الْبَحْرِ أَوْ رَشْفًا مِنَ الدِّيَمِ","40":"وَوَاقِفُونَ لَدَيْهِ عِنْدَ حَدِّهِمِ مِنْ نُقْطَةِ الْعِلْمِ أَوْ مِنْ شَكْلَةِ الْحِكَمِ"};
for (const [verse, arabic] of Object.entries(burda31to40)) assert.ok(normalizeArabicForComparison(arabicCorpusForBurda).includes(normalizeArabicForComparison(arabic)), `Missing Al-Burda Arabic candidate verse ${verse}`);
const frenchCorpusForBurda = await readFile(new URL('../src/asset/frenchTranslations.ts', import.meta.url), 'utf8');
for (const [verse, french] of Object.entries({"31":"Les hautes montagnes d’or le sollicitèrent à renoncer à son dépouillement ; il leur montra alors une hauteur d’âme incomparable.","32":"Sa nécessité même confirma son renoncement à ces biens : la nécessité ne franchit pas les limites des protections sacrées.","33":"Comment la nécessité pourrait-elle pousser vers les biens de ce monde celui sans lequel le monde ne serait pas sorti du néant ?","34":"Muhammad est le maître des deux mondes, des deux catégories d’êtres et des deux peuples, Arabes et non-Arabes.","35":"Notre Prophète est celui qui commande et interdit ; nul n’est plus fidèle à la vérité dans ses paroles, qu’il dise « non » ou « oui ».","36":"Il est le Bien-Aimé dont on espère l’intercession face à toute terreur parmi les épreuves redoutables.","37":"Il a appelé à Dieu ; ceux qui s’attachent à lui tiennent fermement une corde qui ne se rompt pas.","38":"Il a surpassé les prophètes par sa constitution et son caractère ; ils ne l’ont égalé ni en science ni en générosité.","39":"Tous sollicitent auprès du Messager de Dieu une poignée de la mer ou une gorgée des pluies continues.","40":"Ils se tiennent tous devant lui à la limite de leur rang : ils n’en atteignent qu’un point de science ou un signe diacritique de sagesse."})) assert.ok(frenchCorpusForBurda.includes(french), `Missing Al-Burda French working translation verse ${verse}`);
assert.equal(burda.parts.find(part => part.id === 'al-mudariyya').french, 'verses_1_to_41_working_translation');
assert.equal(burda.parts.find(part => part.id === 'al-muhammadiyya').french, 'verses_1_to_16_working_translation');
assert.ok(burda.parts.every(part => part.validation === 'not_validated'));
assert.equal(burda.additionalVerses.count, 7);
assert.deepEqual(burda.parts.map(part => part.sourceParagraphRange), [[17,177],[187,227],[229,244]]);
assert.ok(burda.parts.every(part => part.arabicSourceStatus === 'candidate_unverified' && part.visualComparisonStatus === 'not_compared' && part.pageValidationStatus === 'not_validated'));
assert.equal(burda.parts.find(part => part.id === 'al-burda').frenchTranslationStatus, 'verses_1_to_40_working_translation');
assert.equal(burda.parts.find(part => part.id === 'al-mudariyya').frenchTranslationStatus, 'verses_1_to_41_working_translation');
assert.equal(burda.parts.find(part => part.id === 'al-muhammadiyya').frenchTranslationStatus, 'verses_1_to_16_working_translation');
assert.deepEqual(burda.additionalVerses.sourceParagraphs, [179,180,181,182,183,184,185]);
assert.equal(burda.additionalVerses.integration, 'separate_reader_entry_burda_additional');
assert.equal(burda.additionalVerses.arabic, 'transcribed_from_docx_native_paragraphs_179_to_185');
assert.equal(burda.additionalVerses.french, 'verses_1_to_7_working_translation');
assert.equal(burda.additionalVerses.comparison, 'textually_compared_with_bajuri_and_salawat_no_scan');
assert.equal(burda.additionalVerses.validation, 'not_validated');
assert.equal(burda.additionalVerses.verseEntries.length, 7);
const additionalArabicCorpus = await readFile(new URL('../src/asset/arabicTranscriptions.ts', import.meta.url), 'utf8');
for (const [verse, arabic] of Object.entries({"1":"ثُمَّ الرِّضَا عَنْ أَبِي بَكْرٍ وَعَنْ عُمَرٍ وَعَنْ عَلِيٍّ وَعَنْ عُثْمَانَ ذِي الكَرَمِ","2":"وَالآلِ وَالصَّحْبِ ثُمَّ التَّابِعِينَ فَهُمْ أَهْلُ التُّقَى وَالنَّقَا وَالحِلْمِ وَالكَرَمِ","3":"يَا رَبِّ بِالمُصْطَفَى بَلِّغْ مَقَاصِدَنَا وَاغْفِرْ لَنَا مَا مَضَى يَا وَاسِعَ الكَرَمِ","4":"وَاغْفِرْ إِلَهِي لِكُلِّ المُسْلِمِينَ بِمَا يَتْلُونَ فِي المَسْجِدِ الأَقْصَى وَفِي الحَرَمِ","5":"بِجَاهِ مَنْ بَيْتُهُ فِي طَيْبَةٍ حَرَمٌ وَاسْمُهُ قَسَمٌ مِنْ أَعْظَمِ القَسَمِ","6":"وَهَذِهِ بُرْدَةُ المُخْتَارِ قَدْ خُتِمَتْ وَالحَمْدُ لِلَّهِ فِي بَدْءٍ وَفِي خَتَمِ","7":"أَبْيَاتُهَا قَدْ أَتَتْ سِتِّينَ مَعَ مِائَةٍ فَرِّجْ بِهَا كَرْبَنَا يَا وَاسِعَ الكَرَمِ"})) assert.ok(normalizeArabicForComparison(additionalArabicCorpus).includes(normalizeArabicForComparison(arabic)), 'Missing Al-Burda additional Arabic verse ' + verse);
const additionalFrenchCorpus = await readFile(new URL('../src/asset/frenchTranslations.ts', import.meta.url), 'utf8');
for (const [verse, french] of Object.entries({"1":"Puis que l’agrément soit accordé à Abū Bakr, à ʿUmar, à ʿAlī et à ʿUthmān, l’homme généreux.","2":"Ainsi qu’à la Famille, aux Compagnons et aux Successeurs : ils sont les gens de piété, de pureté, de mansuétude et de générosité.","3":"Ô Seigneur, par l’Élu, fais-nous atteindre nos desseins et pardonne-nous ce qui est passé, ô Toi dont la générosité est immense.","4":"Et pardonne, mon Dieu, à tous les musulmans, à la faveur de ce qu’ils récitent dans la mosquée al-Aqṣā et dans le Sanctuaire.","5":"Par la dignité de celui dont la demeure à Ṭayba est un sanctuaire, et dont le nom constitue l’un des serments les plus solennels.","6":"Voici achevée la Burda de l’Élu ; louange à Dieu au commencement comme à l’achèvement.","7":"Ses vers sont au nombre de cent soixante ; dissipe par elle notre détresse, ô Toi dont la générosité est immense."})) assert.ok(additionalFrenchCorpus.includes(french), 'Missing Al-Burda additional French verse ' + verse);

for (const id of ['ajnass', 'toukhi', 'solution18572']) {
 const book = register.books.find(item => item.id === id);
 assert.equal(book.sourceStatus, 'received_candidate'); assert.ok(book.source);
 if (id === 'ajnass') { assert.equal(book.pages, 200); assert.ok(book.source.includes('150 pages')); assert.equal(book.french, 'pdf_pages_5_to_6_working_translations_with_uncertainties'); assert.equal(book.validation, 'pending_second_review'); } else { assert.equal(book.french, 'not_started'); assert.equal(book.validation, 'not_validated'); }
}
const catalogue = await readFile(new URL('../src/corpus.ts', import.meta.url), 'utf8');
for (const title of ['Al-Burda — vers additionnels', 'Al-Burda et deux qasidas', 'Kitāb al-Ajnās', 'Jawshan al-Kabīr', 'Toukhi', 'Livre Solution 18572']) assert.ok(catalogue.includes(title), 'Catalogue entry missing: '+title);
assert.ok(catalogue.includes("title: 'Livre Solution 18572', subtitle: 'Auteur : Inconnu'"), 'Le titre officiel Livre Solution 18572 et l’auteur Inconnu doivent rester inchangés');
assert.ok(catalogue.includes('page PDF 116'), 'Jawshan catalogue progress must match integrated pages');
const arabicJawshan = await readFile(new URL('../src/asset/arabicTranscriptions.ts', import.meta.url), 'utf8');
const frenchJawshan = await readFile(new URL('../src/asset/frenchTranslations.ts', import.meta.url), 'utf8');
for (const [page, ar, fr] of [
 [51, 'اللَّهُمَّ إِنِّي أَسْأَلُكَ بِاسْمِكَ يَا مَانِعُ يَا دَافِعُ', 'Ô Allah, je T’implore par Ton Nom : ô Celui qui empêche, ô Celui qui repousse.'],
 [52, 'يَا رَافِعُ يَا صَانِعُ يَا نَافِعُ يَا سَامِعُ', 'Ô Celui qui élève, ô Celui qui façonne, ô Celui qui procure le bien, ô Celui qui entend.']
]) { assert.ok(arabicJawshan.includes(ar), `Missing Jawshan Arabic PDF page ${page}`); assert.ok(frenchJawshan.includes(fr), `Missing Jawshan French PDF page ${page}`); }
const appSource = await readFile(new URL('../App.tsx', import.meta.url), 'utf8');
assert.ok(appSource.includes('page >= 15 && page <= 58'), 'Reader comparison marker must cover the visually checked excerpt range');
assert.ok(appSource.includes('page >= 15 && page <= 58'), 'Reader must show page-specific visual review status');
assert.ok(appSource.includes('burda-additional'), 'Reader must expose the seven additional Burda verses as a separate entry');

const ajnassArabic = await readFile(new URL('../src/asset/arabicTranscriptions.ts', import.meta.url), 'utf8');
const ajnassFrench = await readFile(new URL('../src/asset/frenchTranslations.ts', import.meta.url), 'utf8');
assert.ok(ajnassArabic.includes('⟦عاردا؟⟧'), 'Ajnass page 5 uncertain word must remain explicitly marked');
assert.ok(ajnassArabic.includes('⟦ميططرون؟⟧') && ajnassArabic.includes('⟦رقيائيل؟⟧'), 'Ajnass page 6 uncertain names must remain explicitly marked');
assert.ok(ajnassFrench.includes('mot arabe lu « عاردا », lecture incertaine'), 'Ajnass page 5 uncertainty must be preserved in French');
assert.ok(ajnassFrench.includes('lecture incertaine : « ميططرون »') && ajnassFrench.includes('lecture incertaine : « رقيائيل »'), 'Ajnass page 6 uncertain names must be preserved in French');
const sourceRegister = JSON.parse(await readFile(new URL('../src/asset/sourcePageRegister.json', import.meta.url), 'utf8'));
const ajnassSource = sourceRegister.books.find(b=>b.id==='ajnass');
assert.equal(ajnassSource.pages, 150);
assert.equal(ajnassSource.physicalPages, 150);
assert.equal(ajnassSource.titlePage.pdfPage, 2);
assert.equal(ajnassSource.titlePage.arabicTitle, 'كتاب الأجناس');
assert.equal(ajnassSource.titlePage.authorReadingStatus, 'visual_text_confirmed_authorship_not_established');
const jawshanSource = sourceRegister.books.find(b=>b.id==='jawshan');
for (const page of [68,69,70]) assert.ok(jawshanSource.pageUpdates.some(p=>p.pdfPage===page && p.validation==='pending_editorial_review'), 'Missing Jawshan source-page record '+page);

const burdaFrenchNewVerses = await readFile(new URL('../src/asset/frenchTranslations.ts', import.meta.url), 'utf8');
for (const [verse, arabic, french] of [
 [21, "كَمْ حَسَّنَتْ لَذَّةً لِلْمَرْءِ قَاتِلَةً مِنْ حَيْثُ لَمْ يَدْرِ أَنَّ السُّمَّ فِي الدَّسَمِ", "Combien de fois un plaisir a-t-il paru délicieux à l’homme, alors qu’il était mortel, sans qu’il sache que le poison se cache dans le mets gras !"],
 [22, "وَاخْشَ الدَّسَائِسَ مِنْ جُوعٍ وَمِنْ شِبَعٍ فَرُبَّ مَخْمَصَةٍ شَرٌّ مِنَ التُّخَمِ", "Méfie-toi des pièges de la faim comme de ceux de la satiété : il arrive qu’une faim prolongée soit moins mauvaise que l’excès qui provoque l’indigestion."],
 [23, "وَاسْتَفْرِغِ الدَّمْعَ مِنْ عَيْنٍ قَدِ امْتَلَأَتْ مِنَ الْمَحَارِمِ وَالْزَمْ حِمْيَةَ النَّدَمِ", "Fais couler les larmes d’un œil que les choses interdites ont rempli, et observe la discipline du repentir."],
 [24, "وَخَالِفِ النَّفْسَ وَالشَّيْطَانَ وَاعْصِهِمَا وَإِنْ هُمَا مَحَّضَاكَ النُّصْحَ فَاتَّهِمِ", "Oppose-toi à ton âme et à Satan, désobéis-leur tous deux ; même s’ils te prodiguent un conseil parfaitement sincère, tiens-les pour suspects."],
 [25, "وَلَا تُطِعْ مِنْهُمَا خَصْمًا وَلَا حَكَمًا فَأَنْتَ تَعْرِفُ كَيْدَ الْخَصْمِ وَالْحَكَمِ", "Ne leur obéis ni comme à un adversaire ni comme à un juge : tu connais la ruse de l’adversaire comme celle du juge."],
 [26, "أَسْتَغْفِرُ اللَّهَ مِنْ قَوْلٍ بِلَا عَمَلٍ لَقَدْ نَسَبْتُ بِهِ نَسْلًا لِذِي عُقُمِ", "Je demande pardon à Dieu pour une parole dépourvue d’acte : par elle, j’ai attribué une descendance à celui qui est stérile. [Image métaphorique à éclaircir dans le commentaire.]"],
 [27, "أَمَرْتُكَ الْخَيْرَ لَكِنْ مَا ائْتَمَرْتُ بِهِ وَمَا اسْتَقَمْتُ فَمَا قَوْلِي لَكَ اسْتَقِمِ", "Je t’ai ordonné le bien, mais je ne l’ai pas pratiqué ; je ne suis pas resté droit : comment ma parole pourrait-elle te dire « Sois droit » ?"],
 [28, "وَلَا تَزَوَّدْتُ قَبْلَ الْمَوْتِ نَافِلَةً وَلَمْ أُصَلِّ سِوَى فَرْضٍ وَلَمْ أَصُمِ", "Je ne me suis pas constitué, avant la mort, de provisions en actes surérogatoires ; je n’ai prié que les prières obligatoires et je n’ai pas jeûné."],
 [29, "ظَلَمْتُ سُنَّةَ مَنْ أَحْيَا الظَّلَامَ إِلَى أَنْ اشْتَكَتْ قَدَمَاهُ الضُّرَّ مِنْ وَرَمِ", "J’ai manqué à la Sunna de celui qui veillait dans les ténèbres jusqu’à ce que ses pieds se plaignent de douleur et d’enflure."],
 [30, "وَشَدَّ مِنْ سَغَبٍ أَحْشَاءَهُ وَطَوَى تَحْتَ الْحِجَارَةِ كَشْحًا مُتْرَفَ الْأَدَمِ", "Sous l’effet de la faim, il serrait ses entrailles et repliait son flanc sous les pierres, lui dont la peau était délicate."]
]) {
 assert.ok(arabicCorpusForBurda.includes(arabic), 'Missing Al-Burda Arabic verse '+verse);
 assert.ok(burdaFrenchNewVerses.includes(french), 'Missing Al-Burda French verse '+verse);
}
const burdaSourceRegister = JSON.parse(await readFile(new URL('../src/asset/sourcePageRegister.json', import.meta.url), 'utf8'));
const burdaSourcePart = burdaSourceRegister.books.find(b=>b.id==='burda').parts.find(p=>p.id==='al-burda');
assert.deepEqual(burdaSourcePart.verseEntries.filter(v=>v.verse>=21&&v.verse<=30).map(v=>v.verse), [21,22,23,24,25,26,27,28,29,30]);
const muhammadiyyaFrench = await readFile(new URL('../src/asset/frenchTranslations.ts', import.meta.url), 'utf8');
assert.ok(muhammadiyyaFrench.includes('nous professons notre foi'), 'Al-Muhammadiyya verse 8 must not translate نَدِينُ بِهِ as worship');
const muhammadiyyaPart = burdaSourceRegister.books.find(b=>b.id==='burda').parts.find(p=>p.id==='al-muhammadiyya');
assert.equal(muhammadiyyaPart.verseEntries.find(v=>v.verse===8).sourcePdfPage, 82);
assert.ok(burdaSourcePart.verseEntries.filter(v=>v.verse>=21&&v.verse<=30).every(v=>v.validation==='arabic_visual_check_complete_french_editorial_review_pending' && v.integration==='reader_original_french'));

console.log('OK — catalogue et sources manquantes');
const jawshan = register.books.find(book => book.id === 'jawshan');
assert.equal(jawshan.pages, 566);
assert.equal(jawshan.arabic, 'pages_6_to_116_excerpt_candidates_with_gaps');
assert.equal(jawshan.validation, 'excerpt_only_not_full_page_validation');
const arabic = await readFile(new URL('../src/asset/arabicTranscriptions.ts', import.meta.url), 'utf8');
const french = await readFile(new URL('../src/asset/frenchTranslations.ts', import.meta.url), 'utf8');
const expected = [
 [6,'اللَّهُمَّ إِنِّي أَسْأَلُكَ بِاسْمِكَ يَا اللَّهُ','Ô Allah, je T’implore'],
 [7,'يَا رَحْمَٰنُ يَا رَحِيمُ يَا كَرِيمُ يَا مُقِيمُ','Ô Tout-Miséricordieux'],
 [8,'يَا عَظِيمُ يَا قَدِيمُ يَا عَلِيمُ يَا حَلِيمُ يَا حَكِيمُ','Ô Très-Grand'],
 [9,'سُبْحَانَكَ يَا لَا إِلَٰهَ إِلَّا أَنْتَ الْغَوْثَ الْغَوْثَ خَلِّصْنَا مِنَ النَّارِ يَا رَبِّ','Délivre-nous du Feu'],
 [10,'يَا سَيِّدَ السَّادَاتِ يَا مُجِيبَ الدَّعَوَاتِ','Maître des maîtres'],
 [11,'يَا رَافِعَ الدَّرَجَاتِ يَا وَلِيَّ الْحَسَنَاتِ','élève les degrés'],
 [12,'يَا غَافِرَ الْخَطِيئَاتِ يَا مُعْطِيَ الْمَسْأَلَاتِ','Pardonneur des fautes'],
 [13,'يَا قَابِلَ التَّوْبَاتِ يَا سَامِعَ الْأَصْوَاتِ','accueille le repentir'],
 [14,'يَا عَالِمَ الْخَفِيَّاتِ يَا دَافِعَ الْبَلِيَّاتِ','repousse les calamités'],
 [15,'سُبْحَانَكَ يَا لَا إِلَٰهَ إِلَّا أَنْتَ الْغَوْثَ الْغَوْثَ خَلِّصْنَا مِنَ النَّارِ يَا رَبِّ','Délivre-nous du Feu'],
 [16,'يَا خَيْرَ الْغَافِرِينَ يَا خَيْرَ الْفَاتِحِينَ','meilleur de ceux qui ouvrent les voies'],
 [17,'يَا خَيْرَ النَّاصِرِينَ يَا خَيْرَ الْحَاكِمِينَ','meilleur des secoureurs'],
 [18,'يَا خَيْرَ الرَّازِقِينَ يَا خَيْرَ الْوَارِثِينَ','meilleur des dispensateurs'],
 [19,'يَا خَيْرَ الْحَامِدِينَ يَا خَيْرَ الذَّاكِرِينَ','meilleur de ceux qui Te louent'],
 [20,'يَا خَيْرَ الْمُنْزِلِينَ يَا خَيْرَ الْمُحْسِنِينَ','meilleur des bienfaiteurs'],
 [21,'سُبْحَانَكَ يَا لَا إِلَٰهَ إِلَّا أَنْتَ الْغَوْثَ الْغَوْثَ خَلِّصْنَا مِنَ النَّارِ يَا رَبِّ','Délivre-nous du Feu'],
 [22,'يَا مَنْ لَهُ الْعِزَّةُ وَالْجَمَالُ يَا مَنْ لَهُ الْقُدْرَةُ وَالْكَمَالُ','la puissance et la beauté'],
 [23,'يَا مَنْ لَهُ الْمُلْكُ وَالْجَلَالُ يَا مَنْ هُوَ الْكَبِيرُ الْمُتَعَالُ','souveraineté et la majesté'],
 [24,'يَا مُنْشِئَ السَّحَابِ الثِّقَالِ يَا مَنْ هُوَ شَدِيدُ الْمِحَالِ','Créateur des nuages chargés'],
 [25,'يَا مَنْ هُوَ سَرِيعُ الْحِسَابِ يَا مَنْ هُوَ شَدِيدُ الْعِقَابِ','prompt dans le compte'],
 [26,'يَا مَنْ عِنْدَهُ حُسْنُ الثَّوَابِ يَا مَنْ عِنْدَهُ أُمُّ الْكِتَابِ','Mère du Livre'],
 [27,'سُبْحَانَكَ يَا لَا إِلَٰهَ إِلَّا أَنْتَ الْغَوْثَ الْغَوْثَ خَلِّصْنَا مِنَ النَّارِ يَا رَبِّ','Délivre-nous du Feu'],
 [28,'اللَّهُمَّ إِنِّي أَسْأَلُكَ بِاسْمِكَ يَا حَنَّانُ يَا مَنَّانُ','Plein de tendresse'],
 [29,'يَا دَيَّانُ يَا بُرْهَانُ يَا سُلْطَانُ يَا رِضْوَانُ','Preuve éclatante'],
 [30,'يَا غُفْرَانُ يَا سُبْحَانُ يَا مُسْتَعَانُ يَا ذَا الْمَنِّ وَالْبَيَانِ','claire expression'],
 [31,'سُبْحَانَكَ يَا لَا إِلَٰهَ إِلَّا أَنْتَ الْغَوْثَ الْغَوْثَ خَلِّصْنَا مِنَ النَّارِ يَا رَبِّ','Délivre-nous du Feu'],
 [32,'يَا مَنْ تَوَاضَعَ كُلُّ شَيْءٍ لِعَظَمَتِهِ يَا مَنْ اسْتَسْلَمَ كُلُّ شَيْءٍ لِقُدْرَتِهِ','grandeur de qui toute chose'],
 [33,'يَا مَنْ ذَلَّ كُلُّ شَيْءٍ لِعِزَّتِهِ يَا مَنْ خَضَعَ كُلُّ شَيْءٍ لِهَيْبَتِهِ','majesté redoutable'],
 [34,'يَا مَنْ انْقَادَ كُلُّ شَيْءٍ مِنْ خَشْيَتِهِ','crainte de qui toute chose'],
 [35,'يَا مَنْ تَشَقَّقَتِ الْجِبَالُ مِنْ مَخَافَتِهِ','crainte fait se fendre les montagnes'],
 [36,'يَا مَنْ قَامَتِ السَّمَاوَاتُ بِأَمْرِهِ يَا مَنْ اسْتَقَرَّتِ الْأَرَضُونَ بِإِذْنِهِ','par la permission duquel les terres se sont établies'],
 [37,'يَا مَنْ يُسَبِّحُ الرَّعْدُ بِحَمْدِهِ يَا مَنْ لَا يَعْتَدِي عَلَى أَهْلِ مَمْلَكَتِهِ','tonnerre glorifie par sa louange'],
 [38,'سُبْحَانَكَ يَا لَا إِلَٰهَ إِلَّا أَنْتَ الْغَوْثَ الْغَوْثَ خَلِّصْنَا مِنَ النَّارِ يَا رَبِّ','Délivre-nous du Feu'],
 [39,'يَا غَافِرَ الْخَطَايَا يَا كَاشِفَ الْبَلَايَا','dissipe les calamités'],
 [40,'يَا مُنْتَهَى الرَّجَايَا يَا مُجْزِلَ الْعَطَايَا','prodigue les dons']
];
for (const [page, ar, fr] of expected) {
 assert.ok(arabic.includes(ar), 'Arabic transcription missing on PDF page '+page);
 assert.ok(french.includes(fr), 'French translation missing on PDF page '+page);
}
console.log('OK — Jawshan pages 6–40 : arabe et français');
const pages = JSON.parse(await readFile(new URL('../src/asset/sourcePageRegister.json', import.meta.url), 'utf8')).books.find(b=>b.id==='jawshan').pages;
assert.deepEqual(pages.filter(p=>p.pdfPage>=6&&p.pdfPage<=40).map(p=>p.pdfPage),[6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40]);
assert.ok(pages.filter(p=>p.pdfPage>=15&&p.pdfPage<=22).every(p=>p.validation==='validated_excerpt_only'&&p.comparison==='visual_compared'&&p.integration==='reader_arabic_and_french'));
assert.ok(pages.filter(p=>p.pdfPage>=6&&p.pdfPage<=10).every(p=>p.validation==='validated_excerpt_only'&&p.comparison==='visual_compared'));
assert.ok(pages.filter(p=>p.pdfPage>=11&&p.pdfPage<=14).every(p=>p.validation==='partial_only'&&p.comparison==='source_text_checked_visual_review_required'));
console.log('OK — registre page par page, statuts partiels explicites');

const corpus = await readFile(new URL('../src/corpus.ts', import.meta.url), 'utf8');
assert.match(corpus, /id: 'burda'.*?pages: 161/s);
const burdaArabic = [
 'أَمِنْ تَذَكُّرِ جِيرَانٍ بِذِي سَلَمِ مَزَجْتَ دَمْعاً جَرَى مِنْ مُقْلَةٍ بِدَمِ',
 'أَمْ هَبَّتِ الرِّيحُ مِنْ تِلْقَاءِ كَاظِمَةٍ وَأَوْمَضَ البَرْقُ فِي الظَّلْمَاءِ مِنْ إِضَمِ',
 'فَمَا لِعَيْنَيْكَ إِنْ قُلْتَ اكْفُفَا هَمَتَا وَمَا لِقَلْبِكَ إِنْ قُلْتَ اسْتَفِقْ يَهِمِ',
 'أَيَحْسَبُ الصَّبُّ أَنَّ الحُبَّ مُنْكَتِمُ مَا بَيْنَ مُنْسَجِمٍ مِنْهُ وَمُضْطَرِمِ',
 'لَوْلَا الهَوَى لَمْ تُرِقْ دَمْعاً عَلَى طَلَلٍ وَلَا أَرِقْتَ لِذِكْرِ البَانِ وَالعَلَمِ'
];
const burdaFrench = [
 'voisins de Dhū Salam',
 'vent a-t-il soufflé du côté de Kāẓima',
 'Qu’ont donc tes deux yeux',
 'L’amoureux pense-t-il',
 'Sans l’amour'
];
for (let i=0;i<5;i++) {
 assert.ok(normalizeArabicForComparison(arabic).includes(normalizeArabicForComparison(burdaArabic[i])), 'Al-Burda Arabic verse '+(i+1)+' missing');
 assert.ok(french.includes(burdaFrench[i]), 'Al-Burda French verse '+(i+1)+' missing');
}
const status = JSON.parse(await readFile(new URL('../src/asset/bookIntegrationStatus.json', import.meta.url), 'utf8'));
const burdaPart = status.books.find(b=>b.id==='burda').parts.find(p=>p.id==='al-burda');
assert.equal(burdaPart.arabic, 'vers_1_to_40_transcribed_candidate');
assert.equal(burdaPart.french, 'vers_1_to_40_working_translation');
console.log('OK — Al-Burda vers 1–20 présents en arabe/français, statut candidat explicite');

for (const [page, ar, fr] of [
 [41,'يَا وَاهِبَ الْهَدَايَا يَا رَازِقَ الْبَرَايَا','Donateur des présents'],
 [42,'يَا قَاضِيَ الْمَنَايَا يَا سَامِعَ الشَّكَايَا','entend les plaintes']
]) {
 assert.ok(arabic.includes(ar), 'Jawshan Arabic page '+page+' missing');
 assert.ok(french.includes(fr), 'Jawshan French page '+page+' missing');
}
for (const page of [41,42]) {
 const entry = sourceRegister.books.find(b=>b.id==='jawshan').pages.find(p=>p.pdfPage===page);
 assert.equal(entry.comparison, 'visual_compared');
 assert.equal(entry.validation, 'validated_excerpt_only');
 assert.equal(entry.integration, 'reader_arabic_and_french');
}
console.log('OK — Jawshan pages 41–42, extraits visuellement comparés et intégrés');



// Pages 43–46: Arabic transcription, French translation and image comparison are aligned.
const arabicCorpus = await readFile(new URL('../src/asset/arabicTranscriptions.ts', import.meta.url), 'utf8');
const frenchCorpus = await readFile(new URL('../src/asset/frenchTranslations.ts', import.meta.url), 'utf8');
const expectedJawshan = {
  43: ['يَا بَاعِثَ الْبَرَايَا يَا مُطْلِقَ الْأُسَارَى', 'Ô Celui qui ressuscite les créatures, ô Celui qui libère les captifs.'],
  44: ['سُبْحَانَكَ يَا لَا إِلَٰهَ إِلَّا أَنْتَ الْغَوْثَ الْغَوْثَ خَلِّصْنَا مِنَ النَّارِ يَا رَبِّ', 'Gloire à Toi ! Il n’est de divinité que Toi. Le secours, le secours ! Délivre-nous du Feu, Seigneur.'],
  45: ['يَا ذَا الْحَمْدِ وَالثَّنَاءِ يَا ذَا الْفَخْرِ وَالْبَهَاءِ', 'Ô Détenteur de la louange et des éloges, ô Détenteur de la fierté et de la splendeur.'],
  46: ['يَا ذَا الْمَجْدِ وَالسَّنَاءِ يَا ذَا الْعَهْدِ وَالْوَفَاءِ', 'Ô Détenteur de la majesté et de l’éclat, ô Détenteur de l’engagement et de la fidélité.']
};
for (const [page, [arabic, french]] of Object.entries(expectedJawshan)) {
 const entry = sourceRegister.books.find(b=>b.id==='jawshan').pages.find(p=>p.pdfPage===Number(page));
 assert.equal(entry.arabic, 'transcribed_excerpt');
 assert.equal(entry.french, 'translated_excerpt');
 assert.equal(entry.comparison, 'visual_compared');
 assert.equal(entry.validation, 'validated_excerpt_only');
 assert.equal(entry.integration, 'reader_arabic_and_french');
 assert.ok(arabicCorpus.includes(arabic), `Missing Arabic transcription for Jawshan page ${page}`);
 assert.ok(frenchCorpus.includes(french), `Missing French translation for Jawshan page ${page}`);
}
console.log('OK — Jawshan pages 43–46: source-image comparison, Arabic, French and register aligned');

const pageRegisterAudit = JSON.parse(await readFile(new URL('../src/asset/sourcePageRegister.json', import.meta.url), 'utf8'));
const burdaPartAudit = pageRegisterAudit.books.find(b=>b.id==='burda').parts.find(p=>p.id==='al-burda');
assert.equal(burdaPartAudit.frenchStatus, 'verses_1_to_40_working_translation');
assert.equal(burdaPartAudit.integration, 'reader_original_french_verses_1_to_40');
assert.equal(burdaPartAudit.verseEntries.length, 40);
console.log('OK — Al-Burda verses 1–40 source and integration statuses are traceable');

const arabicAsset = await readFile(new URL('../src/asset/arabicTranscriptions.ts', import.meta.url), 'utf8');
const arabicCompiled = ts.transpile(arabicAsset, { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, strict: true });
const arabicExports = {};
vm.runInNewContext(arabicCompiled, { exports: arabicExports, module: { exports: arabicExports } });
assert.equal(arabicExports.getArabicTranscription('burda', 5)?.length > 0, true);
assert.equal(arabicExports.getArabicTranscription('jawshan', 46)?.length > 0, true);
assert.equal(arabicExports.getArabicTranscription('ajnass', 1), undefined);
assert.ok(arabicExports.getArabicTranscription('ajnass', 5)?.includes('⟦عاردا؟⟧'));
assert.ok(arabicExports.getArabicTranscription('ajnass', 6)?.includes('⟦ميططرون؟⟧'));

// Jawshan PDF pages 49–50: Arabic, French and page-level visual evidence stay aligned.
for (const [page, arabic, french] of [
 [49, 'يَا ذَا الْجُودِ وَالسَّخَاءِ يَا ذَا الْآلَاءِ وَالنَّعْمَاءِ', 'Ô Détenteur de la générosité et de la libéralité, ô Détenteur des bienfaits et des faveurs.'],
 [50, 'سُبْحَانَكَ يَا لَا إِلَٰهَ إِلَّا أَنْتَ الْغَوْثَ الْغَوْثَ خَلِّصْنَا مِنَ النَّارِ يَا رَبِّ', 'Gloire à Toi ! Nulle divinité hormis Toi. Le secours, le secours ! Préserve-nous du Feu, Seigneur.']
]) {
 const entry = sourceRegister.books.find(b=>b.id==='jawshan').pages.find(p=>p.pdfPage===page);
 assert.equal(entry.arabic, 'transcribed_excerpt'); assert.equal(entry.french, 'translated_excerpt');
 assert.equal(entry.comparison, 'visual_compared'); assert.equal(entry.validation, 'validated_excerpt_only');
 assert.equal(entry.integration, 'reader_arabic_and_french');
 assert.ok(arabicCorpus.includes(arabic), 'Missing Arabic page '+page);
 assert.ok(frenchCorpus.includes(french), 'Missing French page '+page);
}
assert.ok(arabicExports.getArabicTranscription('jawshan', 49)?.length > 0);
assert.ok(arabicExports.getArabicTranscription('jawshan', 50)?.length > 0);
console.log('OK — Jawshan pages 49–50, Arabic/French/register alignment');

// Jawshan PDF pages 55–56: Arabic transcription and French translation from the original scans.
for (const [page, ar, fr] of [
 [55, 'يَا صَانِعَ كُلِّ مَصْنُوعٍ يَا خَالِقَ كُلِّ مَخْلُوقٍ', 'Ô Artisan de toute chose façonnée, ô Créateur de toute créature.'],
 [56, 'يَا رَازِقَ كُلِّ مَرْزُوقٍ يَا مَالِكَ كُلِّ مَمْلُوكٍ', 'Ô Pourvoyeur de tout être pourvu, ô Maître de tout ce qui est possédé.']
]) {
 assert.ok(arabic.includes(ar), 'Missing Jawshan Arabic PDF page '+page);
 assert.ok(french.includes(fr), 'Missing Jawshan French PDF page '+page);
 const entry = sourceRegister.books.find(b=>b.id==='jawshan').pages.find(p=>p.pdfPage===page);
 assert.equal(entry.comparison, 'visual_compared');
 assert.equal(entry.validation, 'validated_excerpt_only');
 assert.equal(entry.integration, 'reader_arabic_and_french');
}
console.log('OK — Jawshan pages 55–56: Arabic, French and visual register aligned');

// Jawshan PDF pages 57–58: Arabic and French checked against original page images.
for (const [page, ar, fr] of [
 [57, 'يَا كَاشِفَ كُلِّ مَكْرُوبٍ يَا فَارِجَ كُلِّ مَهْمُومٍ', 'Ô Celui qui dissipe toute détresse, ô Celui qui soulage tout affligé.'],
 [58, 'يَا رَاحِمَ كُلِّ مَرْحُومٍ يَا نَاصِرَ كُلِّ مَخْذُولٍ', 'Ô Miséricordieux envers tout être qui reçoit Ta miséricorde, ô Secoureur de tout être abandonné.']
]) {
 assert.ok(arabic.includes(ar), 'Missing Jawshan Arabic PDF page '+page);
 assert.ok(french.includes(fr), 'Missing Jawshan French PDF page '+page);
 const entry = sourceRegister.books.find(b=>b.id==='jawshan').pages.find(p=>p.pdfPage===page);
 assert.equal(entry.comparison, 'visual_compared');
 assert.equal(entry.validation, 'validated_excerpt_only');
 assert.equal(entry.integration, 'reader_arabic_and_french');
}
console.log('OK — Jawshan pages 57–58: Arabic, French and visual register aligned');

// Latest Jawshan excerpts: pages 87–102 are page-mapped, bilingual and explicitly partial.
for (const page of [87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102]) {
 const sourceEntry = sourceRegister.books.find(b=>b.id==='jawshan').pages.find(p=>p.pdfPage===page);
 assert.ok(sourceEntry, 'Missing Jawshan source-page entry '+page);
 assert.ok(arabicCorpus.includes('    '+page+':'), 'Missing Jawshan Arabic data key '+page);
 assert.ok(frenchCorpus.includes('    '+page+':'), 'Missing Jawshan French data key '+page);
 assert.equal(sourceEntry.integration, 'reader_arabic_and_french');
}
assert.equal(sourceRegister.books.find(b=>b.id==='jawshan').pages.find(p=>p.pdfPage===96).validation, 'pending_second_read');
console.log('OK — Jawshan pages 87–102: source mapping, bilingual data and uncertainty status');

// Al-Mudariyya and Al-Muhammadiyya: full source verse counts and working French translations.
for (const [id,count] of [['al-mudariyya',41],['al-muhammadiyya',16]]) {
 const arPart = arabicExports.getArabicTranscription(id, count);
 assert.ok(arPart, 'Missing final Arabic verse for '+id);
 const partStatus = register.books.find(b=>b.id==='burda').parts.find(p=>p.id===id);
 assert.equal(partStatus.integration, 'reader_verses_1_to_'+count);
 assert.equal(partStatus.validation, 'not_validated');
}
const qasidaCatalogue = await readFile(new URL('../src/corpus.ts', import.meta.url), 'utf8');
assert.ok(qasidaCatalogue.includes("id: 'al-mudariyya'"));
assert.ok(qasidaCatalogue.includes("id: 'al-muhammadiyya'"));
console.log('OK — Al-Mudariyya 41 vers et Al-Muhammadiyya 16 vers, arabe/français en lecteur');

// Al-Burda verses 11–20: source paragraph mapping and working French entries.
for (let verse=11; verse<=20; verse++) {
 assert.ok(arabic.includes('    '+verse+':'), 'Missing Al-Burda Arabic verse '+verse);
 assert.ok(french.includes('    '+verse+':'), 'Missing Al-Burda French verse '+verse);
 assert.ok(pageRegisterAudit.books.find(b=>b.id==='burda').parts.find(p=>p.id==='al-burda').verseEntries.some(v=>v.verse===verse && v.sourceParagraph===verse+16));
}
console.log('OK — Al-Burda verses 11–20: Arabic, French and paragraph mapping');


 // Al-Burda verses 41–75: both language dictionaries must expose all canonical keys; source-label offsets are checked below.
 const burdaArabicSource = await readFile(new URL('../src/asset/arabicTranscriptions.ts', import.meta.url), 'utf8');
 const burdaFrenchSource = await readFile(new URL('../src/asset/frenchTranslations.ts', import.meta.url), 'utf8');
 for (const verse of Array.from({ length: 55 }, (_, index) => index + 41)) {
   assert.match(burdaArabicSource, new RegExp('\\n\\s*' + verse + ':'));
   assert.match(burdaFrenchSource, new RegExp('\\n\\s*' + verse + ':'));
 }
 assert.match(burdaArabicSource, /41: 'فَهْوَ الَّذِي تَمَّ مَعْنَاهُ/);
 assert.match(burdaFrenchSource, /50: "Comment les hommes pourraient-ils saisir sa réalité/);

assert.match(burdaArabicSource, /51: 'فَمَبْلَغُ الْعِلْمِ/);
assert.match(burdaArabicSource, /66: 'عَمُوا وَصَمُّوا/);
assert.match(burdaFrenchSource, /75: 'Je jure par la lune fendue/);
assert.match(burdaArabicSource, /76: 'وَمَا حَوَى الْغَارُ/);
assert.match(burdaArabicSource, /85: 'كَمْ أَبْرَأَتْ وَصَبًا/);
assert.match(burdaFrenchSource, /85: 'Combien de malades/);
assert.ok(pageRegisterAudit.books.find(b => b.id === 'burda').parts.find(p => p.id === 'al-burda').verseEntries.some(v => v.verse === 85 && v.sourceParagraph === 102 && v.sourceDocxLabel === 86));
assert.ok(pageRegisterAudit.books.find(b => b.id === 'burda').parts.find(p => p.id === 'al-burda').verseEntries.some(v => v.verse === 66 && v.sourceParagraph === 83 && v.sourceDocxLabel === 67));
assert.ok(pageRegisterAudit.books.find(b => b.id === 'burda').parts.find(p => p.id === 'al-burda').verseEntries.some(v => v.verse === 75 && v.sourceParagraph === 92 && v.sourceDocxLabel === 76));

// Al-Burda verses 86–95: source-page mapping and both reader languages.
assert.match(burdaArabicSource, /86: 'وَأَحْيَتِ السَّنَةَ/);
assert.match(burdaArabicSource, /95: 'مَا حُورِبَتْ قَطُّ/);
assert.match(burdaFrenchSource, /95: 'Chaque fois qu’on les a combattus/);
assert.ok(pageRegisterAudit.books.find(b => b.id === 'burda').parts.find(p => p.id === 'al-burda').verseEntries.some(v => v.verse === 95 && v.sourceParagraph === 112 && v.sourceDocxLabel === 96));
