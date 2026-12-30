const flow=(a,b,c)=>`<ol class="flow"><li>${a}</li><li class="ours"><small>${t('akamiの担当','akami')}</small><span>${b}</span></li><li>${c}</li></ol>`;
const client=(k,who,steps)=>`<a class="client" href="${url(k)}"><div class="plate2 plate-${k}"><img src="assets/${works[k][3]}" alt="${works[k][0]}"></div><small class="who">${who}</small><h3>${works[k][0]}${arrow}</h3><div class="part"><small>${t('akamiの担当','Our part')}</small>${steps[1]}</div></a>`;
const mail=()=>`<div class="ask">${askButton()}</div>`;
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
const path=()=>`<ol class="path"><li>${ico.talk}<b>${t('決める','Decide')}</b></li><li>${ico.make}<b>${t('作る','Build')}</b></li><li>${ico.loop}<b>${t('動かす','Run')}</b></li></ol>`;
const steps3={ichigeki:()=>[t('出走データ','Race entries'),t('予測AIの<wbr>開発と運用','Prediction AI'),t('一撃くんで配信','Ichigeki-kun')],nankan:()=>[t('開催データ','Race data'),t('AI予想と<wbr>放送用画像','Predictions and graphics'),t('番組で放送','On air')]};
const clients=()=>`<div class="clients">${client('ichigeki',t('株式会社ネプラス　／　ボートレース予想サービス','Neplus · Boat racing predictions'),steps3.ichigeki())}${client('nankan',t('スカパー！　／　地方競馬の専門チャンネル','SKY PerfecTV! · Regional horse racing'),steps3.nankan())}</div>`;
const LABLINE=()=>t('AIで試したことと、その結果','What we tried with AI, and what came of it');
const head=(name,more,key,line='')=>`<div class="sectionHead"><h2${line?' class="withline"':''}>${name}${line?`<span>${line}</span>`:''}</h2>${link(key,more)}</div>`;
function home(){
 return `<section class="open">
 <div><h1>${t('AIが働く会社','AI at work')}<span>${t('。','.')}</span></h1><p class="what">${t('AIで動く仕事と<wbr>サービスを作ります。','We build work and services that run on AI.')}</p><div class="desk"><p class="say assistant">${t('akamiのAIがお話を伺います。<br>AIに任せたい仕事を教えてください。','I’m akami’s AI.<br>What work would you hand to AI?')}</p><button class="write" onclick="openChat()"><span>${t('相談を書く','Write to our AI')}</span><i>${arrow}</i></button></div></div>
 </section>
 <section id="offer" class="offer"><ul class="shows">
<li><small>${t('進め方','How it works')}</small><a class="pic way" href="${url('about')}">${path()}</a><a class="can1" href="${url('about')}">${t('経営者と進めるAI顧問','AI advisory for company leaders')}${arrow}</a></li>
<li><small>${t('提供先','Clients')}</small><div class="pic two">${['ichigeki','nankan'].map(k=>`<a href="${url(k)}"><img src="assets/${works[k][3]}" alt="${works[k][0]}"></a>`).join('')}</div><a class="can1" href="${url('works')}">${t('予測AIの開発と運用','Building and running prediction AI')}${arrow}</a></li>
<li><small>${t('自社サービス','Our own')}</small><div class="pic products">
 <a href="${url('mikomi')}"><span class="mk"><img src="assets/logo.svg" alt="">${works.mikomi[0]}</span></a>
 <a href="${url('wagaya')}"><span class="wg"><img src="assets/wagaya-cat.webp" alt="">${works.wagaya[0]}</span></a>
</div><a class="can1" href="${url('works')}">${t('AIを使った自社サービス','Our AI services')}${arrow}</a></li></ul></section>
 <section class="rule">${head('Lab',t('記事一覧','All notes'),'lab',LABLINE())}${['talk','check','study'].map(story).join('')}</section>
 <section class="rule">${head('About',t('事業の詳細','Our business'),'about')}<dl class="corp">
 <dt>${t('会社名','Name')}</dt><dd>${t('akami株式会社','akami Inc.')}</dd>
 <dt>${t('代表','Founder')}</dt><dd>${t('代表取締役　安東 卓也','Takuya Ando, Representative Director')}</dd>
 <dt>${t('設立','Established')}</dt><dd>${t('2020年10月26日','26 October 2020')}</dd>
 <dt>${t('所在地','Location')}</dt><dd>${t('福岡県糟屋郡新宮町','Shingu, Fukuoka, Japan')}</dd>
 <dt>${t('事業','Business')}</dt><dd>${t('予測AIの開発・運用、企業のAI活用支援、自社サービスとゲームの開発','Prediction AI, AI adoption support, our own services and games')}</dd></dl></section>`
}
function about(){
 return `<div class="inner about"><h1 class="title">About</h1>
 <h2>${t('会社ごと、AIで動くように変える','Bring AI into the whole company')}</h2><ol class="path five"><li>${ico.talk}<b>${t('相談','Talk')}</b><small>${t('実データは不要','No real data needed')}</small></li><li>${ico.found}<b>${t('試す','Trial')}</b></li><li>${ico.sheet}<b>${t('決める','Decide')}</b><small>${t('見積もり','Quote')}</small></li><li>${ico.make}<b>${t('作る','Build')}</b></li><li>${ico.loop}<b>${t('動かす','Run')}</b></li></ol>${mail()}
 <h2>${t('予測AI','Prediction AI')}</h2>${clients()}
 <h2>${t('会社概要','Company')}</h2><dl class="corp">
 <dt>${t('会社名','Name')}</dt><dd>${t('akami株式会社','akami Inc.')}</dd>
 <dt>${t('代表','Founder')}</dt><dd>${t('代表取締役　安東 卓也','Takuya Ando, Representative Director')}</dd>
 <dt>${t('設立','Established')}</dt><dd>${t('2020年10月26日','26 October 2020')}</dd>
 <dt>${t('所在地','Address')}</dt><dd>${t('福岡県糟屋郡新宮町下府5丁目5番12号','5-5-12 Shimonofu, Shingu-machi, Kasuya-gun, Fukuoka, Japan')}</dd></dl>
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
function checkStory(){return `<picture><source media="(prefers-reduced-motion:reduce) and (max-width:760px)" srcset="assets/mugi-phone-still.jpg"><source media="(prefers-reduced-motion:reduce)" srcset="assets/mugi-still.jpg"><source media="(max-width:760px)" srcset="assets/mugi-phone.webp"><img src="assets/mugi.webp" alt="${t('動くむぎのスタンプ24点','24 animated stickers of Mugi')}"></picture>`+report(
 t('家の猫「むぎ」の写真から、毎日使える動くスタンプを作れるか試したかった。','We wanted to see whether photos of Mugi, our cat at home, could become animated stickers for everyday chats.'),
 t('写真4枚をもとに、AIで24のポーズを描き、1点ずつ動かした。文字は読みやすいように最後に重ねた。','Starting from four photos, AI drew 24 poses and animated each one. The text was added last to keep it easy to read.'),
 t('LINEスタンプとして販売中。ほかの動物にも広げ、「akami スタジオ」には50作品以上が並んでいる。','The set is on sale as LINE stickers. We went on to other animals, and akami Studio now has more than 50 sets.'))+link('https://store.line.me/stickershop/product/36253467/ja',t('むぎのスタンプ','Mugi stickers'))+link('https://store.line.me/stickershop/author/6588295/ja',t('LINE STOREの「akami スタジオ」','akami Studio on LINE STORE'))+link('wagaya',t('犬や猫の写真で作る「わがやスタンプ」','Make a set with Wagaya Stamp'))}
const meter=(name,rows)=>`<div class="meter"><h2>${name}</h2>${rows.map(([n,v,on])=>`<div class="bar${on?' on':''}"><span>${n}</span><i><b style="width:${v*100}%"></b></i><strong>${v.toFixed(2)}</strong></div>`).join('')}</div>`;
function studyStory(){return meter(t('値段を変えたときの反応','Response to price changes'),[[t('人とAI','People and AI'),.98,1]])+meter(t('商品ごとの買われやすさ','Appeal of each product'),[[t('人と人','People and people'),.84],[t('人とAI','People and AI'),.65,1]])+`<small class="who">${t('数字は相関。1に近いほど傾向が似ている　／　「人と人」は、同じ100人を半分ずつに分けて比べた値','Correlation: closer to 1 means a more similar pattern · “People and people” compares two halves of the same 100 people')}</small>`+report(
 t('ミコミは、AIの仮想回答で企画への反応を調べるサービス。人の答えとどのくらい傾向が合うかを確かめたかった。','Mikomi uses simulated answers to explore reactions to an idea. We wanted to see how closely those answers follow real ones.'),
 t('実在の100人が40商品を「買う・買わない」で答えた公開データ（Twin-2K-500）を使用。同じ商品と値段をAIにも見せ、4,000件の回答を比べた。','We used Twin-2K-500, a public dataset in which 100 people judged 40 products. AI saw the same products and prices, and we compared 4,000 answers.'),
 t('値段が上がると買う気が下がる流れは、人とよく似ていた。商品ごとの買われやすさは、人どうしが0.84、人とAIが0.65。この結果をもとに、ミコミは案どうしを比べる道具として作っている。','Interest fell with price much as it did for people, with a correlation of 0.98. For product appeal, two groups of people matched each other at 0.84, and AI matched people at 0.65. Mikomi builds on this as a tool for comparing ideas with one another.'))+link('mikomi',works.mikomi[0])}
function drawStory(){return `<img src="assets/hiraku.jpg" alt="${t('ひらく','Hiraku')}">`+report(
 t('画像生成AIを使わず、AIが書いたプログラムだけでどこまで絵になるか試したかった。','We wanted to see how far a painting could go using only a program written by AI, with no image generator.'),
 t('紙の凹凸と、そこに残るパステルの粒を1画素ずつ計算して夕景を描いた。描くAIと確かめるAIは分けた。','The program calculates the grain of the paper and the pastel left on it, pixel by pixel. One AI painted and others reviewed.'),
 t('2,560×1,440の絵が約3秒で描き上がる。','It draws a 2,560 × 1,440 picture in about three seconds.'))+link('manga',t('読み切り漫画「最後の一字」','The Last Character, a manga drawn in code'))}
function mangaStory(){return `<div class="manga">${[1,2,3,4,5,6,7,8].map(n=>`<img src="assets/ichiji-${n}.webp" width="1200" height="1701" ${n>2?'loading="lazy"':''} alt="${t('最後の一字　'+n+'ページ','The Last Character, page '+n)}">`).join('')}</div><small class="who">${t('全8ページ　／　右から左へ読みます','Eight pages, in Japanese · Read right to left')}</small>`+report(
 t('画像生成AIを使わず、AIが書いたプログラムだけで、漫画を1本通して描けるか試したかった。','We wanted to see whether a program written by AI could draw a complete manga, with no image generator.'),
 t('AIに仕事を取られた校正者の話をAIが書き、本棚や手、表情まで、40コマの絵をすべてプログラムにした。','AI wrote a story about a proofreader who lost his job to AI, then turned all 40 panels into code, down to the bookshelves, hands and faces.'),
 t('全8ページの読み切りになった。プログラムなので、40コマは16秒で描き直せる。','The result is a complete eight-page story. Because it is code, all 40 panels can be redrawn in 16 seconds.'))+link('wind',t('漫画の一場面「風」','Manga scene · Wind'))+link('storm',t('漫画の一場面「嵐」','Manga scene · Storm'))}
function studioStory(){return `<picture><source media="(max-width:760px)" srcset="assets/studio-phone.jpg"><img src="assets/studio.jpg" alt="${t('コマドリの画面','The Komadori screen')}"></picture><small class="who">${t('制作中の連載『阿の字の旅』　／　絵柄の学習に『ブラックジャックによろしく』佐藤秀峰 を使用','Our series in progress · Drawing style trained on Give My Regards to Black Jack by SHUHO SATO')}</small>`+report(
 t('漫画には企画、ネーム、作画、写植と多くの工程がある。AIで連載を続けられる道具がほしかった。','Manga takes many steps, from planning and layouts to art and lettering. We wanted a tool that could keep a series going with AI.'),
 t('企画会議から書き出しまでを1つの画面にまとめた。登場人物は設定画を決め、どのコマでも同じ顔と服装になるようにした。','We put every step from story meeting to export on one screen. Each character has a reference drawing to keep the face and clothes consistent.'),
 t('不良と狛犬が旅をする『阿の字の旅』が、第7話まで、112ページ、466コマになった。','Our series about a delinquent and a stone guardian dog has reached episode seven, with 112 pages and 466 panels.'))+link('manga',t('読み切り漫画「最後の一字」','The Last Character, a manga drawn in code'))}
function siteStory(){return `<img src="assets/top-20261228.jpg" alt="${t('いまのトップ','The current top page')}">`+report(
 t('公式サイトを、AIが働く会社だと伝わるものに作り直したかった。','We wanted to rebuild our website so that it presents us as a company where AI works.'),
 t('AIが案を作り、ミコミで経営者役のAIに見せて直すことを4回くり返した。何を載せるかは社長が決めた。','AI drafted the pages, showed them to simulated business owners in Mikomi and revised them, four times over. Our founder decided what to include.'),
 t('会社の説明を減らし、実際に動いているサービスを先に見せる形になった。','The result says less about us and shows the services we run first.'))+link('mikomi',works.mikomi[0])}
function gpuReport(){return report(
 t('社内のAIを動かすサーバーを、使い方に合った速い構成にしたかった。','We wanted the fastest setup for each way we use our in-house AI server.'),
 t('AMD Radeon AI PRO R9700を4枚使い、エンジンからモデルの設定まで組み合わせた2つの構成を測った。','Using four AMD Radeon AI PRO R9700 cards, we measured two complete setups, each with its own engine and model settings.'),
 t('1人で使うなら構成Bが早く返り始め、2人同時なら構成Aが多く生成できた。','For one user, setup B started answering sooner. For two at once, setup A generated more.'))}
const privacy=()=>'<div class="inner"><h1 class="title">'+t('個人情報の扱い','Privacy')+'</h1><dl class="corp">'+[
 [t('情報','What we receive'),t('相談のチャットに入力いただいたお名前、メールアドレス、会話の内容。その後のメールのやり取り。','Your name, email address and conversation in the chat, and any emails that follow.')],
 [t('目的','How we use it'),t('ご相談への対応と、ご連絡。','To handle your inquiry and contact you.')],
 [t('保存','Storage'),t('チャットの返事はAIが書きます。保存と返事の作成には、国外を含むクラウドサービスを使います。チャットの会話は6か月後に削除します。','AI writes the chat replies. We use cloud services, which may be outside Japan, to store messages and write replies. Chat conversations are deleted after six months.')],
 [t('提供','Sharing'),t('法令にもとづく場合を除き、ご本人の同意なく提供しません。','We do not share it without your consent unless the law requires it.')],
 [t('ご請求','Your requests'),t('開示・訂正・削除のご希望は、相談のチャットからお知らせください。ご本人と確かめたうえで対応します。','Tell us in the chat. We will respond after confirming your identity.')],
 [t('運営者','Operator'),t('akami株式会社　代表取締役 安東 卓也<br>福岡県糟屋郡新宮町下府5-5-12','akami Inc. · Takuya Ando, Representative Director<br>5-5-12 Shimonofu, Shingu-machi, Kasuya-gun, Fukuoka, Japan')]
].map(([a,b])=>'<dt>'+a+'</dt><dd>'+b+'</dd>').join('')+'</dl></div>';
const past=()=>'<section class="past"><h2>'+t('過去の実績','Past work')+'</h2><div>'+[
 ['AI',[['アパレル向けAI','AI for apparel'],['棚割りの最適化','Shelf layout optimization'],['面接の採点','Interview scoring'],['帳票の読み取り','Document reading'],['リアルタイム翻訳','Real-time translation'],['教師データ作成ソフト','Training data software'],['絵画のAI','AI for painting']]],
 [t('Web・アプリ','Web and apps'),[['建設機械のオークションサイト','Construction machinery auctions'],['英単語の学習アプリ','Vocabulary learning app'],['Webシステムの開発','Web systems'],['Webサイトの制作','Websites']]],
 [t('インフラ・研究開発','Infrastructure and R&D'),[['医療系システムのインフラ','Infrastructure for medical systems'],['IoT機器の研究開発','IoT device R&D'],['業務の自動化','Business process automation']]]
].map(([h,l])=>'<div><h3>'+h+'</h3><ul>'+l.map(x=>'<li>'+t(...x)+'</li>').join('')+'</ul></div>').join('')+'</div></section>';
