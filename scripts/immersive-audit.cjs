const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('assets/js/immersive.js', 'utf8').replace(/start\(\);\s*$/, '');
const context = { document: {getElementById(){return {addEventListener(){}}},querySelector(){return {addEventListener(){}}},addEventListener(){}}, fetch:()=>Promise.reject(Error('offline')), console };
vm.createContext(context);
vm.runInContext(source + '\nglobalThis.audit={questions,results,calculate};', context);
const {questions,results,calculate}=context.audit;
const counts=Array(results.length).fill(0), examples=Array(results.length).fill(null), margins=Array(results.length).fill(-Infinity);
for(let n=0;n<4**questions.length;n++){let k=n, a=[];for(let i=0;i<questions.length;i++){a.push(k%4);k=Math.floor(k/4)}const r=calculate(a);counts[r]++;const scores=results.map((_,j)=>a.reduce((sum,c,i)=>sum+questions[i].options[c][1][j],0));const margin=scores[r]-Math.max(...scores.filter((_,j)=>j!==r));if(margin>margins[r]){margins[r]=margin;examples[r]=a}}
if(counts.some(n=>!n))throw Error('到達できない結果があります: '+counts);
let md='# イマーシブ体験診断 判定一覧\n\n得点はすべて加算し、最高点を採用。同点は下記の結果番号が小さい方を採用します。各質問の選択肢は A〜D の順。空欄は 0 点。\n\n';
results.forEach((r,i)=>md+=`${i+1}. ${r.name}（${r.genre}）：${counts[i]}通り。回答例 ${examples[i].map(n=>'ABCD'[n]).join(' → ')}\n`);
md+='\n## 質問と配点\n\n';
questions.forEach((q,i)=>{md+=`### Q${i+1} ${q.title}\n\n`;q.options.forEach((o,j)=>{md+=`- ${'ABCD'[j]}：${o[0]} → ${o[1].map((v,k)=>v?`${k+1}番 +${v}`:null).filter(Boolean).join('、')}\n`});md+='\n'});
md+='## 設定\n\n診断紹介記事のURLは `assets/js/immersive.js` の `INTRO_ARTICLE_URL` に設定しています。\n';
fs.writeFileSync('docs/immersive-scoring.md',md);
console.log(JSON.stringify({total:counts.reduce((a,b)=>a+b,0),counts,examples:examples.map(a=>a.map(n=>'ABCD'[n]).join(''))}));
