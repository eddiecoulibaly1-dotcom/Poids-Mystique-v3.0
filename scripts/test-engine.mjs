import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const ABJAD = {ا:1,ب:2,ج:3,د:4,ه:5,و:6,ز:7,ح:8,ط:9,ي:10,ك:20,ل:30,م:40,ن:50,ص:60,ع:70,ف:80,ض:90,ق:100,ر:200,س:300,ت:400,ث:500,خ:600,ذ:700,ظ:800,غ:900,ش:1000};
const ELEMENT = {ا:'Feu',ه:'Feu',ط:'Feu',م:'Feu',ف:'Feu',س:'Feu',ذ:'Feu',ب:'Terre',و:'Terre',ي:'Terre',ن:'Terre',ض:'Terre',ت:'Terre',ظ:'Terre',ج:'Air',ز:'Air',ك:'Air',ص:'Air',ق:'Air',ث:'Air',غ:'Air',د:'Eau',ح:'Eau',ل:'Eau',ع:'Eau',ر:'Eau',خ:'Eau',ش:'Eau'};
const HARAKAT = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g;
function normalize(text, {removeHarakat=true, alifVariantsToAlif=true, taMarbutaToHa=false, alifMaqsuraToYa=false}={}) {
 let out=text.normalize('NFC');
 if(removeHarakat) out=out.replace(HARAKAT,'');
 if(alifVariantsToAlif) out=out.replace(/[إأآٱ]/g,'ا');
 if(taMarbutaToHa) out=out.replace(/ة/g,'ه');
 if(alifMaqsuraToYa) out=out.replace(/ى/g,'ي');
 return out;
}
function calc(text,{countShaddaAsDouble=false,...opts}={}) {
 const marker='\uE000';
 const marked=normalize(text.normalize('NFC').replace(/\u0651/g,countShaddaAsDouble?marker:''),opts);
 const letters=[]; let total=0; const by={Feu:0,Terre:0,Air:0,Eau:0}; let previous;
 for(const ch of marked) {
  if(ch===marker) { if(countShaddaAsDouble&&previous){total+=ABJAD[previous];by[ELEMENT[previous]]+=ABJAD[previous];letters.push(previous);} continue; }
  if(ABJAD[ch]!==undefined){letters.push(ch);total+=ABJAD[ch];by[ELEMENT[ch]]+=ABJAD[ch];previous=ch;}
  else if(!/\s/.test(ch)&&!HARAKAT.test(ch)){HARAKAT.lastIndex=0;previous=undefined;} else HARAKAT.lastIndex=0;
 }
 let n=total; while(n>=10)n=String(n).split('').reduce((s,d)=>s+Number(d),0);
 return {total,by,normalized:marked.replaceAll(marker,''),reduction:n,letters};
}

// Valeur de référence convenue : محمد = 92, Feu = 80, Eau = 12.
const reference=calc('محمد');
assert.equal(reference.total,92);
assert.equal(reference.by.Feu,80);
assert.equal(reference.by.Eau,12);
assert.equal(reference.by.Terre,0);
assert.equal(reference.by.Air,0);
assert.equal(reference.reduction,2);

// Shadda : option désactivée par défaut, puis doublement explicite de la lettre précédente.
assert.equal(calc('بّ').total,2);
assert.equal(calc('بّ',{countShaddaAsDouble:true}).total,4);
assert.equal(calc('بَّ',{countShaddaAsDouble:true}).total,4);

// Normalisation : alif variantes normalisées; ة et ى restent distinctes par défaut.
assert.equal(calc('أ').normalized,'ا');
assert.equal(calc('ة').total,0);
assert.equal(calc('ى').total,0);
assert.equal(calc('ة',{taMarbutaToHa:true}).total,5);
assert.equal(calc('ى',{alifMaqsuraToYa:true}).total,10);
assert.equal(calc('مُحَمَّد').total,92);

// Les signes non comptabilisés ne doivent pas créer de valeur.
assert.equal(calc('محمد!').total,92);

const expectedValues = {ا:1,ب:2,ج:3,د:4,ه:5,و:6,ز:7,ح:8,ط:9,ي:10,ك:20,ل:30,م:40,ن:50,ص:60,ع:70,ف:80,ض:90,ق:100,ر:200,س:300,ت:400,ث:500,خ:600,ذ:700,ظ:800,غ:900,ش:1000};
assert.deepEqual(ABJAD, expectedValues);
const allLetters = calc(Object.keys(ABJAD).join(''));
assert.equal(allLetters.total, Object.values(ABJAD).reduce((a,b)=>a+b,0));
assert.equal(Object.values(allLetters.by).reduce((a,b)=>a+b,0), allLetters.total);

console.log('OK — contrôles Abjad : 28 valeurs, répartition élémentaire, shadda, normalisation et réduction.');


// Al-Burda / al-Bajuri commentary note 52: secondary continuation, canonical verses 53–54.
const bajuriNote52Module = await readFile(new URL('../src/asset/bajuriCommentary052.ts', import.meta.url), 'utf8');
const bajuriNote52Register = JSON.parse(await readFile(new URL('../docs/corpus/register/al-bajuri-commentary-note-052-status.json', import.meta.url), 'utf8'));
const appForBajuriNote52 = await readFile(new URL('../App.tsx', import.meta.url), 'utf8');
assert.ok(bajuriNote52Module.includes('associatedVerses: [53, 54]'));
assert.ok(bajuriNote52Module.includes('فَإِنَّهُ شَمْسُ فَضْلٍ'));
assert.ok(bajuriNote52Module.includes('حتى إذا طلعت في الأفق'));
assert.ok(bajuriNote52Module.includes('Continuation attribuée à al-Bājūrī'));
assert.deepEqual(bajuriNote52Register.notes[0].associatedVerses, [53,54]);
assert.equal(bajuriNote52Register.notes[0].validation, 'pending_primary_pdf_facsimile_and_independent_review');
assert.ok(appForBajuriNote52.includes('vers 53–54 du poème'));
console.log('OK — al-Bajuri note 52 continuation, verse mapping, French reader and register');


// Al-Mudariyya: separate 44-couplet witness must not collide with canonical 41-verse keys.
const mudariyya44Module = await readFile(new URL('../src/asset/mudariyyaRecension44.ts', import.meta.url), 'utf8');
const mudariyya44Catalog = await readFile(new URL('../src/corpus.ts', import.meta.url), 'utf8');
const mudariyya44App = await readFile(new URL('../App.tsx', import.meta.url), 'utf8');
assert.ok(mudariyya44Module.includes('كَذَا خَدِيجَتُنَا الْكُبْرَى'));
assert.ok(mudariyya44Module.includes('وَالطَّاهِرَاتُ نِسَاءُ الْمُصْطَفَى'));
assert.ok(mudariyya44Module.includes('مَعَ الرِّضَا مِنْكَ فِي عَفْوٍ'));
assert.ok(mudariyya44Module.includes('position - 2'));
assert.ok(mudariyya44Module.includes("getArabicTranscription('mudariyya', canonical)"));
assert.ok(mudariyya44Module.includes("getFrenchTranslation('mudariyya', canonical)"));
assert.ok(mudariyya44Catalog.includes("id: 'mudariyya-witness-44'"));
assert.ok(mudariyya44App.includes('getMudariyya44Arabic(page)'));
assert.ok(mudariyya44App.includes('getMudariyya44French(page)'));
assert.ok(mudariyya44App.includes('Distique'));
console.log('OK — separate 44-couplet Mudariyya reader, Arabic additions, canonical remapping and French view');


// Al-Muhammadiyya verses 8 and 13: printed witness transcription must override degraded DOCX OCR.
const muhammadiyyaArabic = await readFile(new URL('../src/asset/arabicTranscriptions.ts', import.meta.url), 'utf8');
const muhammadiyyaFrench = await readFile(new URL('../src/asset/frenchTranslations.ts', import.meta.url), 'utf8');
const muhammadiyyaRegister = JSON.parse(await readFile(new URL('../docs/corpus/register/muhammadiyya-verses-008-013-status.json', import.meta.url), 'utf8'));
assert.ok(muhammadiyyaArabic.includes('مُحَمَّدٌ دِينُهُ حَقٌّ تَدِينُ بِهِ مُحَمَّدٌ مُجْمَلًا حَقًّا عَلَى عِلْمِ'));
assert.ok(!muhammadiyyaArabic.includes('مُحَمَّدٌ دِينُهُ حَقٌّ نَدِينُ بِهِ'));
assert.ok(muhammadiyyaArabic.includes('مُحَمَّدٌ جَارُهُ وَاللهِ لَمْ يُضَمْ'));
assert.ok(muhammadiyyaFrench.includes('Sa religion est vérité, et c’est à elle que l’on adhère'));
assert.ok(muhammadiyyaRegister.items['8'].source.includes('témoin imprimé primaire'));
assert.ok(muhammadiyyaRegister.items['13'].arabicTranscription.includes('لَمْ يُضَمْ'));
console.log('OK — Al-Muhammadiyya verse 8 primary print reading and verse 13 witness confirmation');
