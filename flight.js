'use strict';
// Wing shapes are defined in the butterfly's own coordinates. Each pair hinges independently.
const upper='M1 -12 C18 -54 82 -95 99 -84 C109 -76 99 -58 96 -48 C96 -37 91 -32 87 -25 C88 -11 74 -2 60 1 C39 6 18 9 2 6Z';
const lower='M0 7 C19 1 51 -7 72 -1 C80 6 81 17 72 24 Q72 33 64 36 Q60 44 52 45 Q47 53 40 52 Q32 62 24 57 C18 64 11 80 14 64 Q15 59 13 55 C1 48 3 27 0 9Z';
const feelers='M-1 -15 C-4 -38 -7 -47 -23 -57 M1 -15 C4 -38 7 -47 23 -57';
function wingIcon(){
 const half=`<path d="${upper}"/><path d="${lower}"/>`;
 return `<svg viewBox="-108 -96 216 180" fill="currentColor">${half}<g transform="scale(-1 1)">${half}</g><ellipse rx="4.7" ry="29" cy="7"/><path d="${feelers}" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round"/></svg>`
}
function flight(c,place){
 const ctx=c.getContext('2d'), landscape=place==='home',night=place==='internships';
 const fore=new Path2D(upper),hind=new Path2D(lower),ant=new Path2D(feelers);
 const scene=c.closest('.world'),port=$('.gateway-plane'),targets=$$('[data-orbit]');
 const TAU=Math.PI*2,cs=Math.cos,sn=Math.sin;
 let w=0,h=0,dpr=1,portrait=false,particles=[],clock=0,raf,last=0,pX=.5,pY=.5,px=.5,py=.5,aim=null;
 let hoverX=0,hoverY=0,flash=0,focus=0;
 const random=n=>{let a=sn(n*129.22+60)*94678;return a-Math.floor(a)};
 const handlers=new AbortController(),on=(el,n,fn)=>el.addEventListener(n,fn,{signal:handlers.signal});
 function texture(color) {
  const tile=document.createElement('canvas');tile.height=tile.width=112;
  const pen=tile.getContext('2d'),g=pen.createRadialGradient(56,56,0,56,56,56);
  for(const [pos,a] of [[0,1],[.12,.82],[.32,.4],[.62,.115],[1,0]])g.addColorStop(pos,`rgba(${color},${a})`);
  pen.fillStyle=g;pen.fillRect(0,0,112,112);return tile;
 }
 const halo=texture(night?'78,193,255':'255,243,108'), mote=texture('255,253,217');
 function spot(tile,x,y,r,a){
  ctx.globalAlpha=a;ctx.drawImage(tile,x-r,y-r,2*r,2*r);
 }
 function dust(t){
  ctx.save();ctx.globalCompositeOperation='lighter';
  for(const p of particles){
   const u=p.x+.022*sn(p.z+t*.42),v=(p.y-t*p.speed%1+1)%1;
   const x=u*w,y=(landscape?.43+.62*v:v)*h;
   const alpha=(.48+.43*sn(p.z*3+t*p.rate))*sn(Math.PI*v)**.6;
   if(alpha<.06)continue;
   spot(mote,x,y,p.r*3.8,alpha*.42);
   ctx.globalAlpha=alpha;ctx.beginPath();ctx.arc(x,y,p.r*.69,0,TAU);ctx.fillStyle='#fffde5';ctx.fill()
  }
  ctx.restore()
 }
 // Thin individual strands are sampled from a pair of travelling waves.
 function ribbons(t){
  const centre=portrait?.313:.405,amp=portrait?.054:.106;
  ctx.save();ctx.globalCompositeOperation='lighter';
  const ink=ctx.createLinearGradient(0,0,w,0);
  ['#ff9766','#bb8cec','#645eed','#55befc','#8cdcff','#9192ff','#ff77bc','#ff8076','#6d65ff'].forEach((color,index)=>ink.addColorStop(index/8,color));
  ctx.strokeStyle=ink;
  for(let i=0;i<46;i++){
   const k=(i-22.5)/23;
   ctx.beginPath();
   const crest=t*.49+k*.97;
   for(let x=-3;x<=w+6;x+=5){
     const v=x/w,s=v-.5,edge=Math.min(1,Math.abs(s)*6);
     const y=centre+amp*(.74*sn(v*13.8-t*.86+1.03*k)+.37*cs(v*22.6+crest)+k*.54*cs(v*9-t*.8));
     const z=h*(centre+(y-centre)*(.2+.8*edge)+(.012-.027*edge)*k);
     if(x<0)ctx.moveTo(x,z);else ctx.lineTo(x,z);
   }
   ctx.globalAlpha=.145+.13*(1-Math.abs(k));ctx.lineWidth=.72;ctx.stroke();
   if(i%4===0){ctx.globalAlpha=.024;ctx.lineWidth=14;ctx.stroke()}
  }
  ctx.restore()
 }
 function butterfly(t,cx,cy,size,bank,staticView){
  const flap=staticView?.08:.5-.5*cs(3.9*t+.72*sn(2.7*t)+.25*sn(6.1*t));
  const yaw=.11*sn(1.52*t)+.09;
  const light=1-flap*.15;
  ctx.save();ctx.translate(cx,cy);ctx.rotate(bank);ctx.scale(size/205,size/205);
  ctx.globalCompositeOperation='lighter';
  spot(halo,0,-4,185+17*cs(t*2),.4*light);
  for(let side of [-1,1]){
   const phase=.087+.90*flap+side*yaw;
   const fold=.068+.80*(staticView?.05:.5-.5*cs(3.9*t+.72*sn(2.7*t)+.25*sn(6.1*t)-.37))+side*yaw;
   spot(halo,side*51*cs(phase),-19,88,.42);
   for(const [wing,angle] of [[hind,fold],[fore,phase]]){
    ctx.save();
    // Foreshortening from a banked wing. The Y component rises toward the lens.
    ctx.transform(side*cs(angle),-.28*sn(angle),side*.025*sn(angle),.98+.025*cs(angle),side*1.45,0);
    ctx.globalCompositeOperation='source-over';ctx.globalAlpha=.97;ctx.fillStyle=night?'#effdff':'#fffef3';
    ctx.shadowColor=night?'#a5eaff':'#fff6a6';ctx.shadowBlur=size*.055*dpr;
    ctx.fill(wing);ctx.shadowBlur=0;
    ctx.fillStyle='white';ctx.fill(wing);
    ctx.restore();
   }
  }
  ctx.globalAlpha=1;ctx.strokeStyle='#fff';ctx.fillStyle='#fff';ctx.lineWidth=2.15;ctx.lineCap='round';ctx.stroke(ant);
  ctx.beginPath();ctx.ellipse(0,7,3.95,28,0,0,TAU);ctx.fill();
  for(const [x,y,r] of [[0,-16,4.5],[-23,-57,2.2],[23,-57,2.2]]){
   ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()
  }
  ctx.restore();
 }
 function draw(t,dt,quiet){
  ctx.clearRect(0,0,w,h);ctx.globalAlpha=1;
  if(night)ribbons(t);
  dust(t);
  const ease=1-Math.exp(-dt*3.2);
  px+=(pX-px)*ease;py+=(pY-py)*ease;
  if(landscape){
   port.style.translate=quiet?'0 0':`${(px-.5)*-9}px ${(py-.5)*-6}px`;
   return;
  }
  const x0=night?.5:portrait?.224:.253,y0=night?(portrait?.317:.41):(portrait?.43:.56);
  const travel=night?.036:.088;
  const radius=night?Math.min(w*.115,h*.173):portrait?Math.min(w*.265,h*.21):Math.min(w*.165,h*.287);
  const xx=quiet?x0:x0+(px-.5)*travel+sn(t*.75)*travel*.35+sn(t*1.83)*.009;
  const yy=quiet?y0:y0+(py-.5)*travel+sn(t*1.24)*.028+cs(t*2.61)*.011;
  const f=1-Math.exp(-dt*4.3);
  focus+=((aim?1:0)-focus)*f;flash*=Math.exp(-dt*2.26);
  if(aim){hoverX+=(aim.x-hoverX)*f;hoverY+=(aim.y-hoverY)*f}
  const x=w*(xx+focus*(hoverX-x0)*(night?.18:.09)),y=h*(yy+focus*(hoverY-y0)*.21);
  const size=radius*(1+flash*.07);
  const bank=night?-.085+.18*sn(t):.41+.19*sn(t*1.1)+.115*cs(t*1.74)+focus*(hoverY-y0);
  ctx.save();ctx.globalCompositeOperation='lighter';
  for(let i=0;i<49;i++){
    const z=random(i*5)*TAU,v=(i/49+t*(.13+.09*random(i)))%1;
    const r=size*(v*.64+.26),a=.75*sn(v*Math.PI);
    const dx=r*cs(z)+.18*size*sn(t+z*4),dy=r*sn(z)-size*.15*v;
    spot(mote,x+dx,y+dy,(1.25+random(i)*3.9)*(1+flash),a);
  }
  ctx.restore();
  butterfly(t,x,y,size,bank,quiet)
 }
 function frame(now){
  const dt=last?Math.min(.05,(now-last)*.001):0;
  if(dt>=.015||!last){last=now;clock+=dt;draw(clock,dt,false)}
  raf=requestAnimationFrame(frame)
 }
 function run(){
  cancelAnimationFrame(raf);last=0;
  if(document.hidden)return;
  if(lowMotion.matches)draw(.1,0,true);else raf=requestAnimationFrame(frame);
 }
 function resize(){
  w=c.clientWidth;h=c.clientHeight;dpr=Math.min(2,devicePixelRatio||1,2300/w);
  portrait=w<=h;
  c.width=w*dpr;c.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  particles=Array.from({length:Math.round(Math.max(55,Math.min(w,1900)*(landscape?.049:night?.235:.145)))},(_,i)=>({
    x:random(i),y:random(i+1129),speed:.006+.015*random(81+i),r:(night?1.38:2.1)*random(39+i)+.38,rate:.68+random(498+i)*1.75,z:random(51+i)*TAU
  }));
  run();
 }
 for(const el of targets){
  const focusTarget=()=>{
   const b=el.getBoundingClientRect(),r=c.getBoundingClientRect();
   aim={x:(b.left+b.width*.5-r.left)/w,y:(b.top+b.height*.5-r.top)/h};flash=1;
  };
  on(el,'pointerenter',focusTarget);on(el,'focus',focusTarget);
  on(el,'pointerleave',()=>aim=null);on(el,'blur',()=>aim=null);
 }
 on(scene,'pointermove',e=>{if(e.pointerType==='mouse'){pX=e.clientX/innerWidth;pY=e.clientY/innerHeight}});
 on(scene,'pointerleave',()=>{pX=pY=.5});
 on(window,'resize',resize);on(document,'visibilitychange',run);on(lowMotion,'change',run);
 resize();return ()=>{handlers.abort();cancelAnimationFrame(raf)}
}
