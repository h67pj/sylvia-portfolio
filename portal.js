'use strict';
const $ = (s,el=document)=>el.querySelector(s);
const $$ = (s,el=document)=>[...el.querySelectorAll(s)];
const email = "syyyyyy0612@gmail.com";
const phone="15073904082";
const languageKey="sylvia-locale-v2";
let en=true;
try {en=localStorage.getItem(languageKey)!=='zh'} catch{}
const t=(cn,eng)=>en?eng:cn;
const app=$('#app'),header=$('#header'), viewer=$('#lightbox'),cv=$('#resume');
const lowMotion=matchMedia('(prefers-reduced-motion: reduce)');
const symbols={
  download:'<path d="M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5"/>',
  menu:'<path d="M3 8h18M3 16h18"/>',
  close:'<path d="m5 5 14 14M5 19 19 5"/>',
  doc:'<path d="M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h6"/>',
  phone:'<path d="M7.9 3H4.5C3.25 3 2.6 3.9 2.8 5.3c1 8.3 7.6 14.9 15.9 15.9 1.4.2 2.3-.45 2.3-1.7V16a1.6 1.6 0 0 0-1.2-1.6l-3.4-.9a1.5 1.5 0 0 0-1.5.4l-1.6 1.6a15.1 15.1 0 0 1-4.8-4.8l1.6-1.6c.4-.4.6-1 .4-1.5l-1-3.4A1.6 1.6 0 0 0 7.9 3Z"/>',
  mail:'<rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"/>',
  pin:'<path d="M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0z"/><circle cx="12" cy="10" r="2.5"/>',
  globe:'<circle cx="12" cy="12" r="9.6"/><ellipse cx="12" cy="12" rx="4.4" ry="9.6"/><path d="M2.4 12h19.2"/>',
  play:'<path fill="currentColor" stroke="none" d="M6 3v18l15-9z"/>',
  zoom:'<circle cx="10.5" cy="10.5" r="7.25"/><path d="M15.6 15.6 21 21M7.5 10.5h6M10.5 7.5v6"/>',
  pic:'<rect x="2" y="3" width="20" height="18" rx="2.5"/><path d="m3 17 6-6 4 4 3-3 6 6"/><circle cx="16" cy="8" r="1.7"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx=".7"/><rect x="14" y="3" width="7" height="7" rx=".7"/><rect x="3" y="14" width="7" height="7" rx=".7"/><rect x="14" y="14" width="7" height="7" rx=".7"/>',
  prev:'<path d="m15 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>',
  pause:'<path stroke-width="3.6" d="M8 5v14m8-14v14"/>'
};
function icon(name){return `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symbols[name]}</svg>`}
const daisy=`<img class="daisy" alt="" src="flower.svg" width="36" height="36">`;
const imageSizes={"50":[1125,1500],"IMG_3259":[960,1909],"IMG_3263":[960,1716],"IMG_3268":[960,1835],"102":[1054,1492],"53":[1280,960],"96":[1697,2400],"46":[1125,1500],"67":[1500,843],"68":[1500,844],"95":[1697,2400],"m4.7":[1440,810],"37":[742,1500],"101":[1054,1492],"120":[1061,1500],"h15":[1480,833],"m8.4":[1440,810],"h9":[1480,833],"79":[1500,844],"70":[1500,844],"54":[1086,1448],"112":[1672,941],"IMG_3262":[960,1725],"81":[1500,844],"h25":[1480,833],"47":[1500,996],"39":[733,1500],"77":[1500,844],"97":[1055,1491],"h24":[1480,833],"h14":[1480,833],"113":[1693,929],"m26.9":[1440,810],"100":[1054,1492],"IMG_3267":[960,1795],"p90":[1440,810],"IMG_3258":[960,1817],"92":[1698,2400],"m15.8":[1440,810],"IMG_3260":[960,1913],"118":[1061,1500],"40":[1100,1100],"IMG_3266":[960,1805],"99":[1055,1491],"94":[1697,2400],"91":[1698,2400],"24":[1079,1484],"42":[1125,1500],"29":[736,1500],"h17":[1480,833],"72":[1500,844],"61":[1500,844],"119":[1061,1500],"75":[1500,844],"98":[1055,1491],"56":[1500,844],"IMG_3257":[960,1826],"90":[1698,2400]};
Object.assign(imageSizes,{
 "fire-title":[1920,1080], plan:[1920,1080], mix:[1920,1200], blender:[1920,1200],
 silk:[1920,1080], kiln:[1920,1200], workshop:[1920,1200]
});
const photo=(id,desc='',immediate=false)=>`<img src="assets/photo/${id}.webp" width="${imageSizes[id][0]}" height="${imageSizes[id][1]}" alt="${desc}" decoding="${immediate?'sync':'async'}" loading="${immediate?'eager':'lazy'}">`;
let all=[], page='', gallery=[], frameIdx=0, release=()=>{}, noticeTimer, closeDiary=()=>{};
const group = id=>id==='campus'?'about':id==='mango'||id==='report'?'internships':'gallery';
function art(p){
 return `<div class="art art-${p.id}">${photo(p.cover[0],'',true)}</div>`;
}
function galleryHTML(items,format=''){
 return `<div class="gallery ${format}">${items.map(([id,cap,tone,tag],k)=>{
 let i=gallery.push([id,cap])-1;
 return `<figure>${tag?indexStrip(tag,tone,k):''}<button data-img="${i}" aria-label="${t("查看大图","Enlarge")} · ${cap}">${photo(id,cap)}<span>${icon("zoom")}</span></button><figcaption>${cap}</figcaption></figure>`
 }).join('')}</div>`
}
function clip(src,poster,caption){
 return `<figure class="film"><div class="player"><video controls playsinline preload="none" poster="assets/photo/${poster}.webp" aria-label="${caption}" src="assets/film/${src}.mp4"></video><button data-action="play" class="watch" aria-label="${t("播放视频","Play video")}"><span>${icon("play")}</span></button></div><figcaption>${caption}</figcaption></figure>`
}
function character(win){
 return galleryHTML([[win?72:70,t('平面设定','2D study')+" · "+(win?t("得意","A win"):t("失落","A loss"))],[win?77:75,t("立体设定","3D study")+" · "+(win?t("得意","A win"):t("失落","A loss"))]],'designs compare')
}
function widget(which){
 if(which==='characters')return `<div class="switch"><button data-state="win" aria-pressed="true">${t("挑战成功","Win")}</button><button data-state="loss" aria-pressed="false">${t("挑战失手","Loss")}</button></div><div class="character" aria-live="polite">${character(true)}</div>`;
 if(which==='adapt')return `<div class="adapts"><figure><figcaption>${t("短视频开场","Short video hook")}</figcaption><blockquote lang="en">“Everyone on my feed is getting somewhere. Today, I’m taking ten minutes to get back to myself.”</blockquote></figure><figure><figcaption>${t("社媒挑战招募","Challenge invitation")}</figcaption><blockquote lang="en">“Same window. Same morning light. No filter. Want to keep a 56-day skin diary with me?”</blockquote></figure></div>`;
 if(which==='sign')return clip("sign",24,t("手言集 · 团队原型演示","Hands in Conversation · Team prototype walkthrough"));
 return '';
}
function sections(parts){
 return parts.map(s=>`<section class="part">
 <h2>${s.heading}</h2>${s.body?`<p>${s.body}</p>`:''}
 ${s.images?galleryHTML(s.images,s.format):''}
 ${s.widget?widget(s.widget):''}
 ${s.links?`<div class="moreLinks">${s.links.map(([n,href])=>`<a href="${href}" class="pill" target="_blank" rel="noopener noreferrer">${n}</a>`).join('')}</div>`:''}</section>`).join('')
}
function showImage(idx){
 const imgs=$$('[data-img]',app).map(b=>Number(b.dataset.img)),pos=imgs.indexOf(idx);
 if(pos<0||!imgs.length)return;
 frameIdx=pos;
 const [id,cap]=gallery[idx];
 viewer.innerHTML=`<button class="round close" data-action="dismiss" aria-label="${t("关闭","Close")}">${icon("close")}</button>
 <div class="light-wrap"><button class="inspect" data-action="magnify" aria-label="${t('放大或缩小','Zoom in or out')}">${photo(id,cap,true)}</button></div>
 <div class="light-tools">${imgs.length>1?`<button class="round" data-action="prev" aria-label="${t('上一张','Previous image')}">${icon('prev')}</button>`:""}<p>${cap}<small>${pos+1} / ${imgs.length}</small></p>${imgs.length>1?`<button class="round" data-action="next" aria-label="${t('下一张','Next image')}">${icon('next')}</button>`:""}</div>`;
 if(!viewer.open)viewer.showModal();
 viewer.setAttribute("aria-label",cap);
 $('.close',viewer).focus({preventScroll:true});
}
function cycle(dir){
 const imgs=$$('[data-img]',app);
 if(!imgs.length)return;
 showImage(+imgs[(frameIdx+dir+imgs.length)%imgs.length].dataset.img)
}
function clock(){
 const el=$('.local time');
 if(el)el.textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',hourCycle:'h23',timeZone:'Asia/Shanghai'}).format(new Date());
}
setInterval(clock,15000);
let ac,master,soundOn=false,soundTimer;
function audioLabel(){
 let btn=$('.audio');if(!btn)return;
 btn.setAttribute('aria-pressed',String(soundOn));btn.setAttribute('aria-label',soundOn?t('关闭音乐','Turn off sound'):t('开启音乐','Turn on sound'));
 btn.innerHTML=`<span class="waves" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>${soundOn?t("关闭音乐","Sound off"):t("开启音乐","Sound on")}`
}
function chime(){
 if(!ac||!soundOn)return;
 const tones=[293.66,369.99,440,554.37,659.25,493.88,329.63,246.94];
 const now=ac.currentTime;
 const key=Math.floor(Math.random()*tones.length);
 for(const [i,offset] of [0,2,3].entries()){
  const o=ac.createOscillator(),g=ac.createGain(),time=now+offset*.36;
  o.type='sine';o.frequency.value=tones[(key+offset)%8]*(i===2?.5:1);
  g.gain.setValueAtTime(0,time);g.gain.linearRampToValueAtTime(.055,time+.085);
  g.gain.exponentialRampToValueAtTime(.0001,time+5.5);o.connect(g).connect(master);
  o.start(time);o.stop(time+5.7);
 }
}
async function sound(){
 try{
  if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=0;master.connect(ac.destination)}
  await ac.resume();soundOn=!soundOn;
  master.gain.setTargetAtTime(soundOn?1:0,ac.currentTime,.12);
  clearInterval(soundTimer);
  if(soundOn){chime();soundTimer=setInterval(chime,3600)}
  audioLabel();
 }catch{toast(t("此浏览器无法开启声音","Audio unavailable in this browser"))}
}
function toast(s){const el=$('#notice');(cv.open?cv:document.body).append(el);el.textContent=s;el.classList.add('show');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>el.classList.remove('show'),2600)}
async function copyContact(el){
 const row=el.closest('.address'),call=el.dataset.kind==='phone';
 const value=call?phone:email;
 let done=false;
 try{await navigator.clipboard.writeText(value);done=true}catch{
  const field=document.createElement('textarea');
  field.value=value;field.setAttribute('readonly','');field.style.position='fixed';
  cv.append(field);field.select();try{done=document.execCommand('copy')}catch{}field.remove();
 }
 if(!done){
  const range=document.createRange();range.selectNodeContents($('a span',row));
  const sel=getSelection();sel.removeAllRanges();sel.addRange(range);
 }
 toast(done?(call?t("电话已复制","Phone number copied"):t("邮箱已复制","Email copied")):t("已选中，请手动复制","Text selected. Copy to continue."));
}
function storyArt(p){
 if(p.video)return clip(p.video,p.cover[0],p.heroCaption);

 if(p.posters)return galleryHTML(p.posters,"prints")+`<p class="credit">${p.heroCaption}</p>`;
 if(p.id==='report')return galleryHTML([[40,p.heroCaption]],"solo");
 return '';
}
function story(p){
 const mode=group(p.id);
 const peers=all.filter(q=>group(q.id)===mode);
 const next=peers[(peers.indexOf(p)+1)%peers.length];
 const nextLink=peers.length===1?'':mode==='gallery'&&next===peers[0]?
  `<a class="next-story" href="#archive"><span>${t('下一个项目','Next project')}</span>${t('创意相册','Sketchbook')}</a>`:
  `<a class="next-story" href="#case/${next.id}"><span>${mode==='internships'?t("另一段经历","Other experience"):t("下一个项目","Next project")}</span>${next.title}</a>`;
 return `<article class="story paper story-${p.id}"><div class="wrap">
 <div class="prelude">${back()}<span>${p.label}</span></div>
 <h1>${p.title}</h1><p class="lead">${p.summary}</p>
 ${p.role?`<div class="byline"><span>${p.role}</span><span>${p.year}</span></div>`:''}
 ${storyArt(p)}
 ${p.brief?`<dl class="brief">${[[mode==="internships"?t("这段经历","Context"):t("项目背景","The brief"),p.brief],[t("我负责什么","My role"),p.contribution],[t("完成了什么","Outcome"),p.outcome]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
 <div class="section-title">${t("创作思路与过程","Process")}</div>
 ${sections(p.parts)}`:''}
 <div class="after">${back()}${nextLink}</div>
 </div></article>`
}
function archive(){
 return `<article class="story book paper"><div class="wrap">
 <div class="prelude">${back()}<span>${t("平面设计 / 交互原型","Print / Interactive prototypes")}</span></div>
 <h1>${t("创意相册","Sketchbook")}</h1><p class="lead">${t("女书、风雨桥、瓷器、脐橙，还有一双用来交流的手。","A collection of scripts, bridges, ceramics, oranges and hands that speak.")}</p>
 ${sections(collection(t))}<div class="after">${back()}<a class="next-story" href="#case/hbn"><span>${t("下一个项目","Next project")}</span>${all.find(p=>p.id==="hbn").title}</a></div>
 </div></article>`;
}


// Each story belongs to a single space. Aliases keep old application links usable.
const destinations=()=>[
 ['about','About Me','关于我','person'],
 ['gallery','Project Experience','项目经历','folder'],
 ['internships','Internship Experience','实习经历','case']
];
const bits=()=>[
 ['education','Education','教育背景'],
 ['daily','Daily Me','日常相册'],
 ['case/campus','Social Media','社媒运营'],
 ['resume','Resume','个人简历']
];
Object.assign(symbols,{
 person:'<circle cx="12" cy="7" r="4"/><path d="M4 21v-1.6a8 6.2 0 0 1 16 0V21"/>',
 folder:'<path d="M2 18.5V5a2 2 0 0 1 2-2h5l3 3h8a2 2 0 0 1 2 2v10.5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2ZM2 10h20"/>',
 case:'<rect x="2" y="7" width="20" height="14" rx="2.5"/><path d="M8 7V4a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 16 4v3M2 12q10 4 20 0m-10 1v3"/>',
 door:'<path d="M3 21h18m-16 0V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17M6 3l8 3v15m-3-9v1"/>',
 grass:'<path d="M12 21v-6c0-6 4-10 10-12C19 12 19 16 12 16M11 18C5 18 4 14 2 7c4 1 9 4 9 11"/>'
});
function sectionName(key){
 return ({home:t('首页','Home'),meadow:t('草地','Meadow'),about:t('关于我','About Me'),internships:t('实习经历','Internship Experience'),gallery:t('项目画廊','Project Experience'),archive:t('创意相册','Sketchbook')})[key];
}
function headerView(){
 const inStory=page.startsWith('case/')||page==='archive';
 header.dataset.style=inStory?'solid':page==='gallery'?'exhibition':'scape';
 header.className='';
 const nav=[['home','Home','首页','door'],['meadow','Meadow','探索草地','grass'],...destinations()];
 const here=inStory?group(page.substring(5)):page;
 header.innerHTML=`<a class="logo" href="#home" aria-label="Sylvia Sun · ${sectionName('home')}">${daisy}Sylvia Sun</a>
 <div class="actions">
 <button class="contact-trigger" data-info="contact" aria-haspopup="dialog" aria-controls="resume" title="${t('联系我','Contact me')}" aria-label="${t('联系我','Contact me')}">${icon('mail')}</button>
 <button class="audio" data-action="sound"></button>
 <button class="lang" data-action="language" aria-label="${t('Switch to English','切换到中文')}">${icon('globe')}${t('EN','中文')}</button>
 <button data-action="menu" class="compass" aria-label="${t('菜单','Menu')}" aria-expanded="false" aria-controls="map">${icon('menu')}</button>
 </div>
 <nav id="map" hidden aria-label="${t('网站导航','Navigation')}">
 ${nav.map(([k,e,c,i])=>`<a href="#${k}" ${here===k?'aria-current="page"':''}>${icon(i)}${t(c,e)}</a>`).join('')}
 <button data-info="resume">${icon('doc')}${t("个人简历","Resume")}</button>
 <button data-info="contact">${icon('mail')}${t("联系我","Contact")}</button>
 </nav>`;
 audioLabel();
}
function toggleMenu(open){
 const b=$('.compass');if(!b)return;
 $('#map').hidden=!open;b.setAttribute('aria-expanded',String(open));
 b.innerHTML=icon(open?'close':'menu');
}
function back(){
 const id=group(page.slice(5));
 return `<a class="back" href="#${id}">${id==='gallery'?orbitIcon:icon('prev')}${id==='gallery'?t('返回画廊','Back to gallery'):id==='about'?t('返回野餐布','Back to About Me'):t('返回实习经历','Back to internships')}</a>`;
}
function sceneFoot(target='meadow'){
 return `<div class="sceneFoot">
 <span class="local">${icon('pin')}${t("长沙","Changsha")}<time></time></span>
 <a class="sceneNav" href="#${target}">${target==='gallery'?orbitIcon+t("精选案例","Selected work"):icon("prev")+(target==='home'?t("返回首页","Back home"):t("返回草地","Back to meadow"))}</a>
 ${target==='gallery'?'':`<button data-info="contact">${icon("mail")}${t("联系我","Get in touch")}</button>`}
 </div>`;
}
const tabletSize='(min-aspect-ratio: 2/3) and (max-aspect-ratio: 1/1)';
function sceneImage(wide,tall){
 const tablet=wide==='cloth'?`<source media="${tabletSize}" srcset="assets/tablet.webp">`:'';
 return `<picture>${tablet}<source media="(max-aspect-ratio: 1/1)" srcset="assets/${tall}.webp"><img fetchpriority="high" alt="" src="assets/${wide}.webp" width="1672" height="941" draggable="false"></picture>`;
}
function home(){
 return `<section class="world gateway" aria-label="${sectionName('home')}">
  <div class="gateway-plane">
   ${sceneImage("gate","vertical")}
   <a href="#meadow" class="entrance" aria-label="${t('走进草地','Enter the meadow')}">
    <span class="sunbeam"></span>
    <span class="door-leaf" aria-hidden="true"></span>
    <span class="door-invite"><span lang="en">Come in</span></span>
   </a>
  </div>
  <canvas class="air" aria-hidden="true"></canvas>
  <div class="title-block">
   <div class="insignia" lang="en"><span>Sylvia’s</span><h1>Portfolio</h1>
    <svg class="slipstream" viewBox="0 0 250 100" aria-hidden="true">
     <path d="M3 84C43 87 135 44 104 28C86 20 83 59 123 58S184 37 211 18" fill="none" stroke="currentColor" stroke-linecap="round" stroke-dasharray="4 6" stroke-width="1.25"/>
    </svg>
    <div class="butterfly-mark" aria-hidden="true">${wingIcon()}</div>
   </div>
   <p><b>${t("孙颖","Sylvia Sun")}</b><i></i>${t("品牌内容 · 创意策划 · AI 影像","Brand Content · Creative Strategy · AI Film")}</p>
  </div>
  ${sceneFoot('gallery')}
 </section>`
}
function meadow(){
 return `<section class="world pasture">
  <h1 class="sr-only">${t("在草地上探索 Sylvia 的作品集","Explore Sylvia’s portfolio")}</h1>
  <img alt="" class="lawn" src="assets/lawn.webp" fetchpriority="high">
  <div class="shade"></div>
  <canvas class="air" aria-hidden="true"></canvas>
  <nav class="dreams" aria-label="${t('探索入口','Choose a section')}">
   ${destinations().map(([k,e,c,i])=>`<a class="bubble bubble-${k}" href="#${k}" data-orbit="${k}"><span class="lens">${icon(i)}
    <span class="orbText"><strong lang="en">${e.replace(" Experience","<br>Experience")}</strong>${!en?`<small>${c}</small>`:''}</span></span></a>`).join('')}
  </nav>${sceneFoot("home")}
 </section>`
}
function picnic(){
 return `<section class="world picnic">
  <div class="tableau">
   ${sceneImage("cloth","blanket")}
   <div class="shade"></div>
   <div class="labels">
    ${bits().map(([k,e,c],i)=>{const tag=i===2?'a':'button';
    return `<${tag} class="keepsake item-${i}" ${i===2?'href="#case/campus"':`data-info="${k}"`}><span class="tag"><strong lang="en">${e}</strong>${en?"":`<small>${c}</small>`}</span></${tag}>`}).join('')}
   </div>
  </div>
  <div class="picnic-heading"><h1 lang="en">About Me</h1><p>${t("轻触野餐布上的物件，认识我。","Pick an object to get to know me.")}</p></div>
  ${sceneFoot()}
 </section>`
}
function internships(){
 const internships=[['mango','Mango TV','芒果 TV','AIGC 编导','AI video production'],['report','Liling Media','醴陵融媒','陶博会现场报道 · 校企合作','Ceramics expo · Student reporter']];
 return `<section class="world twilight">
 <canvas class="air" aria-hidden="true"></canvas>
 <div class="night-title"><h1 lang="en">Internship Experience</h1>${en?'':'<p>实习经历</p>'}</div>
 ${internships.map(([k,name,cn,job,role])=>`<a class="employer ${k}" href="#case/${k}" data-orbit="${k}"><span class="star"></span><span class="company">${t(cn,name)}</span><span class="role">${t(job,role)}</span></a>`).join('')}
 ${sceneFoot()}
 </section>`
}

function diary(){
 const pics=slides();
 return `<div class="diary">
 <div class="polaroids" data-rail="portraits" role="region" aria-label="${t("我的生活相册，可左右滑动","Swipe through my photo diary")}">
    <div class="album-scene">
     <div class="photo-flight"><div class="carousel" role="group" aria-label="${t('生活照','Portraits')}">
     ${pics.map(([id,name,alt],i)=>`<a class="instant card3d portrait-${id}" href="#photo" data-action="enlarge-photo" draggable="false" data-item="${i}" aria-label="${alt} · ${t('查看大图','Enlarge photo')}">
      <div class="exposure">${photo(id,alt,true)}</div>
      <div class="caption"><span>${name}</span><svg width="35" height="31" viewBox="0 0 39 33" aria-hidden="true"><path d="M19 29C0 16 0 7 7 5C11 4 16 7 18 13C19 3 33 -1 34 7C36 16 26 23 19 29Z" fill="none" stroke="#5075bb" stroke-width="1.75" stroke-linejoin="round"/></svg></div></a>`).join('')}
    </div></div>
    </div>
    ${controls(pics.length,lakeSlide,true)}
    <span class="sr-only" aria-live="polite" data-current>${pics[lakeSlide][2]}</span>
   </div>

 <div class="diary-copy">
 <h2 id="popup-title" lang="en">Daily Me</h2>
 <p>${t('嗨，我是孙颖，一个不内耗的INFP，我对世界充满好奇，也对所有富有创意与挑战性的事物感到兴奋。我认为人生就是一场勇敢的冒险，所以我来、我见、我征服。','Hi, I’m Sylvia, an INFP who doesn’t get stuck in my own head. I’m curious about the world and excited by anything that calls for creativity and a little courage. To me, life is a bold adventure. I came, I saw, I conquered.')}</p>
 <p class="mini-hint">${t('左右滑动相片，点开看大图。','Swipe through the photos. Tap to enlarge.')}</p>
 </div></div>`
}
function infoBody(key){
 if(key==='daily')return diary();
 if(key==='education')return `<h2 id="popup-title">Education</h2>
 <h3>${t("湖南师范大学","Hunan Normal University")}</h3>
 <p>${t("网络与新媒体 · 本科 · 2028 届","Internet & New Media · Class of 2028")}</p>
 <dl>
 <div><dt>${t("英语","English")}</dt><dd>${t("大学英语四、六级通过，六级 645 分","CET-4 and CET-6 passed · CET-6 score of 645")}</dd></div>
 <div class="award-list"><dt>${t("荣誉奖项","Honors & Awards")}</dt><dd><ul class="honors">
 ${[
 ["全国大学生广告艺术大赛 · 三福短视频广告","National Student Advertising Art Competition · Sanfu video ad",0],
 ["湖南省公益广告大赛 · 平面设计","Hunan Public Service Advertising Competition · Graphic design",0],
 ["中国大学生计算机设计大赛 · 微课设计","Chinese Collegiate Computing Competition · Micro-lesson design",0],
 ["米兰设计周中国高校作品展 · AIGC 动画","Milan Design Week · AI animation",0],
 ["正大杯全国大学生市场调查与分析大赛","CP Cup National College Student Market Research and Analysis Competition",1],
 ["四星大赛 · 歌星组","Four Stars Competition · Singing",1],
 ["华灿奖 ·《桥上侗乡——侗族风雨桥信息可视化设计》","Huacan Award · A visual guide to Dong wind-and-rain bridges",2],
 ["用英语讲好湖南故事 · 视频赛道","Telling Hunan’s Stories in English · Video",2],
 ["延安暑期“三下乡” · 长征国家文化公园主题调研","Yan’an summer fieldwork · Long March National Cultural Park",3]
 ].map(([cn,eng,i])=>`<li><span>${t(cn,eng)}</span><span>${[t('省级二等奖','Provincial second prize'),t('校级一等奖','University first prize'),t('省级入围','Provincial shortlist'),t('优秀实践团队','Outstanding team')][i]}</span></li>`).join('')}</ul></dd></div>
 <div><dt>${t("创作工具","Creative tools")}</dt><dd>${t('剪映、CapCut、即梦、Figma、Photoshop、Illustrator、Canva、ChatGPT','Jianying, CapCut, Jimeng, Figma, Photoshop, Illustrator, Canva, ChatGPT')}</dd></div>
 </dl>`;
 if(key==='resume')return `<div class="sheet-bar"><h2 id="popup-title">${t('个人简历','Resume')}</h2>
 <button data-action="zoom-sheet" aria-pressed="false">${icon('zoom')}<span>${t('放大','Zoom in')}</span></button>
 <a href="assets/doc/Sylvia-Sun.pdf" target="_blank" rel="noopener">${t('查看原件','Open PDF')} ↗</a></div>
 <div class="sheet-view" tabindex="0"><img src="assets/doc/resume.png" width="2041" height="2640" alt="${t('孙颖 · 内容营销简历','Sylvia Sun · Content marketing résumé in Chinese')}" draggable="false"></div>`;
 const contactRow=(kind,href,value,label)=>`<div class="address">
  <a href="${href}">${icon(kind)}<span>${value}</span></a>
  <button data-action="copy" data-kind="${kind}" aria-label="${label}" title="${label}">${icon('copy')}</button></div>`;
 return `<h2 id="popup-title">${t("联系我","Let’s talk.")}</h2>
 <p>${t("2027 年 1 月 12 日起可实习 3–6 个月","Available for 3–6 months starting January 12, 2027.")}</p>
 <p class="cities">${icon('pin')}<span>${t("长沙 · 深圳 · 广州 · 杭州 · 上海","Changsha · Shenzhen · Guangzhou · Hangzhou · Shanghai").replaceAll(" ·","\u00a0·")}</span></p>
 <div class="contact-list">
 ${contactRow('phone','tel:'+phone,phone,t("复制电话号码","Copy phone number"))}
 ${contactRow('mail','mailto:'+email,email,t("复制邮箱","Copy email"))}
 </div><a class="pill fill get-cv" href="assets/doc/Sylvia-Sun.pdf" download="内容营销简历(1).pdf">${icon('download')}${t("下载简历","Download résumé")} <span>${t("PDF","Chinese PDF")}</span></a>`
}
function zoomSheet(point){
 const sheet=$('.sheet-view',cv),button=$('[data-action="zoom-sheet"]',cv);
 const bounds=sheet.getBoundingClientRect();
 const x=point?point.clientX-bounds.left:sheet.clientWidth/2,y=point?point.clientY-bounds.top:sheet.clientHeight/2;
 const fx=(sheet.scrollLeft+x)/sheet.scrollWidth,fy=(sheet.scrollTop+y)/sheet.scrollHeight;
 const large=sheet.classList.toggle('expanded');
 sheet.scrollLeft=fx*sheet.scrollWidth-x;sheet.scrollTop=fy*sheet.scrollHeight-y;
 button.setAttribute('aria-pressed',String(large));
 button.innerHTML=(large?'−':icon('zoom'))+'<span>'+(large?t('适应宽度','Fit width'):t('放大','Zoom in'))+'</span>';
}
cv.addEventListener('click',e=>{if(e.target.matches('.sheet-view img'))zoomSheet(e)});
function dismissPanel(panel){
 if(panel!==cv||lowMotion.matches){panel.close();return}
 if(panel.classList.contains('leaving'))return;
 panel.classList.add('leaving');
 const done=()=>{if(panel.classList.contains('leaving'))panel.close()};
 Promise.allSettled(panel.getAnimations().map(a=>a.finished)).then(done);
}
cv.addEventListener('cancel',e=>{e.preventDefault();dismissPanel(cv)});
function info(key){
 cv.classList.remove('leaving');
 closeDiary();
 if(cv.contains($('#notice')))document.body.append($('#notice'));
 cv.dataset.info=key;
 cv.setAttribute('aria-labelledby','popup-title');
 cv.innerHTML=`<button class="round close" data-action="dismiss" aria-label="${t("关闭","Close")}">${icon("close")}</button>${infoBody(key)}`;
 cv.showModal();cv.scrollTop=0;
 if(key==='daily')closeDiary=setupRail();
}
cv.addEventListener('close',()=>{
 if(cv.open)return;
 cv.classList.remove('leaving');
 closeDiary();closeDiary=()=>{};
 if(cv.contains($('#notice')))document.body.append($('#notice'));
 cv.replaceChildren()
});
function target(){
 const h=location.hash.slice(1),key=({picnic:"about",work:"gallery",journey:"internships",contact:"meadow",projects:"gallery",social:"case/campus","case/orange":"archive"})[h]||h;
 return ['home','meadow','about','gallery','internships','archive'].includes(key)||all.some(p=>'case/'+p.id===key)?key:'home'
}
function siblings(){
 if(page==='archive')return 'gallery';
 if(page.startsWith("case/"))return group(page.slice(5));
 if(page==='meadow')return 'home';
 return 'meadow';
}
function render(languageOnly=false){
 all=projects(t);
 const next=target(),old=page,y=scrollY;
 release();release=()=>{};
 [viewer,cv].forEach(m=>{if(m.open)m.close()});
 gallery=[];page=next;
 document.documentElement.lang=en?'en':'zh-CN';
 document.body.dataset.page=page;headerView();
 const data=all.find(p=>('case/'+p.id)===page);
 if(page==='gallery'&&(old.startsWith('case/')||old==='archive')){
    const i=exhibition().findIndex(x=>x.link==='#'+old);if(i>=0)gallerySlide=i;
 }
 const build={home,meadow,about:picnic,internships,gallery:wall,archive};
 app.innerHTML=data?story(data):build[page]();
 document.title=(page==='home'?'':(data?.title||sectionName(page))+' · ')+t('孙颖 Sylvia Sun · 作品集','Sylvia Sun · Creative Portfolio');
 const theme={home:"#266fc2",meadow:"#556e28",about:"#354518",internships:"#04091a",gallery:"#faf8ef"};
 $('meta[name="theme-color"]').content=theme[page]||'#f8fbff';
 clock();scrollTo({top:languageOnly?y:0,behavior:'instant'});app.focus({preventScroll:true});
 const cleanup=[];
 if(page==='gallery')cleanup.push(setupRail(),skyPrint());
 if($('.air'))cleanup.push(flight($('.air'),page));
 if(data||page==='archive')cleanup.push(settlePage());
 release=()=>cleanup.forEach(stop=>stop?.());
 if(location.hash==='#contact')info("contact");
 const warm={home:['lawn'],meadow:[matchMedia(tabletSize).matches?'tablet':matchMedia('(max-aspect-ratio:1/1)').matches?'blanket':'cloth','cloudprint']}[page];
 if(warm)for(let path of warm){const asset=new Image();asset.fetchPriority="low";asset.src='assets/'+path+'.webp';}
}
let transition=null;
function change(){
 const next=target();
 if(next===page&&location.hash!=='#contact'){scrollTo({top:0,behavior:lowMotion.matches?'instant':'smooth'});return}
 const doc=document.documentElement;
 const passing=page==='home'&&next==='meadow';
 const portal=page==='meadow'&&next==='about';
 if(lowMotion.matches||!document.startViewTransition){
   render();
   if(!lowMotion.matches)app.animate?.([{opacity:.25,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'});
   return;
 }
 transition?.skipTransition();
 const backToRoom=next==='gallery'&&page.startsWith('case/');
 const toStory=page==='gallery'&&next.startsWith('case/');
 const route=passing?'enter':portal?'picnic':next==='meadow'&&page==='about'?'leave-picnic':
   backToRoom||next==='meadow'||next==='home'||page.startsWith('case/')&&!next.startsWith('case/')?'return':'forward';
 doc.dataset.path=route;
 const cover=hash=>document.querySelector('.gallery-room a[href="#'+hash+'"] .art');
 const hero=()=>$('.story .player,.story .prints,.story .solo:not(.stills) button');
 const visible=el=>{if(!el)return null;const box=el.getBoundingClientRect();return box.bottom>0&&box.top<innerHeight&&box.width>0?el:null};
 const oldPage=page;
 const from=visible(toStory?cover(next):backToRoom?hero():null);
 if(from)from.style.viewTransitionName='case-image';
 let after;
 const vt=document.startViewTransition(async()=>{
  render();
  if(from){after=visible(toStory?hero():cover(oldPage));if(after)after.style.viewTransitionName='case-image'}
  const img=after?.querySelector('img')||$('.world picture img,.story img');
  if(img&&!img.complete&&img.loading!=='lazy')await Promise.race([img.decode().catch(()=>{}),new Promise(resolve=>setTimeout(resolve,150))]);
 });
 transition=vt;
 vt.finished.finally(()=>{
  if(after)after.style.viewTransitionName='';
  if(vt===transition){transition=null;delete doc.dataset.path}
 });
}
history.scrollRestoration='manual';
addEventListener('hashchange',change);
document.addEventListener('play',e=>{if(e.target.tagName==='VIDEO'){if(soundOn)sound();e.target.closest('.player')?.classList.add('watching')}},true);
document.addEventListener('keydown',e=>{
 if(viewer.open){
  if(e.key==='ArrowRight')cycle(1);
  if(e.key==='ArrowLeft')cycle(-1);return
 }
 if(cv.open)return;
 if(e.key==='Escape'){
  if(!$('#map').hidden){toggleMenu(false);$('.compass').focus()}
  else if(page!=='home')location.hash=siblings();
 }
});
document.addEventListener('focusin',e=>{if(!header.contains(e.target))toggleMenu(false)});
document.addEventListener('click',e=>{
 if(e.target===cv||e.target===viewer){
   const r=e.target.getBoundingClientRect();
   if(e.target===viewer||e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismissPanel(e.target)
 }
 const el=e.target.closest('a,button');
 if(!e.target.closest('#map,.compass'))toggleMenu(false);
 if(!el||e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
 if(el.hasAttribute('data-info')){
  if(!$('#map').hidden){toggleMenu(false);$('.compass').focus({preventScroll:true})}
  info(el.dataset.info);return
 }
 if(el.hasAttribute('data-img'))showImage(+el.dataset.img);
 if(el.hasAttribute('data-state')){
  $$('.switch button').forEach(x=>x.setAttribute('aria-pressed',String(x===el)));$('.character').innerHTML=character(el.dataset.state==='win')
 }
 switch(el.dataset.action){
   case 'dismiss':dismissPanel(el.closest('dialog'));break;
   case 'zoom-sheet':zoomSheet();break;
   case 'menu':toggleMenu($('#map').hidden);break;
   case 'next':cycle(1);break;
   case 'prev':cycle(-1);break;
   case 'enlarge-photo':{
    e.preventDefault();openPicture();return;
   }
   case 'magnify':el.classList.toggle('large');break;
   case 'copy':copyContact(el);break;
   case 'layout':{
    indexView=!indexView;
    render();
    $('.view-switch')?.focus({preventScroll:true});
    break;
   }
   case 'play':{
    const player=el.closest('.player'),video=player.querySelector('video');
    video.play().then(()=>video.focus({preventScroll:true})).catch(()=>{player.classList.add('watching');toast(t('请使用视频左下角的播放按钮','Use the video controls below'));});break;
   }
   case 'sound':sound();break;
   case 'language':{
    en=!en;try{localStorage.setItem(languageKey,en?'en':'zh')}catch{}
    render(true);break;
   }
 }
 if(el.tagName==='A'&&el.hash&&el.getAttribute('href')?.startsWith('#')){
   toggleMenu(false);
   if(el.hash===location.hash){e.preventDefault();scrollTo({top:0,behavior:lowMotion.matches?'instant':'smooth'})}
 }
});
function openPicture(){
 const [id,name,alt]=slides()[lakeSlide];
 viewer.setAttribute("aria-label",alt);
 viewer.innerHTML=`<button class="round close" data-action="dismiss" aria-label="${t("关闭","Close")}">${icon("close")}</button>
 <div class="light-wrap"><button class="inspect" data-action="magnify" aria-label="${t('放大或缩小','Zoom in or out')}">${photo(id,alt,true)}</button></div>
 <div class="light-tools"><p>${name}</p></div>`;
 viewer.showModal();
}
render();
