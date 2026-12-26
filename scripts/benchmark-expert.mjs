import {performance} from 'node:perf_hooks';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {calculateAbjad as after} from '../src/abjad.ts';
const baseline=process.argv[2];
if(!baseline)throw new Error('Usage: node scripts/benchmark-expert.mjs /path/to/baseline/abjad.ts');
const {calculateAbjad:before}=await import(pathToFileURL(resolve(baseline)).href);
const texts=['محمد','الله','نور','شمس','صبر','بسم الله الرحمن الرحيم'];
const bench=fn=>{let sum=0;const start=performance.now();for(let i=0;i<20000;i++)sum+=fn(texts[i%texts.length]).total;return {ms:performance.now()-start,sum};};
for(let i=0;i<2;i++){bench(before);bench(after);}
const runs=[];
for(let i=0;i<5;i++){const a=bench(before),b=bench(after);if(a.sum!==b.sum)throw new Error('Sommes divergentes');runs.push({baseline:a,expert:b});}
const median=key=>runs.map(x=>x[key].ms).sort((a,b)=>a-b)[2];
console.log(JSON.stringify({iterations:20000,runs,medianMs:{baseline:median('baseline'),expert:median('expert')},node:process.version},null,2));
