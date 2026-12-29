const CHAT_API='https://akami-chat.pages.dev';
const CHAT_KEY='0x4AAAAAAHEyZ90lJ6Zk_7tV';
const askButton=()=>`<button class="mail" onclick="openChat()"><span>${t('AIに相談する','Talk to our AI')}</span>${arrow}</button>`;
let box,token='',ended=false;
const store={get:()=>{try{return sessionStorage.getItem('akami-chat')||''}catch{return ''}},set:v=>{try{v?sessionStorage.setItem('akami-chat',v):sessionStorage.removeItem('akami-chat')}catch{}}};
async function call(path,data){
 const r=await fetch(CHAT_API+'/api/'+path,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)});
 const j=await r.json().catch(()=>({error:'server'}));if(!r.ok)throw Error(j.error||'server');return j}
const trouble=e=>({human:t('確認が終わるまで少しお待ちください','Please wait for the check to finish'),name:t('お名前を入力してください','Please enter your name'),email:t('メールアドレスを確かめてください','Please check your email address'),busy:t('ただいま混み合っています。時間をおいてお試しください','We are busy right now. Please try again later'),wait:t('返事を待ってから送ってください','Please wait for the reply first')})[e.message]||t('つながりませんでした。もう一度お試しください','Something went wrong. Please try again');
const q=s=>box.querySelector(s);
let guarding;const guard=()=>!CHAT_KEY?Promise.resolve(null):guarding||=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';s.onload=()=>ok(turnstile);s.onerror=()=>{guarding=null;no(Error('load'))};document.head.append(s)});
function openChat(){
 if(!box){box=document.createElement('dialog');box.className='chat';document.body.append(box);box.addEventListener('click',e=>{if(e.target===box&&!box.classList.contains('beside'))box.close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&box.open&&box.classList.contains('beside'))box.close()})}
 token=store.get();
 if(token)call('chat',{token}).then(c=>{if(!c.open)throw Error('closed');room(c.messages)}).catch(()=>{store.set('');door()});else door();
 if(!box.open){box.classList.remove('beside');box.showModal()}
}
const top_=`<button class="x" onclick="this.closest('dialog').close()" aria-label="Close">×</button>`;
function door(){
 box.innerHTML=`${top_}<h2>${t('AIに相談する','Talk to our AI')}</h2><form class="door"><label>${t('お名前','Name')}<input name="name" autocomplete="name" maxlength="60" required></label><label>${t('メールアドレス','Email')}<input name="email" type="email" autocomplete="email" maxlength="200" required></label><input class="trap" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><div class="human"></div><p class="err" role="alert"></p><button class="go">${t('相談を始める','Start')}${arrow}</button><small>${t('会話はご相談への対応に使い、6か月後に削除します。','We use the conversation to handle your inquiry and delete it after six months.')} <a href="${url('privacy')}" onclick="this.closest('dialog').close()">${t('個人情報の扱い','Privacy')}</a></small></form>`;
 let pass='',mark;guard().then(w=>{const spot=box.querySelector('.human');if(w&&spot)mark=w.render(spot,{sitekey:CHAT_KEY,language:en?'en':'ja',size:'flexible',callback:v=>pass=v,'expired-callback':()=>pass='','error-callback':()=>{pass=''}})}).catch(()=>{if(q('.err'))q('.err').textContent=trouble({})});
 q('form').onsubmit=async e=>{e.preventDefault();if(CHAT_KEY&&!pass){q('.err').textContent=trouble({message:'human'});return}const f=new FormData(e.target),b=q('.go');b.disabled=true;q('.err').textContent='';
  try{const c=await call('start',{name:f.get('name'),email:f.get('email'),website:f.get('website'),check:pass,lang:en?'en':'ja'});token=c.token;store.set(token);room(c.messages)}
  catch(x){q('.err').textContent=trouble(x);b.disabled=false;if(mark!==undefined){pass='';turnstile.reset(mark)}}};
}
const PAGE=()=>({works:'Works',past:t('過去の実績','Past work'),ichigeki:t('一撃くん','Ichigeki-kun'),nankan:t('南関東地方競馬チャンネル','Nankan Racing Channel'),mikomi:t('ミコミ','Mikomi'),game:t('夜陣将棋','Yajin Shogi'),jurassic:t('ジュラシッククライシス','Jurassic Crisis'),lab:'Lab',check:t('LINEスタンプ','LINE stickers'),manga:t('漫画「最後の一字」','The Last Character'),studio:t('コマドリ','Komadori'),talk:t('人物映像','Talking videos'),gpu:t('AIサーバーの速度比較','AI server speed test'),collaboration:t('技術協力','Partnerships'),about:t('会社概要','About'),privacy:t('個人情報の扱い','Privacy')});
function show(page){
 if(!Object.hasOwn(PAGE(),page))return;const name=PAGE()[page];
 const a=document.createElement('button');a.type='button';a.className='goto';a.innerHTML=`<span>${name}</span>${arrow}`;a.onclick=()=>turn(page);q('.log').append(a);turn(page);requestAnimationFrame(()=>{const l=q('.log');l.scrollTop=l.scrollHeight})}
function turn(page){
 if(!box.classList.contains('beside')){box.classList.add('beside');box.close();box.show()}
 const to=url(page==='past'?'works':page),jump=()=>{if(page==='past')document.querySelector('.past')?.scrollIntoView({block:'start'})};
 if(location.hash===to)jump();else{window.addEventListener('hashchange',jump,{once:true});location.hash=to}}
function put(role,text){const p=document.createElement('p');p.className='say '+role;p.textContent=text;q('.log').append(p);p.scrollIntoView({block:'end'});return p}
function room(messages){
 ended=false;
 box.innerHTML=`${top_}<h2>${t('AIに相談する','Talk to our AI')}</h2><div class="log" aria-live="polite"></div><p class="err" role="alert"></p><form class="talk"><textarea rows="2" maxlength="600" aria-label="${t('相談内容','Message')}" required></textarea><button class="send" aria-label="${t('送る','Send')}">${arrow}</button></form><button class="end" hidden>${t('相談を終える','Finish')}</button>`;
 messages.forEach(m=>put(m.role,m.body));
 const area=q('textarea'),end=q('.end');end.hidden=!messages.some(m=>m.role==='user');area.focus();
 area.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229){e.preventDefault();q('form').requestSubmit()}};
 q('form').onsubmit=async e=>{e.preventDefault();const text=area.value.trim(),b=q('.send');if(!text||b.disabled)return;
  b.disabled=end.disabled=true;q('.err').textContent='';area.value='';const mine=put('user',text),dots=put('assistant wait','・・・');
  try{const c=await call('say',{token,text});dots.remove();c.messages.forEach(m=>{put(m.role,m.body);if(m.page)show(m.page)});end.hidden=false;if(!c.open)close_()}
  catch(x){dots.remove();if(x.message==='closed'){close_()}else{mine.remove();area.value=text;q('.err').textContent=trouble(x)}}
  b.disabled=end.disabled=false;if(!ended)area.focus()};
 end.onclick=async()=>{end.disabled=true;try{await call('end',{token});put('assistant',t('ありがとうございました。内容を確認し、必要に応じてメールでご連絡します。','Thank you. We will look at the details and email you if needed.'));close_()}catch(x){q('.err').textContent=trouble(x);end.disabled=false}};
}
function close_(){ended=true;store.set('');q('form').remove();q('.end').remove()}
