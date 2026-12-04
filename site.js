(()=>{
const P=[['index','Home'],['problem','The problem'],['idea','The idea'],['team','The team'],['roadmap','The plan']],B=document.body,pg=B.dataset.p,I=P.findIndex(p=>p[0]==pg),still=matchMedia('(prefers-reduced-motion:reduce)').matches,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],c01=v=>Math.max(0,Math.min(1,v));
B.insertAdjacentHTML('afterbegin',`<header><a class="lg" href="index.html">Glass<b>mountain</b></a><nav class="nav">${P.map(p=>`<a href="${p[0]}.html"${p[0]==pg?' class="on"':''}>${p[1]}</a>`).join('')}</nav></header><div id="cg"></div>`);
const nx=P[I+1]||P[0];
B.insertAdjacentHTML('beforeend',`<footer><a class="nx" href="${nx[0]}.html"><small>${P[I+1]?'Next':'Back to the start'}</small><span>${nx[1]}</span></a><div class="fb"><span>Glassmountain</span><span>Humanities, redefined · Perth, WA</span></div></footer>`);
/* headline word reveal */
let k=0;const sp=n=>[...n.childNodes].forEach(c=>{if(c.nodeType==3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t.trim()){f.append(t);return}const s=document.createElement('span');s.className='wd';s.style.setProperty('--i',k++);s.textContent=t;f.append(s)});c.replaceWith(f)}else sp(c)});
$$('[data-split]').forEach(sp);
/* reveals */
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.15});$$('.rv').forEach((e,i)=>{e.style.setProperty('--d',(i%3)*.1+'s');io.observe(e)});
const ho=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('hl',e.isIntersecting)),{rootMargin:'-36% 0px -36% 0px'});$$('.ln').forEach(e=>ho.observe(e));
/* tilt cards */
$$('.tilt').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--ry',(x-.5)*9+'deg');c.style.setProperty('--rx',(.5-y)*9+'deg');c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%')});c.addEventListener('pointerleave',()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')})});
/* background: a mountain that turns to glass */
const cv=document.createElement('canvas');cv.id='bg';B.prepend(cv);const x=cv.getContext('2d'),cg=$('#cg');
let W,H,L=[],N=[],E=[],SG=[],ST=[],mx=-999,my=-999,pxs=0,cur=+sessionStorage.gmc||0,tgt=0,seed=7,T=0,mt;
const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const RG={problem:[.02,.4],idea:[.5,1],team:[.35,.7],roadmap:[.5,.95]};
function ridge(l,xx){const n=l.p.length-1,f=c01((xx+W*.1)/(W*1.2))*n,i=Math.min(n-1,f|0);return l.p[i][1]+(l.p[i+1][1]-l.p[i][1])*(f-i)}
function build(){seed=7;W=innerWidth;H=innerHeight;const D=Math.min(devicePixelRatio||1,2);cv.width=W*D;cv.height=H*D;x.setTransform(D,0,0,D,0,0);const cols=W<700?11:22,rows=4;
 L=[[.3,.55,.46,[70,92,138]],[.6,.8,.4,[42,60,98]],[1,1,.3,[24,34,60]]].map(([d,a,amp,col],li)=>{const p=[];for(let i=0;i<=cols;i++){const px=i/cols*W*1.2-W*.1;p.push([px,H*(1-amp*(.3+.7*rnd())*(.55+.9*Math.exp(-(((px/W)-.64-li*.05)**2)/.07)))])}
  const G=p.map((q,i)=>Array.from({length:rows+1},(_,j)=>[q[0]+(j?(rnd()-.5)*W/cols*.5:0),q[1]+(H+20-q[1])*j/rows+(j&&j<rows?(rnd()-.5)*34:0)])),t=[];
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const A=G[i][j],Bq=G[i+1][j],C=G[i][j+1],Dd=G[i+1][j+1];[[A,Bq,C],[Bq,Dd,C]].forEach(v=>t.push({v,sh:rnd(),cx:(v[0][0]+v[1][0]+v[2][0])/3,cy:(v[0][1]+v[1][1]+v[2][1])/3}))}
  return{d,a,col,p,t}});
 N=Array.from({length:W<700?22:44},()=>{const px=rnd()*W,r=ridge(L[1],px);return[px,r+30+rnd()*(H-r-50),rnd()*6]});E=[];const seen={};
 N.forEach((a,i)=>N.map((b,j)=>[Math.hypot(a[0]-b[0],a[1]-b[1]),j]).filter(q=>q[1]!=i).sort((u,v)=>u[0]-v[0]).slice(0,2).forEach(q=>{const key=Math.min(i,q[1])+'-'+Math.max(i,q[1]);if(q[0]<200&&!seen[key]){seen[key]=1;E.push([i,q[1]])}}));
 SG=E.length?Array.from({length:9},()=>({e:E[rnd()*E.length|0],t:rnd(),v:.25+rnd()*.3})):[];ST=Array.from({length:90},()=>[rnd()*W,rnd()*H*.6,rnd()*1.6+.4,rnd()*2+.5,rnd()*6])}
function draw(ts){T=ts/1000;cur+=(tgt-cur)*(still?1:.05);pxs+=((mx>-900?mx/W-.5:0)-pxs)*.05;x.clearRect(0,0,W,H);
 ST.forEach(s=>{x.globalAlpha=.25+.7*Math.abs(Math.sin(T*s[3]+s[4]));x.fillStyle='#cfe6ff';x.fillRect(s[0],s[1],s[2],s[2])});x.globalAlpha=1;
 const g=x.createRadialGradient(W*.64,H*.34,0,W*.64,H*.34,H*.65);g.addColorStop(0,'rgba(61,180,255,.2)');g.addColorStop(1,'rgba(61,180,255,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
 const lc=(px,py)=>Math.max(cur,Math.pow(c01(1-Math.hypot(px-mx,py-my)/250),1.4),still?0:.4*c01(Math.sin(px/W*4-T*.7)*1.4-.2));x.lineWidth=.8;
 L.forEach(l=>{const ox=-pxs*60*l.d,oy=-scrollY*.04*l.d;l.t.forEach(t=>{const c=lc(t.cx+ox,t.cy+oy),v=t.v;x.beginPath();x.moveTo(v[0][0]+ox,v[0][1]+oy);x.lineTo(v[1][0]+ox,v[1][1]+oy);x.lineTo(v[2][0]+ox,v[2][1]+oy);x.closePath();
  x.fillStyle=`rgba(${l.col[0]+t.sh*30|0},${l.col[1]+t.sh*30|0},${l.col[2]+t.sh*34|0},${l.a*(1-c*.94)})`;x.fill();x.fillStyle=`rgba(90,180,255,${c*.07})`;x.fill();x.strokeStyle=`rgba(120,200,255,${(.05+c*.4)*l.a})`;x.stroke()})});
 const ox=-pxs*60,oy=-scrollY*.04;x.lineWidth=1;
 E.forEach(([a,b])=>{const A=N[a],Q=N[b],c=lc(A[0]+ox,A[1]+oy);if(c<.02)return;x.strokeStyle=`rgba(90,190,255,${c*.45})`;x.beginPath();x.moveTo(A[0]+ox,A[1]+oy);x.lineTo(Q[0]+ox,Q[1]+oy);x.stroke()});
 N.forEach(n=>{const c=lc(n[0]+ox,n[1]+oy);if(c<.02)return;x.fillStyle=`rgba(140,215,255,${c})`;x.beginPath();x.arc(n[0]+ox,n[1]+oy,2+1.5*Math.sin(T*2+n[2]),0,6.283);x.fill()});
 SG.forEach(s=>{s.t+=s.v/60;if(s.t>1){s.t=0;s.e=E[Math.random()*E.length|0]}const A=N[s.e[0]],Q=N[s.e[1]],px=A[0]+(Q[0]-A[0])*s.t+ox,py=A[1]+(Q[1]-A[1])*s.t+oy,c=lc(px,py);if(c<.05)return;x.fillStyle=`rgba(255,255,255,${c})`;x.shadowColor='#3db4ff';x.shadowBlur=14;x.beginPath();x.arc(px,py,2.6,0,6.283);x.fill();x.shadowBlur=0});
 if(!still)requestAnimationFrame(draw)}
/* scroll: sets how clear the mountain is */
const st=$('#story'),caps=$$('.cap'),dots=$$('.dots i'),cue=$('.cue'),tl=$('.tl');
function onS(){const mxs=document.documentElement.scrollHeight-innerHeight,pr=mxs>0?c01(scrollY/mxs):0;
 if(st){const r=st.getBoundingClientRect(),p=still?1:c01(-r.top/Math.max(1,st.offsetHeight-innerHeight)),i=p<.34?0:p<.7?1:2;tgt=p;caps.forEach((e,j)=>e.classList.toggle('on',still?j==2:j==i));dots.forEach((e,j)=>e.classList.toggle('on',j<=i));if(cue)cue.style.opacity=1-p*8}
 else{const q=RG[pg]||[.3,.3];tgt=q[0]+(q[1]-q[0])*pr}
 if(tl){const r=tl.getBoundingClientRect();tl.style.setProperty('--tp',c01((innerHeight*.65-r.top)/r.height))}
 if(still){cur=tgt;draw(0)}}
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;cg.style.transform=`translate(${mx}px,${my}px)`;clearTimeout(mt);if(e.pointerType=='touch')mt=setTimeout(()=>mx=my=-999,900)});
document.addEventListener('pointerleave',()=>mx=my=-999);
addEventListener('scroll',onS,{passive:true});addEventListener('resize',()=>{build();onS()});addEventListener('pagehide',()=>{try{sessionStorage.gmc=cur}catch(e){}});
build();onS();if(still){cur=tgt;draw(0)}else requestAnimationFrame(draw);
})();
