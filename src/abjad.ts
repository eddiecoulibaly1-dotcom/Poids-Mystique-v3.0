export type ElementName = 'Feu' | 'Terre' | 'Air' | 'Eau';
export type Tradition = 'maghrebi' | 'oriental';
export type Method = 'kabir' | 'wusta' | 'saghir' | 'lafzi';
const ORDERS: Record<Tradition, string> = {
  maghrebi: 'ابجدهوزحطيكلمنصعفضقرستثخذظغش',
  oriental: 'ابجدهوزحطيكلمنسعفصقرشتثخذضظغ'
};
const WEIGHTS = [1,2,3,4,5,6,7,8,9,10,20,30,40,50,60,70,80,90,100,200,300,400,500,600,700,800,900,1000];
function table(order: Tradition): Record<string, number> {
  return Object.fromEntries(Array.from(ORDERS[order], (letter,i) => [letter,WEIGHTS[i]]));
}
export const ABJAD_MAGHREBI = Object.freeze(table('maghrebi'));
export const ABJAD_ORIENTAL = Object.freeze(table('oriental'));
export const ELEMENT_OF: Record<string, ElementName> = {
  'ا':'Feu','ه':'Feu','ط':'Feu','م':'Feu','ف':'Feu','س':'Feu','ذ':'Feu',
  'ب':'Terre','و':'Terre','ي':'Terre','ن':'Terre','ض':'Terre','ت':'Terre','ظ':'Terre',
  'ج':'Air','ز':'Air','ك':'Air','ص':'Air','ق':'Air','ث':'Air','غ':'Air',
  'د':'Eau','ح':'Eau','ل':'Eau','ع':'Eau','ر':'Eau','خ':'Eau','ش':'Eau'
};
export const ELEMENT_ICONS: Record<ElementName,string> = { Feu:'🔥', Terre:'🌱', Air:'💨', Eau:'💧' };
// Convention phonétique explicite : graphies pédagogiques sans hamza finale.
const NAMES: Record<string,string> = {
  ا:'الف',ب:'با',ج:'جيم',د:'دال',ه:'ها',و:'واو',ز:'زاي',ح:'حا',ط:'طا',
  ي:'يا',ك:'كاف',ل:'لام',م:'ميم',ن:'نون',س:'سين',ع:'عين',ف:'فا',ص:'صاد',
  ق:'قاف',ر:'را',ش:'شين',ت:'تا',ث:'ثا',خ:'خا',ذ:'ذال',ض:'ضاد',ظ:'ظا',غ:'غين'
};
export type NormalizationSettings = {
  removeHarakat:boolean; alifVariantsToAlif:boolean; taMarbutaToHa:boolean;
  alifMaqsuraToYa:boolean; countShaddaAsDouble:boolean;
};
export const DEFAULT_NORMALIZATION: NormalizationSettings = {
  removeHarakat:true,alifVariantsToAlif:true,taMarbutaToHa:false,
  alifMaqsuraToYa:false,countShaddaAsDouble:false
};
const HARAKAT = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/u;
const SHADDA = '\u0651';
function mapLetter(ch:string, settings:NormalizationSettings):string {
  if(settings.alifVariantsToAlif && 'إأآٱ'.includes(ch)) return 'ا';
  if(settings.taMarbutaToHa && ch==='ة') return 'ه';
  if(settings.alifMaqsuraToYa && ch==='ى') return 'ي';
  return ch;
}
export function normalizeArabic(text:string,settings:NormalizationSettings=DEFAULT_NORMALIZATION):string {
  return Array.from(text.normalize('NFC'), c => settings.removeHarakat && HARAKAT.test(c) ? '' : mapLetter(c,settings)).join('');
}
export type LetterCount = {letter:string;value:number;element:ElementName};
export type AbjadResult = {original:string;normalized:string;total:number;reduction:number;reductionSteps:number[];
  byElement:Record<ElementName,number>;letters:LetterCount[];ignored:string[];shaddaCount:number};
export type ExpertResult = AbjadResult & {tradition:Tradition;method:Method;convention:string;unmapped:string[]};
export function reduceNumber(value:number):{value:number;steps:number[]} {
  if(!Number.isSafeInteger(value)||value<0) throw new RangeError('La réduction exige un entier positif ou nul, représentable exactement.');
  const steps=[value];let current=value;
  while(current>=10){current=String(current).split('').reduce((s,d)=>s+Number(d),0);steps.push(current);}
  return {value:current,steps};
}
export function calculateExpert(text:string,tradition:Tradition='maghrebi',method:Method='kabir',settings:NormalizationSettings=DEFAULT_NORMALIZATION):ExpertResult {
  if(!Object.prototype.hasOwnProperty.call(ORDERS,tradition)) throw new RangeError('Tradition inconnue.');
  if(!['kabir','wusta','saghir','lafzi'].includes(method)) throw new RangeError('Méthode inconnue.');
  const weights=tradition==='maghrebi'?ABJAD_MAGHREBI:ABJAD_ORIENTAL;
  const order=ORDERS[tradition];
  const letterValue=(ch:string):number=>{
    if(method==='wusta')return order.indexOf(ch)+1;
    if(method==='saghir')return (weights[ch]-1)%9+1;
    if(method==='lafzi')return Array.from(NAMES[ch]).reduce((s,c)=>s+weights[c],0);
    return weights[ch];
  };
  const byElement:Record<ElementName,number>={Feu:0,Terre:0,Air:0,Eau:0};
  const letters:LetterCount[]=[];const ignored:string[]=[];const normalizedParts:string[]=[];
  let total=0,shaddaCount=0;let previous:LetterCount|undefined;let doubled=false;
  for(const raw of text.normalize('NFC')){
    if(raw===SHADDA){
      if(settings.countShaddaAsDouble && previous && !doubled){
        const v=letterValue(previous.letter);previous.value+=v;byElement[previous.element]+=v;total+=v;shaddaCount++;doubled=true;
      }
      continue;
    }
    if(HARAKAT.test(raw)){if(!settings.removeHarakat)normalizedParts.push(raw);continue;}
    const ch=mapLetter(raw,settings);normalizedParts.push(ch);
    if(Object.prototype.hasOwnProperty.call(weights,ch)){
      const value=letterValue(ch);const element=ELEMENT_OF[ch];
      previous={letter:ch,value,element};letters.push(previous);total+=value;byElement[element]+=value;doubled=false;
    }else{
      if(!/\s/u.test(ch))ignored.push(ch);
      previous=undefined;doubled=false;
    }
  }
  const reduction=reduceNumber(total);
  return {original:text,normalized:normalizedParts.join(''),total,reduction:reduction.value,reductionSteps:reduction.steps,
    byElement,letters,ignored,shaddaCount,tradition,method,convention:method==='lafzi'?'noms-de-lettres-v1-sans-hamza-finale':'abjad-v1',unmapped:[...new Set(ignored)]};
}
export function calculateAbjad(text:string,settings:NormalizationSettings=DEFAULT_NORMALIZATION):AbjadResult {
  const {tradition,method,convention,unmapped,...result}=calculateExpert(text,'maghrebi','kabir',settings);return result;
}
export function classifySolarLunar(text:string,settings:NormalizationSettings=DEFAULT_NORMALIZATION) {
  const solar='تثدذرزسشصضطظلن';
  const result=calculateExpert(text,'maghrebi','kabir',settings);
  return {solar:result.letters.filter(x=>solar.includes(x.letter)),lunar:result.letters.filter(x=>!solar.includes(x.letter)),unmapped:result.unmapped};
}
