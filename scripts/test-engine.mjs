import assert from 'node:assert/strict';
import {test} from 'node:test';
import {calculateAbjad, calculateExpert, classifySolarLunar, DEFAULT_NORMALIZATION, ABJAD_MAGHREBI, ABJAD_ORIENTAL, reduceNumber} from '../src/abjad.ts';
const opts={...DEFAULT_NORMALIZATION,countShaddaAsDouble:true};
const words=['محمد','الله','نور','شمس','صبر'];
const vectors={
  maghrebi:{kabir:[92,66,256,1340,262],wusta:[38,30,40,62,37],saghir:[20,12,13,8,10],lafzi:[224,259,320,1510,269]},
  oriental:{kabir:[92,66,256,400,292],wusta:[38,30,40,49,40],saghir:[20,12,13,13,13],lafzi:[224,259,320,570,299]}
};
for(const [tradition,methods] of Object.entries(vectors))
  for(const [method,expected] of Object.entries(methods))
    for(let i=0;i<words.length;i++)
      test(tradition+' '+method+' '+words[i],()=>assert.equal(calculateExpert(words[i],tradition,method).total,expected[i]));
const letters='ابجدهوزحطيكلمنصعفضقرستثخذظغش';
const values=[1,2,3,4,5,6,7,8,9,10,20,30,40,50,60,70,80,90,100,200,300,400,500,600,700,800,900,1000];
for(let i=0;i<letters.length;i++)test('maghrébin '+letters[i],()=>assert.equal(ABJAD_MAGHREBI[letters[i]],values[i]));
test('oriental permutation',()=>assert.deepEqual(Object.values(ABJAD_ORIENTAL).sort((a,b)=>a-b),values));
test('shadda simple',()=>assert.equal(calculateAbjad('بّ',opts).total,4));
test('shadda voyelle',()=>assert.equal(calculateAbjad('بَّ',opts).total,4));
test('shadda inactive',()=>assert.equal(calculateAbjad('بّ').total,2));
test('shadda répétée',()=>assert.equal(calculateAbjad('بّّ',opts).total,4));
test('pas de doublement à distance',()=>assert.equal(calculateAbjad('ب ّ',opts).total,2));
test('marqueur privé ignoré',()=>assert.equal(calculateAbjad('ب\uE000',opts).total,2));
test('espaces non ignorés',()=>assert.deepEqual(calculateAbjad('ب ب\nب').ignored,[]));
test('ponctuation explicite',()=>assert.deepEqual(calculateAbjad('ب!').ignored,['!']));
test('ta marbuta configurable',()=>assert.equal(calculateAbjad('ة',{...opts,taMarbutaToHa:true}).total,5));
test('alif maqsura configurable',()=>assert.equal(calculateAbjad('ى',{...opts,alifMaqsuraToYa:true}).total,10));
test('alif canonique',()=>assert.equal(calculateAbjad('ا\u0654').total,1));
test('normalisation et éléments',()=>{const x=calculateAbjad('مُحَمَّد');assert.equal(x.total,92);assert.deepEqual(x.byElement,{Feu:80,Terre:0,Air:0,Eau:12});});
test('unknowns',()=>assert.deepEqual(calculateExpert('ةةx').unmapped,['ة','x']));
test('somme éléments par méthode',()=>{for(const t of Object.keys(vectors))for(const m of Object.keys(vectors[t])){const r=calculateExpert(letters,t,m);assert.equal(Object.values(r.byElement).reduce((a,b)=>a+b,0),r.total);assert.equal(r.letters.reduce((a,b)=>a+b.value,0),r.total);}});
test('solaire lunaire partition 28',()=>{const r=classifySolarLunar(letters);assert.equal(r.solar.length,14);assert.equal(r.lunar.length,14);});
test('méthode inconnue',()=>assert.throws(()=>calculateExpert('ب','maghrebi','x'),RangeError));
test('tradition inconnue',()=>assert.throws(()=>calculateExpert('ب','x','kabir'),RangeError));
test('entier non sûr',()=>assert.throws(()=>reduceNumber(Number.MAX_SAFE_INTEGER+1),RangeError));
test('vide',()=>assert.equal(calculateAbjad('').total,0));
