const flow=(a,b,c)=>`<ol class="flow"><li>${a}</li><li class="ours"><small>${t('akamiの担当','akami')}</small><span>${b}</span></li><li>${c}</li></ol>`;
const client=(k,who,steps)=>`<a class="client" href="${url(k)}"><div class="plate2 plate-${k}"><img src="assets/${works[k][3]}" alt="${works[k][0]}"></div><small class="who">${who}</small><h3>${works[k][0]}${arrow}</h3>${flow(...steps)}</a>`;
const own=(k,img,what)=>`<a class="own own-${k}" href="${url(k)}"><div class="shot"><img src="assets/${img}" alt=""></div><h3>${works[k][0]}${arrow}</h3><small>${what}</small></a>`;
const SLOTS=3,TAKEN=0;
const mail=()=>{const left=SLOTS-TAKEN;return `<div class="ask"><div class="seats"><small>${t('同時にお受けするのは3社まで','Up to three companies at a time')}</small><b>${left>0?t(`残り${left}社`,`${left} ${left>1?'places':'place'} open`):t('ただいま満枠です','Currently full')}</b></div>${askButton()}</div>`};
const go=(id,label)=>`<button onclick="document.querySelector('#${id}').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})">${label}${arrow}</button>`;
const aiDot='<i class="dot">AI</i>';
const shapes={
 talk:'<path d="M3 5h11v8H8l-3 3v-3H3zM17 9h4v7h-2v3l-3-3h-5v-1"/>',
 make:'<path d="M3 13h7v7H3zM14 13h7v7h-7zM8.500 4h7v7h-7z"/>',
 loop:'<path d="M20 11a8 8 0 0 0-14.500-3.500L3 10m0-6v6h6M4 13a8 8 0 0 0 14.500 3.500L21 14m0 6v-6h-6"/>',
 sheet:'<path d="M4 4h16v16H4zM4 9.300h16M4 14.700h16M10 4v16"/>',
 found:'<path d="M4 4h16v16H4zM8 12.500l3 3 5.500-6.500"/>',
 data:'<path d="M4 4v16h16"/><path d="M8 15h.01M10.500 10h.01M13 13h.01M15.500 7h.01M18 10h.01" stroke-width="3"/>',
 trend:'<path d="M4 4v16h16M7 16l4-5 3 3 6-8m0 5V6h-5"/>',
 idea:'<path d="M9 18h6m-5 3h4M12 3a6 6 0 0 0-3.500 10.900V15h7v-1.100A6 6 0 0 0 12 3Z"/>',
 app:'<path d="M3 4h18v16H3zM3 9h18M6 6.500h.01M8.500 6.500h.01M7 13h6m-6 3h10"/>'
};
const ico=new Proxy(shapes,{get:(o,k)=>svg(o[k])});
const path=()=>`<ol class="path"><li>${ico.talk}<b>${t('決める','Decide')}</b></li><li>${ico.make}<b>${t('作る','Build')}</b></li><li>${ico.loop}<b>${t('回る','Run')}</b></li></ol>`;
const jobs=()=>`<ul class="can">${[['ichigeki',t('予測AIの開発と運用','Building and running prediction AI')],['mikomi',t('AIを使った新しいサービスの開発','Creating new services with AI')]].map(([k,n])=>`<li><a href="${url(k)}"><b>${n}</b><small>${works[k][0]}${arrow}</small></a></li>`).join('')}</ul>`;
const steps3={ichigeki:()=>[t('出走データ','Race entries'),t('予測AIの<wbr>開発と運用','Prediction AI'),t('一撃くんで配信','Ichigeki-kun')],nankan:()=>[t('開催データ','Race data'),t('AI予想と<wbr>放送用画像','Predictions and graphics'),t('番組で放送','On air')]};
const clients=()=>`<div class="clients">${client('ichigeki',t('株式会社ネプラス　／　ボートレース予想サービス','Neplus · Boat racing predictions'),steps3.ichigeki())}${client('nankan',t('スカパー！　／　地方競馬の専門チャンネル','SKY PerfecTV! · Regional horse racing'),steps3.nankan())}</div>`;
const LABLINE=()=>t('AIで試したことと、その結果','What we tried with AI, and what came of it');
const head=(name,more,key,line='')=>`<div class="sectionHead"><h2${line?' class="withline"':''}>${name}${line?`<span>${line}</span>`:''}</h2>${link(key,more)}</div>`;
function home(){
 return `<section class="open">
 <div><h1>${t('AIが働く会社','AI at work')}<span>${t('。','.')}</span></h1><div class="next">${go('offer',t('御社でできること','What we can do for you'))}</div></div>
 </section>
 <section class="made" id="made">
 ${head(t('作って、動かしているもの','What we build and run'),t('すべて見る','All works'),'works')}
 <h3 class="group">${t('企業と','With clients')}</h3>
 ${clients()}
 <h3 class="group">${t('自社で','Our own')}</h3>
 <div class="owns">
 ${own('mikomi','mikomi-top.jpg',t('AIに意見を聞く','Feedback from AI readers'))}
 </div>
 </section>
 <section id="offer" class="offer">
 <h2>${t('会社ごと、AIで動くように<wbr>変えたい経営者へ。','For leaders who want AI to run through the whole company.')}</h2>
 ${jobs()}${mail()}
 </section>
 <section class="rule">${head('Lab',t('記事一覧','All notes'),'lab',LABLINE())}${['talk','check','study'].map(story).join('')}</section>
 <section class="rule">${head('About',t('事業の詳細','Our business'),'about')}<dl class="corp">
 <dt>${t('会社名','Name')}</dt><dd>${t('akami株式会社','akami Inc.')}</dd>
 <dt>${t('代表','Founder')}</dt><dd>${t('代表取締役　安東 卓也','Takuya Ando, Representative Director')}</dd>
 <dt>${t('設立','Established')}</dt><dd>${t('2020年10月','October 2020')}</dd>
 <dt>${t('所在地','Location')}</dt><dd>${t('福岡県糟屋郡新宮町','Shingu, Fukuoka, Japan')}</dd>
 <dt>${t('事業','Business')}</dt><dd>${t('予測AIの開発・運用、企業のAI活用支援、自社サービスとゲームの開発','Prediction AI, AI adoption support, our own services and games')}</dd></dl></section>`
}
function about(){
 return `<div class="inner about"><h1 class="title">About</h1>
 <h2>${t('会社ごと、AIで動くように変える','Bring AI into the whole company')}</h2>${path()}
 <h2>${t('予測AI','Prediction AI')}</h2>${clients()}
 <h2>${t('ご相談から','Getting started')}</h2><ol class="path"><li>${ico.talk}<b>${t('相談','Talk')}</b><small>${t('実データは不要','No real data needed')}</small></li><li>${ico.found}<b>${t('試す','Trial')}</b></li><li>${ico.sheet}<b>${t('見積もり','Quote')}</b></li></ol>
 ${mail()}
 <h2>${t('会社概要','Company')}</h2><dl class="corp">
 <dt>${t('会社名','Name')}</dt><dd>${t('akami株式会社','akami Inc.')}</dd>
 <dt>${t('代表','Founder')}</dt><dd>${t('代表取締役　安東 卓也','Takuya Ando, Representative Director')}</dd>
 <dt>${t('設立','Established')}</dt><dd>${t('2020年10月26日','26 October 2020')}</dd>
 <dt>${t('本店','Address')}</dt><dd>${t('福岡県糟屋郡新宮町下府5丁目5番12号','5-5-12 Shimonofu, Shingu-machi, Kasuya-gun, Fukuoka, Japan')}</dd></dl>
 ${link('collaboration',t('GPU評価・共同研究','Hardware and research partnerships'))}</div>`
}
function playClip(b){
 const v=b.nextElementSibling;document.querySelectorAll('.clips video').forEach(x=>x!==v&&x.pause());b.hidden=true;v.hidden=false;v.focus();v.play()
}
function talkStory(){
 const
 clips=[['bob',t('部屋','At home')],['mask',t('マスク','Mask')],['glasses',t('眼鏡','Glasses')],['rain',t('雨の日','Rain')]];
 return `<div class="clips">${clips.map(([k,n])=>`<figure><button type="button" aria-label="${t(n+"の映像を再生","Play: "+n)}" onclick="playClip(this)"><img src="assets/talk-${k}.jpg" alt=""><i aria-hidden="true">▶</i></button><video hidden controls playsinline preload="none" src="assets/talk-${k}.mp4" aria-label="${n}"></video><figcaption>${n}</figcaption></figure>`).join('')}</div>
 <small class="who">${t('AIで生成した映像　／　実在しない人物　／　セリフ「こんばんは、今帰ってきたところです」','AI-generated video · Fictional people · Line: “Hi, I just got home.” (in Japanese)')}</small>`+report(
  t('SNS向けの短い動画に、スマホで撮ったような人物映像を使えるか知りたかった。','We wanted to know whether AI could make casual, phone-style clips of people for social video.'),
  t('架空の4人の顔画像を用意し、同じセリフを話す約5秒の映像をそれぞれ作った。','We created portraits of four fictional people and turned each into a five-second clip with the same line.'),
  t('4本ともセリフは指定どおり。眼鏡やマスクの形も、話している間くずれなかった。','All four spoke the line as written. The glasses and mask kept their shape throughout.'))
}
function report(why,what,result){return `<dl class="report"><dt>${t('背景','Background')}</dt><dd>${why}</dd><dt>${t('やったこと','What we did')}</dt><dd>${what}</dd><dt>${t('結果','Result')}</dt><dd>${result}</dd></dl>`}
const stats=a=>`<div class="stats">${a.map(([n,s])=>`<div><b>${n}</b><span>${s}</span></div>`).join('')}</div>`;
function checkStory(){return `<picture><source media="(max-width:760px)" srcset="assets/stickers-phone.jpg"><img src="assets/stickers.jpg" alt="${t('完成した24点のスタンプ','The 24 finished stickers')}"></picture><small class="who">${t('社内テストで作ったスタンプ　／　元の絵も社内で制作','Made in an internal test from our own drawing')}</small>`+report(
 t('ペットの写真や子どもの絵から動くLINEスタンプを作る「わがやスタンプ」を開発している。注文から納品までを通しで試したかった。','We are developing Wagaya Stamp, which turns pet photos and children’s drawings into animated LINE stickers. We wanted to test a full order from start to finish.'),
 t('猫の絵1枚で社内のテスト注文を入れ、AIで候補を作り、24点を選んで納品用のファイルにまとめた。','We placed a test order with one drawing of a cat, generated candidates with AI, chose 24 and packaged them for delivery.'),
 t('候補から選ぶ時間も含めて、注文から33分で24点の納品用ファイルが完成した。','All 24 stickers were packaged and ready 33 minutes after the order, including the time spent choosing.'))}
function studyStory(){return stats([['0.98',t('値段を変えたときの反応','Response to price changes')],['0.65',t('商品ごとの買われやすさ','Appeal of each product')]])+`<small class="who">${t('人の回答との相関（1に近いほど傾向が似ている）','Correlation with human answers (closer to 1 means a more similar pattern)')}</small>`+report(
 t('ミコミは、AIの仮想回答で企画への反応を調べるサービス。人の答えとどのくらい傾向が合うかを確かめたかった。','Mikomi uses simulated answers to explore reactions to an idea. We wanted to see how closely those answers follow real ones.'),
 t('実在の100人が40商品を「買う・買わない」で答えた公開データ（Twin-2K-500）を使用。同じ商品と値段をAIにも見せ、4,000件の回答を比べた。','We used Twin-2K-500, a public dataset in which 100 people judged 40 products. AI saw the same products and prices, and we compared 4,000 answers.'),
 t('値段が上がると買う気が下がる流れは、人とよく似ていた。商品ごとの買われやすさにも、近い傾向が出た。買う人の割合をそのまま当てるものではないため、ミコミでは案どうしの比較に使っている。','Interest fell with price much as it did for people, and product appeal followed a broadly similar pattern. The scores are not purchase rates, so Mikomi uses them to compare ideas with one another.'))+link('mikomi',works.mikomi[0])}
function drawStory(){return `<img src="assets/hiraku.jpg" alt="${t('ひらく','Hiraku')}">`+report(
 t('画像生成AIを使わず、AIが書いたプログラムだけでどこまで絵になるか試したかった。','We wanted to see how far a painting could go using only a program written by AI, with no image generator.'),
 t('紙の凹凸と、そこに残るパステルの粒を1画素ずつ計算して夕景を描いた。描くAIと確かめるAIは分けた。','The program calculates the grain of the paper and the pastel left on it, pixel by pixel. One AI painted and others reviewed.'),
 t('2,560×1,440の絵が約3秒で描き上がる。その後、同じくコードで漫画の場面も2点描いた。','It draws a 2,560 × 1,440 picture in about three seconds. We went on to draw two manga scenes in code.'))+link('wind',t('漫画の一場面「風」','Manga scene · Wind'))+link('storm',t('漫画の一場面「嵐」','Manga scene · Storm'))}
function siteStory(){return `<img src="assets/top-20261227.jpg" alt="${t('いまのトップ','The current top page')}">`+report(
 t('公式サイトを、AIが働く会社だと伝わるものに作り直したかった。','We wanted to rebuild our website so that it presents us as a company where AI works.'),
 t('AIが案を作り、ミコミで経営者役のAIに見せて直すことを4回くり返した。何を載せるかは社長が決めた。','AI drafted the pages, showed them to simulated business owners in Mikomi and revised them, four times over. Our founder decided what to include.'),
 t('会社の説明を減らし、実際に動いているサービスを先に見せる形になった。','The result says less about us and shows the services we run first.'))+link('mikomi',works.mikomi[0])}
function gpuReport(){return report(
 t('社内のAIを動かすサーバーで、4枚のGPUをどう分けて使うと速いか知りたかった。','We wanted to find the faster way to split four GPUs in the server that runs our in-house AI.'),
 t('AMD Radeon AI PRO R9700を、2枚ずつ2組で使う構成と、4枚まとめて使う構成で測った。','We measured AMD Radeon AI PRO R9700 cards as two pairs and as one group of four.'),
 t('1人で使うなら4枚まとめた構成が早く返り始め、2人同時なら2組に分けた構成が多く生成できた。','For one user, the group of four started answering sooner. For two at once, the two pairs generated more.'))}
const privacy=()=>'<div class="inner"><h1 class="title">'+t('個人情報の扱い','Privacy')+'</h1><dl class="corp">'+[
 [t('情報','What we receive'),t('相談のチャットに入力いただいたお名前、メールアドレス、会話の内容。その後のメールのやり取り。','Your name, email address and conversation in the chat, and any emails that follow.')],
 [t('目的','How we use it'),t('ご相談への対応と、ご連絡。','To handle your inquiry and contact you.')],
 [t('保存','Storage'),t('チャットの返事はAIが書きます。保存と返事の作成には、国外を含むクラウドサービスを使います。チャットの会話は6か月後に削除します。','AI writes the chat replies. We use cloud services, which may be outside Japan, to store messages and write replies. Chat conversations are deleted after six months.')],
 [t('提供','Sharing'),t('法令にもとづく場合を除き、ご本人の同意なく提供しません。','We do not share it without your consent unless the law requires it.')],
 [t('ご請求','Your requests'),t('開示・訂正・削除のご希望は、相談のチャットからお知らせください。ご本人と確かめたうえで対応します。','Tell us in the chat. We will respond after confirming your identity.')],
 [t('運営者','Operator'),t('akami株式会社　代表取締役 安東 卓也<br>福岡県糟屋郡新宮町下府5-5-12','akami Inc. · Takuya Ando, Representative Director<br>5-5-12 Shimonofu, Shingu-machi, Kasuya-gun, Fukuoka, Japan')]
].map(([a,b])=>'<dt>'+a+'</dt><dd>'+b+'</dd>').join('')+'</dl></div>';
const past=()=>'<section class="past"><h2>'+t('これまでに手がけたもの','Past work')+'</h2><div>'+[
 ['AI',[['アパレル向けAI','AI for apparel'],['棚割りの最適化','Shelf layout optimization'],['面接の採点','Interview scoring'],['帳票の読み取り','Document reading'],['リアルタイム翻訳','Real-time translation'],['教師データ作成ソフト','Training data software'],['絵画のAI','AI for painting']]],
 [t('Web・アプリ','Web and apps'),[['建設機械のオークションサイト','Construction machinery auctions'],['英単語の学習アプリ','Vocabulary learning app'],['Webシステムの開発','Web systems'],['Webサイトの制作','Websites']]],
 [t('インフラ・研究開発','Infrastructure and R&D'),[['医療系システムのインフラ','Infrastructure for medical systems'],['IoT機器の研究開発','IoT device R&D'],['業務の自動化','Business process automation']]]
].map(([h,l])=>'<div><h3>'+h+'</h3><ul>'+l.map(x=>'<li>'+t(...x)+'</li>').join('')+'</ul></div>').join('')+'</div></section>';
