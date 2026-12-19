'use strict';
// The diary and project gallery share the same keyboard, touch and motion settings.
let lakeSlide=0, gallerySlide=0;
const orbitIcon=`<svg viewBox="0 0 24 24" fill="none" class="ico" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><ellipse cx="12" cy="12" rx="11" ry="5.2" transform="rotate(-28 12 12)"/><circle cx="12" cy="12" r="2.9" fill="currentColor"/><circle cx="4" cy="9" r="1.5" fill="currentColor" stroke="none"/></svg>`;
const slides=()=>{
 return [
 [47,"In bloom",t("手持粉色花朵的孙颖","Sylvia holding a pink flower")],
 [42,"By the lake",t("在湖边捧着花束","With a bouquet by the lake")],
 [53,"In the wind",t("草原上的侧影","A windy afternoon on the grasslands")],
 [46,"Sunlight",t("戴着草帽站在树林里","Under the trees in a sun hat")],
 [50,"A field trip",t("远山与明黄色外套","A yellow jacket against the hills")]
 ];
};
let indexView=false;
function exhibition(){
 const types={
  strategy:t("品牌策划","Brand Strategy"),
  advertising:t("广告短片","Advertising Film"),
  animation:t("AIGC 动画","AIGC Animation"),
  design:t("视觉与交互","Visual & Interactive")
 };
 const order=Object.keys(types);
 const items=all.filter(p=>group(p.id)==="gallery")
   .sort((p,q)=>order.indexOf(p.category)-order.indexOf(q.category))
   .map(p=>({link:'#case/'+p.id,title:p.title,detail:p.summary,content:art(p),tag:types[p.category],tone:p.tone}));
 items.push({link:'#archive',title:t("创意相册","Sketchbook"),detail:t("翻看女书、风雨桥、瓷器与脐橙海报，还有一款帮助人们学习手语的原型。","Illustrated stories of scripts, bridges, porcelain and oranges, plus a sign language prototype."),content:`<div class="art art-book">${[90,97,94].map(id=>photo(id,'',true)).join("")}</div>`,tag:types.design,tone:"pine"});
 return items;
}
function indexStrip(tag,tone,i){
 return `<span aria-hidden="true" class="index-strip tone-${tone}"><b>${String(i+1).padStart(2,'0')}</b>${tag}</span>`;
}
function coverLink(x,i,flat){
 return `<a href="${x.link}" class="${flat?'index-link':'mounted card3d'}" draggable="false" aria-label="${x.title} · ${x.tag}" data-item="${i}" style="--pos:${i}">
  <div class="stamp">${indexStrip(x.tag,x.tone,i)}${x.content}</div>
  ${flat?`<h2>${x.title}</h2>`:''}</a>`;
}
function controls(n,active,album){
 const prev=album?t("上一张生活照","Previous portrait"):t("上一个项目","Previous project");
 const next=album?t("下一张生活照","Next portrait"):t("下一个项目","Next project");
 return `<div class="rail-controls"><button class="nudge" data-step="-1" aria-label="${prev}">${icon("prev")}</button>
 <div class="rail-positions">${Array.from({length:n},(_,i)=>`<button data-to="${i}" aria-label="${album?slides()[i][2]:exhibition()[i].title}" aria-pressed="${i===active}"><i></i></button>`).join('')}</div>
 <button class="nudge" data-step="1" aria-label="${next}">${icon("next")}</button></div>`;
}
function wall(){
 const items=exhibition(),item=items[gallerySlide];
 const toolbar=`<div class="room-top">
  <a class="back-link" href="#meadow">${icon("prev")}${t("返回草地","Meadow")}</a>
  <div class="wall-title"><h1 lang="en">Project <em>Experience</em></h1>
   <svg class="air-trail" viewBox="0 0 109 72" fill="none" aria-hidden="true">
    <path d="M3 59C36 67 75 51 54 36C33 22 24 54 56 45C69 41 73 31 77 22" stroke="#346bb3" stroke-width="1.2" stroke-dasharray="3 5" stroke-linecap="round"/>
    <path d="M78 22C72 17 60 4 64 3C69 1 78 8 80 18C89 9 103 8 105 12C107 18 94 22 87 23C96 29 94 37 87 36C81 36 79 29 78 24C74 28 65 30 64 25C63 21 70 19 78 22Z" fill="#f8c23e"/>
   </svg>
  </div>
  <button class="view-switch" data-action="layout">${indexView?orbitIcon+t("空间画廊","Gallery"):icon('grid')+t("索引","Index")}</button>
 </div>`;
 if(indexView)return `<section class="gallery-room catalog" id="gallery">
  <div class="ambient"></div>${toolbar}
  <div class="sheets">${items.map((x,i)=>coverLink(x,i,true)).join('')}</div>
 </section>`;
 return `<section class="gallery-room" id="gallery" data-rail="work">
  <div class="ambient"></div>${toolbar}
  <div class="exhibit-space">
   <div class="carousel" role="region" aria-label="${t('向左右拖动选择作品','Drag to browse projects')}">
    ${items.map((x,i)=>coverLink(x,i,false)).join('')}
   </div>
  </div>
  <div class="room-bottom">
   ${controls(items.length,gallerySlide,false)}
   <div class="exhibit-note" aria-live="polite"><h2>${item.title}</h2><p>${item.detail}</p></div>
   <a class="pill fill open-story" href="${item.link}">${t("打开作品","View project")}<svg viewBox="0 0 24 24" class="ico" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="1.6"><path d="M3 12h17m-7-7 7 7-7 7"/></svg></a>
  </div>
 </section>`;
}
function setupRail(){
 const root=document.querySelector('#resume[open] [data-rail]')||$('[data-rail]');if(!root)return ()=>{};
 const book=root.dataset.rail==='portraits',track=$('.carousel',root),panels=$$('.card3d',track),dots=$$('[data-to]',root);
 const items=book?slides():exhibition(),n=panels.length,wrap=k=>((k%n)+n)%n;
 let goal=book?lakeSlide:gallerySlide,pos=goal,vel=0,raf,previous=0,displayed=goal,gesture=null,blockClick=false;
 const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
 function draw(){
   let w=track.offsetWidth, narrow=innerWidth<650;
   panels.forEach((panel,i)=>{
    const d=wrap(i-pos+n*.5)-n*.5, ad=Math.abs(d),side=Math.sign(d);
    let x,y,z,rx,ry,rz,alpha,scale=1;
    if(book){
     const fan=Math.min(1,ad),r=Math.sin(fan*Math.PI), pull=side*(.224*fan+.335*r);
     x=w*pull;y=w*(.062*fan-.025*r);z=-w*(.34*ad+.05*r);
     rx=1.7*fan;ry=-side*(fan*10+16*r);rz=(1-fan)*5.6+side*(16*fan+10*r);
     alpha=clamp((1.65-ad)*2.1,0,1);
    }else{
     // Leave room for the tab on the left print at desktop widths.
     const sideFit=innerWidth<980?1:clamp(.728+(innerWidth/w-2.27)*.54,.728,1);
     const arc=Math.sin(Math.min(1,ad)*Math.PI*.5);
     scale=1-(1-sideFit)*arc*arc;
     x=w*(d*.82+side*arc*(.265-(1-sideFit)*.43));
     y=w*ad*.025;z=-w*(ad*.46+ad*ad*.08);
     rx=-.8*ad;ry=-side*Math.min(47,ad*(narrow?42:39));rz=0;
     alpha=clamp((1.8-ad)*1.6,0,1);
    }
    panel.style.transform=`translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,${z.toFixed(1)}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${scale})`;
    if(!book)panel.style.setProperty('--tab-zoom',String(Math.min(1.24,1/scale)));
    panel.style.opacity=alpha;panel.style.zIndex=String(100-Math.floor(ad*24));
    panel.style.visibility=alpha<.01?'hidden':'visible';
    panel.style.setProperty('--shade',String(Math.min(book?.09:.26,ad*(book?.09:.135))));
   });
 }
 function show(){
  const idx=wrap(goal);
  dots.forEach((el,i)=>el.setAttribute('aria-pressed',String(i===idx)));
  panels.forEach((el,i)=>{el.tabIndex=i===idx?0:-1;el.setAttribute('aria-hidden',String(i!==idx));el.classList.toggle('front',i===idx)});
  if(book){lakeSlide=idx;$('[data-current]',root).textContent=items[idx][2]}
  else{
   gallerySlide=idx;
   const m=items[idx],note=$('.exhibit-note',root);
   $('h2',note).textContent=m.title;$('p',note).textContent=m.detail;
   $('.open-story',root).setAttribute('href',m.link);
   if(!lowMotion.matches&&idx!==displayed)note.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:350,easing:'ease-out'});
  }
  displayed=idx;
 }
 function tick(now){
  let dt=previous?Math.min(.034,(now-previous)/1000):1/60;previous=now;
  const omega=book?13:11;
  // Exact critically damped spring. Positions are measured in frames, not pixels.
  const x=pos-goal,q=vel+omega*x,k=Math.exp(-omega*dt);
  pos=goal+(x+q*dt)*k;vel=(vel-omega*q*dt)*k;
  if((Math.abs(goal-pos)<.001&&Math.abs(vel)<.01)||lowMotion.matches){pos=goal;vel=0;raf=null;previous=0}else raf=requestAnimationFrame(tick);
  draw();
 }
 function move(where,speed=0){
   goal=where;vel=speed;show();
   if(!raf)raf=requestAnimationFrame(tick)
 }
 function select(k){const delta=wrap(k-goal+n*.5)-n*.5;move(goal+delta)}
 const handlers=new AbortController(),on=(el,type,fn,opts={})=>el.addEventListener(type,fn,{...opts,signal:handlers.signal});
 const space=book?$('.album-scene',root):$('.exhibit-space',root);
 on(root,'click',e=>{
   const a=e.target.closest('[data-step],[data-to],[data-item]');
   if(!a)return;
   if(a.hasAttribute('data-step'))move(goal+Number(a.dataset.step));
   if(a.hasAttribute('data-to'))select(+a.dataset.to);
   if(!a.hasAttribute('data-item'))return;
   if(blockClick&&e.detail!==0){e.preventDefault();e.stopPropagation();blockClick=false;return}
   if(!a.classList.contains('front')){e.preventDefault();select(+a.dataset.item)}
 },{capture:true});
 on(document,'keydown',e=>{
  if(viewer.open||cv.open&&!book||!$('#map').hidden||e.ctrlKey||e.metaKey||e.altKey)return;

  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   e.preventDefault();const inside=track.contains(document.activeElement);
   move(goal+(e.key==='ArrowLeft'?-1:1));
   if(inside)panels[wrap(goal)].focus({preventScroll:true});
  }
 });
 on(space,'dragstart',e=>e.preventDefault());
 on(space,'pointerdown',e=>{
  if(e.button!==0||gesture||!e.isPrimary)return;
  blockClick=false;
  gesture={id:e.pointerId,x:e.clientX,y:e.clientY,start:pos,from:goal,active:false,scale:Math.max(145,track.offsetWidth*(book?.72:.86)),last:e.clientX,time:e.timeStamp,v:0}
 });
 on(space,'pointermove',e=>{
  let g=gesture;if(!g||e.pointerId!==g.id)return;
  const dx=e.clientX-g.x,dy=e.clientY-g.y;
  if(!g.active){
   if(Math.max(Math.abs(dx),Math.abs(dy))<6)return;
   if(Math.abs(dx)<Math.abs(dy)){gesture=null;return}
   g.active=true;space.setPointerCapture(e.pointerId);space.classList.add('dragging');
   cancelAnimationFrame(raf);raf=null;previous=0;
  }
  const dt=e.timeStamp-g.time;
  if(dt>1){g.v=g.v*.38+.62*clamp((g.last-e.clientX)*1000/(dt*g.scale),-6,6);g.last=e.clientX;g.time=e.timeStamp}
  pos=g.start-dx/g.scale;draw();
 });
 function end(e){
  const g=gesture;if(!g||e.pointerId!==g.id)return;
  gesture=null;
  if(!g.active)return;
  space.classList.remove('dragging');blockClick=true;
  const v=e.timeStamp-g.time>100?0:g.v;
  let intended=Math.round(pos+.135*v);
  if(intended===g.from&&Math.abs(pos-g.from)>.21)intended+=Math.sign(pos-g.from);
  move(intended,v);
 }
 ['pointerup','pointercancel','lostpointercapture'].forEach(name=>on(space,name,end));
 on(window,'resize',draw);
 show();draw();root.classList.add("ready");
 return ()=>{handlers.abort();cancelAnimationFrame(raf)}
}


function settlePage(){
 const full=!lowMotion.matches;
 if(!full)return;
 const io=new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){
    io.unobserve(entry.target);
    if(entry.boundingClientRect.top>innerHeight*.72){
      entry.target.animate([{opacity:.12,translate:'0 26px'},{opacity:1,translate:'0 0'}],{duration:630,easing:'cubic-bezier(.2,.74,.22,1)'})
    }
  }
 },{threshold:.04});
 $$('.part,.grid>.project,.scraps,.profile,.portrait,.brief,.write').forEach(el=>io.observe(el));
 return ()=>io.disconnect()
}

// Print each halftone cell on whole device pixels. Only the cloud contours move.
function skyPrint(){
 const host=document.querySelector('#gallery .ambient');
 if(!host)return;
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 if(!ctx)return;
 canvas.setAttribute('aria-hidden','true');
 host.append(canvas);
 const order=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
 const clamp=x=>Math.min(1,Math.max(0,x));
 let w,h,cell,dpr,frame,last=0,phase=0;
 function paint(){
  ctx.clearRect(0,0,w,h);
  ctx.fillStyle='#1c60b5';
  const period=Math.max(470,Math.min(980,w/dpr*.78))*dpr;
  const level=h*.51;
  for(let x=0,i=0;x<w;x+=cell,i++){
   const a=6.283*x/period-phase*.092;
   const near=level+h*(.10*Math.sin(a+.8)+.05*Math.sin(3*a)+.025*Math.cos(7*a-phase*.06));
   const b=a*.78+phase*.047;
   const far=h*(.345+.104*Math.sin(b-1.1)-.067*Math.abs(Math.cos(3*b))-.04*Math.abs(Math.sin(7*b)));
   for(let y=0,j=0;y<h;y+=cell,j++){
    const v=y/h;
    const edge=clamp(v*5.8)*clamp((1-v)*4);
    const back=clamp((far-y)/cell*.32+.5);
    const front=clamp((near-y)/cell*.45+.5);
    const shade=clamp((y-near)/h*3.6-.32);
    const ink=edge*(front*(.38+.5*back)+.45*shade);
    const bias=(order[(i&3)+4*(j&3)]-7.5)/16;
    const size=Math.round(cell*clamp(ink+bias*Math.min(ink*3,1)*.86));
    if(size<1)continue;
    const m=(cell-size)>>1;
    ctx.fillRect(x+m,y+m,size,size);
   }
  }
 }
 function resize(){
  dpr=Math.min(devicePixelRatio||1,3);
  w=canvas.width=Math.round(canvas.clientWidth*dpr);
  h=canvas.height=Math.round(canvas.clientHeight*dpr);
  cell=Math.max(3,Math.round((innerWidth<700?3.25:4.3)*dpr));
  paint();
 }
 function cycle(now){
  if(now-last>=48){phase+=Math.min(now-last,120)/1000;last=now;paint()}
  frame=requestAnimationFrame(cycle);
 }
 function run(){
  cancelAnimationFrame(frame);
  if(!lowMotion.matches&&!document.hidden)frame=requestAnimationFrame(cycle);
 }
 const observer=new ResizeObserver(resize);
 host.classList.add('printed');
 observer.observe(canvas);resize();run();
 document.addEventListener('visibilitychange',run);
 lowMotion.addEventListener('change',run);
 return ()=>{observer.disconnect();cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',run);lowMotion.removeEventListener('change',run)};
}
