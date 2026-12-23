/* Real-time, non-interactive light art, independent of the tournament records. */
(() => {
 const root = document.documentElement, button = document.getElementById('motion-switch');
 const preference = matchMedia('(prefers-reduced-motion: reduce)');
 let paused = preference.matches, scenes = [], frame = 0, last = 0, time = 0, observer;
 const clamp = (x,a,b) => Math.min(b,Math.max(a,x));
 function paintHero(ctx,w,h,t){
  ctx.clearRect(0,0,w,h);
  const g=ctx.createLinearGradient(0,0,w,h*.2);
  g.addColorStop(0,'rgba(36,121,249,.04)');g.addColorStop(.20,'rgba(65,145,255,.66)');
  g.addColorStop(.49,'rgba(115,160,202,.64)');g.addColorStop(.75,'rgba(241,161,42,.70)');g.addColorStop(1,'rgba(255,220,136,.17)');
  ctx.lineWidth=1;ctx.strokeStyle=g;
  const n=w<600?32:53,samples=w<600?54:82;
  const yAt=(u,f)=>{
   const envelope=Math.sin(Math.PI*u);
   return h*(.45+.16*Math.sin(u*5.8+t*.44)+.095*Math.sin(u*12.7-t*.25)+f*(.24+.25*envelope)+.14*Math.sin(u*8+f*2.4+t*.34)*envelope);
  };
  for(let i=0;i<n;i++){
   const f=(i/(n-1)-.5)*2;
   ctx.globalAlpha=.42+.46*(1-Math.abs(f));ctx.beginPath();
   for(let k=0;k<=samples;k++){
    let u=k/samples,x=(u*1.12-.06)*w,y=yAt(u,f);
    k===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
   }
   ctx.stroke();
  }
  ctx.globalAlpha=1;
  // Discrete moving light points trace the same paths, not fake live match activity.
  for(let i=0;i<14;i++){
   const u=((i*.123+t*.017*(i%2?1:-1))%1+1)%1,f=Math.sin(i*2.1)*.76;
   const x=(u*1.12-.06)*w,y=yAt(u,f),a=Math.sin(Math.PI*u)*.75;
   ctx.fillStyle=i%3===0?'#ffe3b3':'#bce0ff';ctx.globalAlpha=a;ctx.shadowColor=ctx.fillStyle;ctx.shadowBlur=10;
   ctx.beginPath();ctx.arc(x,y,1.5+(i%3)*.34,0,Math.PI*2);ctx.fill();
  }
  ctx.shadowBlur=0;ctx.globalAlpha=1;
 }
 function paintPodium(ctx,w,h,t){
  ctx.clearRect(0,0,w,h);
  const cX=w*.5,cY=h*.88, gradient=ctx.createLinearGradient(0,0,w,0);
  gradient.addColorStop(0,'#288cff00');gradient.addColorStop(.25,'#4b9df980');gradient.addColorStop(.5,'#f7c16a8a');gradient.addColorStop(.75,'#dfa34c78');gradient.addColorStop(1,'#f4c77800');
  ctx.strokeStyle=gradient;ctx.lineWidth=.8;
  for(let i=0;i<24;i++){
    const q=(i-11.5)/11.5, drift=Math.sin(t*.35+i*.12)*.025;
    const x=(q+drift)*w*.61;
    ctx.globalAlpha=.34+.4*(1-Math.abs(q));ctx.beginPath();
    ctx.moveTo(cX+x*.13,cY);
    ctx.bezierCurveTo(cX+x*.72,cY-h*.17,cX+x*.73,h*.18+Math.abs(q)*h*.15,cX+x,h*.01+Math.abs(q)*h*.30);
    ctx.stroke();
  }
  for(let i=0;i<8;i++){
    const q=(i-3.5)/3.5, x=(q+Math.sin(t*.35+i*.12)*.025)*w*.49;
    ctx.globalAlpha=.45+.3*Math.sin(t*.9+i);
    ctx.fillStyle='#f7e4bc';ctx.shadowColor='#e0ac4e';ctx.shadowBlur=9;
    ctx.beginPath();ctx.arc(cX+x,h*.13+Math.abs(q)*h*.23,1.5,0,Math.PI*2);ctx.fill();
  }
  ctx.shadowBlur=0;ctx.globalAlpha=1;
 }
 function draw(s){
  const r=s.canvas.getBoundingClientRect(); if(r.width<2||r.height<2)return;
  const ratio=Math.min(devicePixelRatio||1,1.65),w=r.width,h=r.height;
  if(s.canvas.width!==Math.round(w*ratio)||s.canvas.height!==Math.round(h*ratio)){s.canvas.width=Math.round(w*ratio);s.canvas.height=Math.round(h*ratio);}
  s.ctx.setTransform(ratio,0,0,ratio,0,0);
  (s.canvas.dataset.art==='hero'?paintHero:paintPodium)(s.ctx,w,h,time);
 }
 function tick(now){
  frame=0;if(paused||document.hidden||!scenes.some(s=>s.visible))return;
  if(!last||now-last>32){time+=last?clamp((now-last)/1000,0,.1):.033;last=now;scenes.filter(s=>s.visible).forEach(draw);}
  frame=requestAnimationFrame(tick);
 }
 function syncFrame(){
  if(paused||document.hidden||!scenes.some(s=>s.visible)){if(frame)cancelAnimationFrame(frame);frame=0;last=0;}
  else if(!frame){last=0;frame=requestAnimationFrame(tick);}
 }
 function refresh(){
  if(observer)observer.disconnect();
  scenes=Array.from(document.querySelectorAll('canvas.motion-art')).map(canvas=>({canvas,ctx:canvas.getContext('2d'),visible:true})).filter(s=>s.ctx);
  if(typeof IntersectionObserver!=='undefined'){
   observer=new IntersectionObserver(entries=>{entries.forEach(e=>{const s=scenes.find(s=>s.canvas===e.target);if(s)s.visible=e.isIntersecting;});syncFrame();});
   scenes.forEach(s=>observer.observe(s.canvas));
  }
  scenes.forEach(draw);syncFrame();
 }
 function applyPause(value, user=false){
  paused=value;root.classList.toggle('motion-off',paused);button.setAttribute('aria-pressed',String(paused));button.innerHTML='<span aria-hidden="true">◉</span> '+(paused?'Motion off':'Motion on');
  const hero=document.querySelector('#hero'), photoButton=document.querySelector('#hero-pause');
  if(user&&hero&&photoButton&&paused&&hero.dataset.playing==='true'){photoButton.click();}
  syncFrame();
 }
 button.addEventListener('click',()=>applyPause(!paused,true));
 preference.addEventListener?.('change',e=>applyPause(e.matches,true));
 window.addEventListener('resize',()=>scenes.forEach(draw),{passive:true});
 document.addEventListener('visibilitychange',syncFrame);
 window.addEventListener('hashchange',refresh);
 applyPause(paused);refresh();
})();
