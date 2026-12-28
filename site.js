const $=s=>document.querySelector(s), el=(s,h)=>$(s).innerHTML=h;
const svg=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
const arrow=svg('<path d="M3 12h17m-7-7 7 7-7 7"/>'), chat=svg('<path d="M20.5 11A8.6 8.6 0 0 1 7 18.6L3 20l1.4-4.4A8.6 8.6 0 1 1 20.5 11Z"/><path d="M8 11h.3m3.5 0h.3m3.5 0h.3"/>'),world=svg('<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>');
let en=false,r='',sub='',works,notes;
const t=(ja,eng)=>en?eng:ja, url=(key='home')=>'#'+(en?'en/':'')+key,link=(k,label)=>'<a class="textlink" href="'+(k.startsWith('https:')?k:url(k))+'">'+label+arrow+'</a>', desk=()=>'';
const logo=()=>'<a class="logo" href="'+url()+'"><img src="assets/mark.svg" alt=""><img src="assets/wordmark.svg" alt="akami"></a>';
function data(){
works={
 ichigeki:[t('一撃くん','Ichigeki-kun'),t('株式会社ネプラスが運営する一撃くんに、ボートレースのAI予想を提供。','We supply boat racing predictions to Ichigeki-kun, operated by Neplus.'),'data','ichigeki-kun-logo.png','https://ichigeki.macour.jp/lp/'],
 nankan:[t('南関東地方競馬チャンネル','Nankan Racing Channel'),t('スカパー！で放送される南関競馬の番組に、開催日のAI予想を提供。','We supply race-day predictions for regional horse racing coverage on SKY PerfecTV!'),'data','nankan-channel-logo.png','https://www.nankan-tv.com/'],
 mikomi:[t('ミコミ','Mikomi'),t('企画を読んだAIペルソナに、率直な意見を聞けるサービス。','Get feedback on an idea from simulated readers.'),'use','og-ja.png','https://mikomi.app/'],
 game:[t('夜陣将棋','Yajin Shogi'),t('見えない相手の駒を探りながら戦う、霧の中の将棋。','Play shogi with a limited view of your opponent.'),'play','game.png','https://yajin.akami.jp/'],
 jurassic:[t('ジュラシッククライシス','Jurassic Crisis'),t('恐竜が徘徊する研究所からの脱出を目指す、ブラウザで遊べるサバイバルホラー。','Escape a dinosaur-infested research facility in this browser survival horror game.'),'play','jurassic.jpg','https://takuya-andou.com/jurassic-crisis/'],
 hiraku:[t('ひらく','Hiraku'),t('紙の凹凸とパステルの粒子をコードで描いた夕景。','A pastel sunset rendered entirely in JavaScript.'),'read','hiraku.jpg'],
 wind:[t('風','Wind'),t('JavaScriptで描く、漫画の一場面。','A manga scene drawn in JavaScript.'),'read','kaze_preview_small.jpg'],
 storm:[t('嵐','Storm'),t('白と黒の濃淡で描く、もう一つのコード作品。','A second monochrome illustration in code.'),'read','arashi_preview_small.jpg']
};
notes={
 talk:[t('映像制作','Video'),t('自撮り風に話す人物映像','Selfie-style talking videos'),''],
 manga:[t('漫画制作','Manga'),t('<span class="nb">コードだけで描いた</span><span class="nb">読み切り漫画</span><span class="nb">「最後の一字」</span>','The Last Character, a manga drawn in code'),''],
 studio:[t('漫画制作','Manga'),t('<span class="nb">漫画を作る</span><span class="nb">スタジオ</span><span class="nb">「コマドリ」</span>','Komadori, our manga studio'),''],
 check:[t('画像制作','Images'),t('<span class="nb">動くLINEスタンプ</span><span class="nb">「ふわふわ猫・むぎの毎日」</span>','Mugi the cat, 24 animated LINE stickers'),''],
 study:[t('調査','Research'),t('AIの仮想回答と、人の回答の比較','Simulated answers and real answers'),t('ミコミの設計のもとになった研究を読む。','Designing Mikomi and interpreting synthetic feedback.')],
 draw:[t('絵画制作','Art'),t('コードだけで描いた夕景「ひらく」','Hiraku, a sunset drawn in code'),t('「ひらく」の紙と顔料の作り方。','How we modeled paper and pigment in Hiraku.')],
 site:[t('サイト制作','Web'),t('このサイトの制作記録','Making this website'),t('どこを押すかをAIに聞き、誰に届けるかを人が決めた記録。','AI suggested paths. Our founder chose an audience.')],
 gpu:['GPU',t('GPU 4枚構成の速度比較','Speed comparison of four-GPU setups'),t('ローカルLLMの応答時間と生成速度を、2つの構成で実測。','Time to first token and generation speed across two local inference setups.')]
};
}
function tile(k){let [name,copy,cat,img]=works[k];return '<a data-cat="'+cat+'" class="tile" href="'+url(k)+'">'+cover(k)+'<h3>'+name+arrow+'</h3></a>'}
function cover(k){return '<div class="cover photo-'+k+'">'+(k==='mikomi'?'<span class="bubble">'+t('誰に響く？','Who’s it for?')+'</span><div class="brand"><img src="assets/logo.svg" alt="">'+works[k][0]+'</div><span class="bubble">'+t('私なら、こう思う。','Here’s my take.')+'</span>':'<img src="assets/'+works[k][3]+'" alt="">')+'</div>'}
const story=k=>'<a class="story" href="'+url(k)+'"><small>'+notes[k][0]+'</small><div><h3>'+notes[k][1]+'</h3></div>'+arrow+'</a>';
const heading=(name,sub,more,key)=>'<div class="sectionHead"><h2>'+name+'<small>'+t(sub,'')+'</small></h2>'+link(key,more)+'</div>';
const menus={works:'Works',lab:'Lab',about:'About'};
function render(){

 let parts=location.hash.slice(1).replace(/[^a-zA-Z0-9\/_-]/g,'').split('/');en=parts[0]==='en';if(en)parts.shift();r=parts[0]||'home';sub=parts[1]||'';document.documentElement.lang=en?'en':'ja';data();
 const nav=Object.entries(menus).map(([k,n])=>'<a '+(r===k?'aria-current="page"':'')+' href="'+url(k)+'">'+n+'</a>').join('');
 el('header',logo()+'<nav>'+nav+'</nav><div class="tools"><a class="lang" href="#'+(en?'':'en/')+parts.join('/')+'">'+world+t('EN','JA')+'</a>'+desk()+'<button class="burger" aria-label="Menu" aria-expanded="false" onclick="this.setAttribute(\'aria-expanded\',document.querySelector(\'nav\').classList.toggle(\'open\'))">'+svg('<path d="M2 8h20M2 16h20"/>')+'</button></div>');
 el('footer','<div class="row">'+logo()+'<div class="footlinks">'+nav+'</div>'+'<button class="footmail" onclick="openChat()">'+t('AIに相談する','Talk to our AI')+'</button></div><div class="row"><span>© akami Inc.</span><a href="'+url('gpu')+'">'+t('GPU検証・技術協力','GPU evaluation')+' ↗</a><a href="'+url('privacy')+'">'+t('個人情報の扱い','Privacy')+'</a></div>');
 el('main',r==='home'?home():inside());
 document.title=($('h1')?.textContent||'')+' | akami';window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);render()
function inside(){
 const back=(k,s)=>'<a class="back" href="'+url(k)+'">←　'+s+'</a>', intro=(a,b,c)=>'<div class="inner"><h1 class="title">'+a+'<small>'+t(b,'')+'</small></h1>'+(c?'<p class="lead">'+c+'</p>':''),panel=(a,b)=>'<div class="panel"><h2>'+a+'</h2><p>'+b+'</p></div>';
 if(r==='works'){
  const selected=Object.keys(works).filter(k=>['use','play','data'].includes(works[k][2]));
  return intro('Works','','')+'<div class="grid portfolio">'+selected.map(tile).join('')+'</div>'+past()+link('lab',t('映像や絵の制作実験はLabへ','Explore our experiments in film and art'))+'</div>'
 }
 if(r==='lab')return '<div class="inner"><h1 class="title withline">Lab<span>'+LABLINE()+'</span></h1>'+Object.keys(notes).map(story).join('')+link('collaboration',t('研究設備と技術協力について','Hardware and partnerships'))+'</div>';
 if(r==='about'||r==='business')return about();
 if(r==='collaboration')return intro(t('技術協力','Partnerships'),'',t('発売前のGPUやAIアクセラレーターを、実際のAIサービスで使う条件に近づけて独立した立場で評価する方針です。評価機の貸与や共同研究のご提案を歓迎します。','We welcome pre-release hardware loans, evaluation samples and joint research. We aim to test independently under conditions that reflect real AI services.'))+panel(t('一緒に検証したいこと','What we can test together'),t('推論エンジンの互換性、最初の応答までの時間、同時利用時の生成速度、メモリ使用量。再現手順を添えて技術的なフィードバックを返し、商用AIシステムへの採用を検討します。','Inference engine compatibility, time to first token, concurrent throughput and memory use. We propose sharing reproducible feedback and assessing suitability for commercial deployments.'))+panel(t('社内の研究設備','In-house equipment'),'AMD Radeon AI PRO R9700 × 4 · 128 GB VRAM '+t('合計','total')+'<br>NVIDIA GeForce RTX 5090 / RTX 3090<br>Mac Studio M3 Ultra · 512 GB')+link('gpu',notes.gpu[1])+'<div class="contact"><p>'+t('評価機の貸与や共同研究のご相談','Hardware loans and joint research')+'</p>'+askButton()+'</div></div>';
 if(r==='privacy')return privacy();
 if(r==='jurassic'){
  const [name,copy,,img,out]=works.jurassic
  return '<article class="detail">'+back('works','Works')+'<div class="kicker">'+t('ブラウザ版　／　代表の個人サイトで公開','Browser game · Hosted on the founder’s personal site')+'</div><h1>'+name+'</h1><p>'+copy+'</p>'+link(out,t('ブラウザで遊ぶ','Play in browser'))+'<img src="assets/'+img+'" alt="'+name+'">'+'</article>'
 }
 if(r==='nankan'||r==='ichigeki'){
  const [name,,category,img,out]=works[r], boat=r==='ichigeki'
  return '<article class="detail">'+back('works','Works')+'<h1>'+name+'</h1><figure class="casebrand"><img src="assets/'+img+'" alt="'+name+'"></figure><small class="who">'+(boat?t('株式会社ネプラス　／　ボートレース予想サービス','Neplus · Boat racing predictions'):t('スカパー！　／　地方競馬の専門チャンネル','SKY PerfecTV! · Regional horse racing'))+'</small>'+flow(...steps3[r]())+link(out,name+t('の公式サイト',' · Official site'))+'</article>'
 }
 if(Object.hasOwn(works,r)&&['watch','read'].includes(works[r][2])){
  const note=r==='hiraku'?'draw':'manga';
  const [label,copy,,img]=works[r]
  const media='<img src="assets/'+img+'" alt="'+label+'">';
  return '<article class="detail">'+back('lab','Lab')+'<div class="kicker">'+t('制作実験','Experiment')+'</div><h1>'+label+'</h1><p>'+copy+'</p>'+media+link(note,notes[note][1])+'</article>'
 }
 if(Object.hasOwn(works,r)){
  const [name,copy,cat,img,out]=works[r],related={mikomi:'study',hiraku:'draw',wind:'storm',storm:'wind'}[r];
  return '<article class="detail">'+back('works','Works')+'<h1>'+name+'</h1><p>'+copy+'</p>'+(out?link(out,r==='game'?t('ブラウザで対局する','Play in browser'):t('ミコミを開く','Open Mikomi')):'')+'<img src="assets/'+img+'" alt="'+name+'">'+(related?link(related,notes[related]?.[1]||works[related][0]):'<ul class="tags"><li>'+[t('AI対戦','Vs AI'),t('交代プレイ','Pass and play'),t('ネット対戦','Online')].join('</li><li>')+'</li></ul>')+'</article>'
 }
 if(Object.hasOwn(notes,r))return '<article class="detail">'+back('lab','Lab')+'<div class="kicker">'+notes[r][0]+'</div><h1>'+notes[r][1]+'</h1>'+article()+'</article>';
 return home()
}
function article(){
 if(r==='site')return siteStory();
 if(r==='check')return checkStory();
 if(r==='manga')return mangaStory();
 if(r==='studio')return studioStory();
 if(r==='gpu')return gpuReport()+'<div class="panel"><h2>'+t('1人のときの待ち時間','Time to first token · one request')+'</h2>'+bars(2.30,1.54,'s')+'<h2>'+t('2人同時の合計生成速度','Aggregate decode · two concurrent requests')+'</h2>'+bars(914,321,'tok/s')+'</div><h2>'+t('測定条件','Test setup')+'</h2><p>'+t('合成した英語の文章を16,384トークン入力。キャッシュを再利用せず、1要求につき1,024トークンを生成。各条件3回の中央値です。','Synthetic English, 16,384 input tokens and 1,024 output tokens per request, cold cache. Median of three runs per condition.')+'</p><p>'+t('2枚×2組','2 pairs')+' (TP2 × 2)　Radiance 2.4.0 (WANAB3) · Qwen3.8-Flash-Next IQR-V4 · BF16 KV · MTP ≤ 9<br>'+t('4枚まとめて','Group of 4')+' (TP4)　Radiance 1.15.0 (custom) · FP8/IQ4_R MoE MTP-FT · FP8 KV · MTP ≤ 3</p><p>'+t('エンジン、モデルの重み、キャッシュ設定も異なります。結果は構成全体の比較で、GPUの分け方だけの効果は切り分けられません。','The engines, weights and cache settings differ. These results compare the complete setups and do not isolate the effect of grouping GPUs.')+'</p><a class="textlink" download href="assets/r9700-trials.csv">'+t('各試行の測定値','Download individual runs')+' ↓ CSV</a><a class="textlink" download href="assets/r9700-radiance.csv">'+t('条件別の中央値と測定元リンク','Medians and source links')+' ↓ CSV</a>'+link('collaboration',t('研究設備と技術協力について','Hardware and partnerships'));
 if(r==='study')return studyStory();
 if(r==='talk')return talkStory();
 return drawStory()
}
function bars(a,b,unit){return [[a,t('2枚×2組','2 pairs')],[b,t('4枚まとめて','Group of 4')]].map(([v,n])=>'<div class="bar"><span>'+n+'</span><i><b style="width:'+v/Math.max(a,b)*100+'%"></b></i><strong>'+v+' '+unit+'</strong></div>').join('')}
