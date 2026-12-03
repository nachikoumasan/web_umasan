const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('assets/js/immersive.js','utf8');
const code = source.slice(source.indexOf('async function saveImage()'),source.indexOf('async function share()'));
async function run(navigator, file = {name:'umasan-vr.png'}) {
  const status = {textContent:''}, downloads = [], shares = [];
  const context = {shareImage:file,navigator:{...navigator},document:{getElementById:()=>status,body:{append(){}},createElement:()=>({click(){downloads.push(this.href)},remove(){}})},URL:{createObjectURL:()=> 'blob:original',revokeObjectURL(){}},setTimeout(){}};
  if (navigator.share) context.navigator.share = async data => {shares.push(data);return navigator.share(data)};
  vm.runInNewContext(code + '\nglobalThis.run = saveImage;',context);
  await context.run();
  return {status,downloads,shares};
}
(async()=>{
 const ios=await run({share:async()=>{},canShare:()=>true,userAgent:'iPhone'});
 assert.equal(ios.shares.length,1);assert.equal(ios.shares[0].files[0].name,'umasan-vr.png');assert.equal(ios.downloads.length,0);
 const fallback=await run({userAgent:'iPhone'});assert.equal(fallback.downloads.length,0);assert.match(fallback.status.textContent,/長押し/);
 const desktop=await run({userAgent:'desktop'});assert.deepEqual(desktop.downloads,['blob:original']);
 const missing=await run({userAgent:'iPhone'},null);assert.equal(missing.downloads.length,0);assert.match(missing.status.textContent,/長押し/);
 console.log('PASS: original file sharing, iOS fallback, desktop download, missing image');
})().catch(error=>{console.error(error);process.exitCode=1});
