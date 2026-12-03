const INTRO_ARTICLE_URL = 'https://note.com/nachiko0215/n/n007b2aceebb6';
const MAGAZINE = 'https://note.com/nachiko0215/m/mc5792ff2f39c';
// 得点は [VR, インスタレーション, 映像空間, 部屋巡り, シアター, 自由散策, 夜景, 個室, ARG] の順。
const questions = [
 {title:'今日は、どんな世界に出かけたい？',options:[['現実を離れて、別世界へ',[3,0,1,1,1,0,0,0,0]],['光や色に包まれるアートの中へ',[0,3,2,1,0,2,1,0,0]],['人が息づく物語の中へ',[0,0,0,0,3,0,0,0,2]],['好きな映像や音楽の世界へ',[1,0,2,0,0,0,0,3,0]]]},
 {title:'どんなふうに過ごしたい？',options:[['気になる方へ自由に歩きたい',[1,2,0,1,1,3,2,0,0]],['次々と違う部屋を巡りたい',[1,1,0,3,1,2,0,0,0]],['好きな場所でゆっくり眺めたい',[1,1,3,0,0,0,1,2,0]],['手がかりを自分で調べたい',[0,0,0,0,1,0,0,0,3]]]},
 {title:'旅の途中、心がひかれるのは？',options:[['光や水、立体作品の変化',[0,3,1,1,0,2,1,0,0]],['大きな映像と音楽の広がり',[1,0,3,0,0,0,0,2,0]],['役者の表情や、物語のやりとり',[0,0,0,0,3,0,0,0,1]],['投稿や資料に隠れた秘密',[0,0,0,0,1,0,0,0,3]]]},
 {title:'旅の舞台を選ぶなら？',options:[['空を飛べそうな、現実とは違う場所',[3,0,1,0,0,0,0,0,1]],['次の扉が気になる、不思議な建物',[0,1,0,3,1,2,0,0,0]],['夜の庭や、お城のまわり',[0,1,0,0,0,1,3,0,0]],['仲間や自分だけで過ごせる部屋',[0,0,0,0,0,0,0,3,1]]]},
 {title:'最後に、いちばん楽しみなのは？',options:[['別の場所に入り、体を動かすこと',[3,1,0,0,1,1,0,0,0]],['作品の中で、景色との出会いを重ねること',[0,2,0,2,0,3,2,0,0]],['映像にひたり、好きなペースで過ごすこと',[0,0,2,0,0,0,0,3,0]],['物語に近づき、自分でも関わること',[0,0,0,0,3,0,0,0,3]]]}
];
const results = [
 {id:'vr',name:'ひとっ飛びの切符',genre:'VRで別世界に入る',catch:'次は、ここにない世界へ。',description:'ゴーグルをつけると、そこは別の場所や時代。座って景色を味わう作品も、自分の足で歩いたり手を動かしたりする作品もあります。日常を離れて、別世界の中にいる気分を楽しみたい日に。',items:['ティフォニウム','イマーシブジャーニー']},
 {id:'art',name:'五感のしおり',genre:'インスタレーションを味わう',catch:'光のそばで、足を止めて。',description:'光や水、立体作品がつくる空間へ。立つ位置を変えたり、そっと歩いたりすると、色や映り込みの印象も変わります。ひとつひとつの作品とゆっくり出会いたい気分に。',items:['蜷川実花展','チームラボ プラネッツ','アートアクアリウム']},
 {id:'projection',name:'光の特等席',genre:'大きな空間で映像に包まれる',catch:'今日は、絵の中に長居しよう。',description:'壁や床に広がる映像と音楽に包まれる、大きな空間。好きな場所に留まって、時間とともに移り変わる景色を味わえます。ゆったりと映像の世界にひたりたい日に。',items:['レーヴ・デ・リュミエール','THE MOVEUM YOKOHAMA','ゴッホ・アライブ']},
 {id:'rooms',name:'扉の束',genre:'テーマの違う部屋を巡る',catch:'次の扉には、何がいる？',description:'扉をくぐるたび、テーマも景色もがらりと変わる部屋巡り。次は何に出会えるだろうと想像しながら、いろいろな世界を少しずつ味わいたい気分に。',items:['ワンダリア横浜','動き出す妖怪展','アルテミュージアムナゴヤ','MIRACLE WORLD 大阪']},
 {id:'theater',name:'物語の招待状',genre:'イマーシブシアター',catch:'その話、すぐそばで始まります。',description:'役者がいる物語の世界に居合わせ、すぐ近くで表情や芝居を見つめます。作品によっては会話や行動に関わることも。登場人物の息づかいを感じ、物語に近づきたい日に。',items:['花宵の大茶会','東映太秦映画村','イマーシブ・フォート東京']},
 {id:'wander',name:'寄り道の羅針盤',genre:'アートの中を自由にさまよう',catch:'今日は、遠回りが当たり。',description:'決まった順番にとらわれず、気になる作品や光を見つけて自分で道を選ぶ旅。戻ってきた場所で、さっきとは違う景色に出会えるかもしれません。寄り道そのものを楽しみたい日に。',items:['チームラボ バイオヴォルテックス 京都','チームラボ ボーダレス']},
 {id:'night',name:'夜道のランタン',genre:'屋外で光の景色を歩く',catch:'暗くなってから、出かけよう。',description:'夜のお城や庭園、街並みを歩き、建物や自然を彩る光の演出を楽しみます。夜風を感じながら、いつもと違う景色をゆっくり散歩したい気分に。',items:['NAKEDの二条城でのプロジェクションマッピング','ハウステンボス','チームラボ ボタニカルガーデン 大阪']},
 {id:'private',name:'貸切の特等席',genre:'好きな映像と音に包まれる',catch:'今日は、好きな世界をひとり占め。',description:'プロジェクターのある個室で、お気に入りのライブ映像などを大きな画面と音で楽しみます。ひとりでじっくり、友達と盛り上がるのも自由。好きな作品を自分たちのペースで味わいたい日に。パノラマプロジェクタールームは正面から左右へ映像が回り込み、天井と床の一部にも広がります。',items:['パノラマプロジェクタールーム']},
 {id:'arg',name:'差出人のない封筒',genre:'手がかりを追うARG',catch:'その違和感、見過ごさないで。',description:'届いた品物や作中の投稿、Webサイトを調べて、手がかりを自分でつないでいく物語。次に何を調べるかも自分次第。発見を重ねながら、物語の謎を追いかけたい日に。',items:['第四境界の作品、おすすめ４つまとめ','PARALLEL CASE: 2434']}
];
const links = {
 'ティフォニウム':['https://note.com/nachiko0215/n/n829d7bd4d80d','体験レポ'],
 'イマーシブジャーニー':['https://note.com/nachiko0215/n/n79a107385962','体験レポ','記事の公演は期間限定・開催状況は要確認'],
 'アートアクアリウム':['https://note.com/nachiko0215/n/nf4e054e2395c','体験レポ','名古屋2026の展覧会・開催状況は要確認'],
 'レーヴ・デ・リュミエール':['https://note.com/nachiko0215/n/nfd382f630321','体験レポ'],
 'THE MOVEUM YOKOHAMA':['https://global.toyota/info/themoveum/about/','公式サイト','展示は期間ごとに変わります'],
 'ワンダリア横浜':['https://note.com/nachiko0215/n/ndb998ad685ed','体験レポ'],
 '東映太秦映画村':['https://note.com/nachiko0215/n/n0a422a7343e6','体験レポ','記事のイベントは開催状況を要確認'],
 'イマーシブ・フォート東京':['https://note.com/nachiko0215/n/n25d5b25be25e','体験レポ','2026年2月28日に営業終了'],
 '花宵の大茶会':['https://note.com/nachiko0215/n/n72a47a53976e','体験レポ','2026年の公演は終了'],
 '第四境界の作品、おすすめ４つまとめ':['https://note.com/nachiko0215/n/nd00065a2b96c','まとめ記事'],
 'PARALLEL CASE: 2434':['https://note.com/nachiko0215/n/nb5b076eb4a4b','体験レポ','実施状況は記事・公式情報をご確認ください'],
 'パノラマプロジェクタールーム':['https://shop.joysound.com/campaign/panorama/','公式サイト','店舗・利用条件は公式サイトをご確認ください']
};
let answers=[], step=0, selected=null;
const app=document.getElementById('app');
const menuToggle=document.querySelector('.menu-toggle'), navigation=document.getElementById('main-nav');
function setMenu(open){menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く');navigation.classList.toggle('is-open',open)}
menuToggle.addEventListener('click',()=>setMenu(menuToggle.getAttribute('aria-expanded')!=='true'));
navigation.addEventListener('click',event=>{if(event.target.closest('a'))setMenu(false)});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menuToggle.getAttribute('aria-expanded')==='true'){setMenu(false);menuToggle.focus()}});
function button(text,handler,cls='primary'){const b=document.createElement('button');b.className=cls;b.textContent=text;b.addEventListener('click',handler);return b}
function start(){answers=[];step=0;selected=null;app.innerHTML='<section class="panel hero"><div class="hero-copy"><p class="eyebrow">A LITTLE JOURNEY FOR YOU</p><h1>いまの気分で選ぶ<br>イマーシブ体験診断</h1><p>うまさんと一緒に、まだ知らない体験への切符を探しに行きませんか？</p><p class="muted">５つの質問から、いまの気分に合う旅先をご案内。</p><div id="start"></div></div><img src="../media/immersive/vr.png" alt="別世界に旅立つうまさん"></section>';document.getElementById('start').append(button('旅をはじめる →',showQuestion));window.scrollTo(0,0)}
function showQuestion(){const q=questions[step];app.innerHTML=`<section class="panel question"><div class="progress"><span>✦ 旅のとびら</span><span>${step+1} / ${questions.length}</span></div><div class="bar"><span style="width:${(step+1)*20}%"></span></div><h1>${q.title}</h1><p class="hint">気になる扉をひとつ選んでね</p><div class="choices"></div><div id="back"></div></section>`;const box=app.querySelector('.choices');q.options.forEach((o,i)=>{let b=button('',()=>{answers[step]=i;if(step<questions.length-1){step++;showQuestion()}else{selected=calculate(answers);showCapsule()}},'choice');b.innerHTML=`<span class="choice-icon" aria-hidden="true"><img src="../media/icon-compass-storybook.webp" alt=""></span><span class="choice-text">${o[0]}</span><span class="choice-arrow" aria-hidden="true">›</span>`;box.append(b)});document.getElementById('back').append(button('← もどる',()=>{if(step===0)start();else{step--;showQuestion()}},'back'));window.scrollTo(0,0)}
function calculate(a){const scores=results.map(()=>0);a.forEach((choice,i)=>questions[i].options[choice][1].forEach((n,j)=>scores[j]+=n));return scores.indexOf(Math.max(...scores))}
function showCapsule(){app.innerHTML='<section class="panel capsule-screen"><p class="eyebrow">YOUR TICKET IS READY</p><h1>旅の切符が届きました</h1><p>鍵をまわして、<br>あなたの旅への扉を開けよう。</p><div class="reveal-scene" aria-hidden="true"><div class="reveal-glow">✦</div><div class="reveal-door"><span class="reveal-key">🗝</span><span class="reveal-knob"></span></div></div><div id="open"></div><div id="back"></div></section>';const screen=app.querySelector('.capsule-screen');const open=button('鍵をあける ✦',()=>{open.disabled=true;screen.classList.add('is-opening');if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){showResult();return}setTimeout(()=>{if(screen.isConnected)showResult()},1300)});document.getElementById('open').append(open);document.getElementById('back').append(button('← 最後の質問にもどる',()=>{step=questions.length-1;showQuestion()},'back'));window.scrollTo(0,0)}

let shareImage = null;
function showResult(){
 const r=results[selected]; shareImage=null;
 app.innerHTML=`<article class="panel result"><div class="result-head"><p class="eyebrow">YOUR IMMERSIVE JOURNEY</p><p>あなたに届いた旅の切符は…</p><h1>${r.name}</h1><p>${r.genre}</p></div><img class="result-image" src="../media/immersive/${r.id}.png" alt="${r.genre}を楽しむうまさん"><div class="result-body"><p class="result-catch"><strong>${r.catch}</strong></p><a class="action result-link" href="${INTRO_ARTICLE_URL}" target="_blank" rel="noopener noreferrer">結果の体験を詳しく見る ↗</a><div class="result-actions" id="actions"></div><p class="footer-note" id="save-status" role="status"></p></div></article>`;
 const actions=document.getElementById('actions');
 const saveButton=button('',saveImage,'result-action');
 saveButton.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11m-4-4 4 4 4-4M4 16v3h16v-3"/></svg><span>画像を保存</span>';
 saveButton.disabled=true;
 const shareButton=button('',share,'result-action');
 shareButton.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4l14 16M19 4 5 20"/></svg><span>Xで投稿</span>';
 const retry=button('',start,'result-action');
 retry.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a8 8 0 1 1 2 7M4 4v6h6"/></svg><span>もう一度</span>';
 actions.append(saveButton,shareButton,retry);
 fetch(`../media/immersive/${r.id}.png`).then(response=>{if(!response.ok)throw Error('image unavailable');return response.blob()}).then(blob=>{if(results[selected]!==r || !saveButton.isConnected)return;shareImage=new File([blob],`umasan-${r.id}.png`,{type:'image/png'});saveButton.disabled=false}).catch(()=>{if(saveButton.isConnected)saveButton.disabled=false});
 window.scrollTo(0,0)
}
async function saveImage(){
 const status=document.getElementById('save-status');
 if(!shareImage){status.textContent='上の画像を長押しして保存してください。';return}
 if(navigator.share && navigator.canShare && navigator.canShare({files:[shareImage]})){
  status.textContent='写真に保存するには、表示されたメニューで「画像を保存」を選んでください。';
  try{await navigator.share({files:[shareImage]})}catch(error){if(error.name!=='AbortError')status.textContent='保存できませんでした。上の画像を長押ししてください。'}
  return;
 }
 if(/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1)){status.textContent='上の画像を長押しして「写真に保存」を選んでください。';return}
 const url=URL.createObjectURL(shareImage);const link=document.createElement('a');link.href=url;link.download=shareImage.name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
 status.textContent='画像のダウンロードを開始しました。';
}
async function share(){
 const r=results[selected], text=`わたしのイマーシブ体験診断は「${r.name}」！ ${r.genre}へ出かけよう ✦\n#旅するうまさんのイマーシブ体験診断`;
 if(shareImage && navigator.share && navigator.canShare && navigator.canShare({files:[shareImage]})){
  try{await navigator.share({text, url:INTRO_ARTICLE_URL, files:[shareImage]});return}catch(e){if(e.name==='AbortError')return}
 }
 const url=new URL('https://twitter.com/intent/tweet');url.searchParams.set('text',text);url.searchParams.set('url',INTRO_ARTICLE_URL);window.open(url,'_blank','noopener,noreferrer');
 document.getElementById('save-status').textContent='画像を添付する場合は、先に画像を保存してXで選んでください。';
}
// 既存の体験記データに該当記事があれば、そのURLを利用する。
fetch('../data/articles-auto.json').then(r=>r.json()).then(data=>{for(const r of results)for(const name of r.items){if(links[name])continue;const key=name.replace('チームラボ ','').replace('チームラボ','');const found=data.experiences.find(a=>a.title.includes(name)||((key.length>=4)&&a.title.includes(key)));if(found)links[name]=[found.url,'体験レポ','開催・営業状況は要確認']} }).catch(()=>{});
start();
