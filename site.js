/* LensLog site: the example looks, the pair slider, the prescription card and the
   email address. The page reads fine without it. */
{
const $=i=>document.getElementById(i);
document.documentElement.classList.add('js');

// Put the address together here so it isn't in the HTML for scrapers.
const addr=['lenslog','codeshrew.com'].join('@');
for(const a of document.querySelectorAll('a[data-mail]')){a.href='mailto:'+addr;a.textContent=addr}

if($('eye')){
// Example looks: eye, file, iris, text and fill colors for light and dark, eyelid, skin tone.
// In the app the eye, skin and glasses colors are set one by one, to any color.
const IRIS=[['Blue','blue','#3A6B8A','#3A6B8A','#698FA6','#5D869F','#DBAD85','medium-light'],['Hazel','hazel','#7D6233','#7D6233','#9C8864','#947E58','#D7BD96','medium-light'],['Amber','amber','#9A5E1F','#9A5E1F','#B28555','#AC7B47','#EFE6D8','cream'],['Green','green','#5B7245','#5B7245','#829472','#798B66','#825C43','tan'],['Brown','brown','#6B4226','#6B4226','#A08674','#86644D','#A07E56','medium'],['Dark brown','dark-brown','#4A2C1A','#4A2C1A','#9A897F','#6B5243','#604134','deep']];
const dark=matchMedia('(prefers-color-scheme: dark)');
// The app's skin tones (EyeballView.lidPresets).
const SKIN=[['Cream','#EFE6D8'],['Light','#F7EAD0'],['Medium-light','#D7BD96'],['Medium','#A07E56'],['Tan','#825C43'],['Deep','#604134']];
let pick=0,skin=IRIS[0][6],day=5;

const now=()=>{const over=day-14,last='Saturday night, January 2.';
 return over>0?[`${over} day${over>1?'s':''} over`,'They were due out '+last,'var(--bad)']:over==0?['Last day','Take them out Saturday night. Fresh ones Sunday.','var(--warn)']:[`Day ${day} of 14`,'Take them out '+last,'']};
const draw=()=>{
 const c=IRIS[pick],d=dark.matches,s=document.documentElement.style,[big,small,tone]=now();
 s.setProperty('--iris',c[2]);s.setProperty('--acc',c[d?4:3]);s.setProperty('--fill',c[d?5:2]);
 $('irises').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i==pick&&skin==IRIS[i][6]));
 $('mix-eye').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i==pick));
 $('mix-skin').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',skin==SKIN[i][1]));
 const h=$('hero-phone').querySelector('img');h.src=h.getAttribute('src').replace(/today-.*(?=\.webp)/,`today-${c[1]}`);
 $('eye').innerHTML=`<svg viewBox="0 0 300 300" role="img" aria-label="A drawn eye with ${day} in its pupil">${eye(150,150,296,{iris:c[2],lid:skin,num:day,prog:day/14,state:day>14?'over':day==14?'last':'ok'})}</svg>`;
 end();
 const n=$('now');n.firstElementChild.textContent=big;n.firstElementChild.style.color=tone;n.lastElementChild.textContent=small;
 [...$('days').children].forEach((e,i)=>{const k=i+1;e.className=[k<=day&&'on',k==day&&'today',k==14&&'last',k>14&&'over'].filter(Boolean).join(' ')});
 $('day').setAttribute('aria-valuetext',big+'. '+small);
};
// The app's eye (Packages/LensEye), redrawn as SVG: same proportions, ring, lids and strain.
let N=0;const uid=()=>'e'+(++N);
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const toH=a=>'#'+a.map(v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
const mix=(a,b,t)=>{a=hx(a);b=hx(b);return toH(a.map((v,i)=>v+(b[i]-v)*t))};
const eye=(cx,cy,S,o)=>{ // LensEye/EyeView.swift and EyeShapes.swift, step for step: sizes, colors, blurs, strain and lids
  const{iris:I,lid:L,num=null,prog=0,state='ok',on=true,lids=true}=o,f=v=>+v.toFixed(3),R=S/2,ir=S*.3,rw=S*.078,ar=S*.261,n=String(num??'').length,pr=ir*Math.min(.4*[1,1,1.25,1.5,1.65][Math.min(n,4)],.66),q=state=='over'?1:state=='last'?.55:Math.max(0,(prog-.6)/.4)*.35,a=uid(),l=(c,v)=>mix(c,'#FFFFFF',v),d=(c,v)=>mix(c,'#000000',v);
  const ring=state=='over'?'#FF383C':state=='last'?'#FF8D28':I,C=2*Math.PI*ar,X=R*1.3,cu=cy-2.7*R*(1-Math.min(.7,.56+q*.08)),cl=cy+2.7*R*(1-Math.min(.58,.44+q*.04)),k=S*.348;
  const c=(r,x)=>`<circle cx="${cx}" cy="${cy}" r="${f(r)}" ${x}/>`,bl=(i,v)=>`<filter id="${a}${i}" filterUnits="userSpaceOnUse" x="${cx-S*.6}" y="${cy-S*.6}" width="${S*1.2}" height="${S*1.2}" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${f(v)}"/></filter>`,rg=(i,x,y,r,s)=>`<radialGradient id="${a}${i}" gradientUnits="userSpaceOnUse" cx="${f(x)}" cy="${f(y)}" r="${f(r)}">${s}</radialGradient>`,st=(o,v,p='')=>`<stop offset="${o}" stop-color="${v}"${p===''?'':` stop-opacity="${f(p)}"`}/>`;
  const hx=cx-k*.78,hy=cy-k*.82,arc=x=>`<circle cx="${cx}" cy="${cy}" r="${f(ar)}" fill="none" stroke-width="${f(rw)}" stroke-linecap="round" stroke-dasharray="${f(C*Math.max(.001,Math.min(1,prog)))} ${f(C*1.1)}" transform="rotate(-90 ${cx} ${cy})" ${x}/>`;
  let g=`<defs><clipPath id="${a}c">${c(R,'')}</clipPath><clipPath id="${a}k">${c(k,'')}</clipPath>`+rg('s',cx-R*.16,cy-R*.2,S*.62,st(.081,'#FFFFFF')+st(.54,'#EDEDED')+st(1,'#F7E8E6'))+rg('i',cx,cy,ir,st(0,l(I,.28))+st(.5,I)+st(1,d(I,.3)))+rg('p',cx,cy,pr,st(0,'#0F0F0F')+st(1,'#000000'))+rg('o',cx-k*.12,cy-k*.16,k*1.15,st(0,'#FFFFFF',.05)+st(1,'#00C0E8',.12))
   +`<linearGradient id="${a}l" x1="0" x2="0" y1="${cy-R}" y2="${cy+R}" gradientUnits="userSpaceOnUse">${st(0,l(L,.05))+st(.5,d(L,.1))+st(1,l(L,.05))}</linearGradient><linearGradient id="${a}h" gradientUnits="userSpaceOnUse" x1="${f(hx)}" y1="${f(hy)}" x2="${f(hx+k*1.05)}" y2="${f(hy+k*.62)}">${st(0,'#FFFFFF',.6)+st(1,'#FFFFFF',0)}</linearGradient>`
   +bl('b1',S*.02)+bl('b2',S*(state=='over'?.03:.02))+bl('b3',S*.004)+bl('b4',k*.035)+bl('b5',k*.05)+(q>.01?rg('v',cx,cy,R,st(.45,'#D94C47',0)+st(1,'#D94C47',.22*q)):'')+'</defs>';
  g+=c(R,`fill="url(#${a}s)"`)+c(R-S*.03,`fill="none" stroke="#000" stroke-opacity=".06" stroke-width="${f(S*.03)}" filter="url(#${a}b1)"`);
  if(q>.01){g+=`<g clip-path="url(#${a}c)">`+c(R,`fill="url(#${a}v)"`);for(let i=0;i<10;i++){const s=i%2?1:-1,b=(s<0?Math.PI:0)+s*(-.5+.11*i),x=Math.cos(b),y=Math.sin(b),x1=cx+x*R*.99,y1=cy+y*R*.99,x2=cx+x*ir*1.12,y2=cy+y*ir*1.12;g+=`<path d="M${f(x1)} ${f(y1)}Q${f((x1+x2)/2+Math.cos(i*1.7)*S*.03)} ${f((y1+y2)/2+Math.sin(i*2.3)*S*.03)} ${f(x2)} ${f(y2)}" fill="none" stroke="#CC2929" stroke-opacity="${f(.55*q)}" stroke-width="${f(Math.max(.6,S*.0045))}"/>`}g+='</g>'}
  g+='<g class="look">'+c(ir,`fill="url(#${a}i)"`);
  for(let i=0;i<48;i++){const b=i/24*Math.PI,x=Math.sin(b),y=-Math.cos(b);g+=`<path d="M${f(cx+x*ir*.14)} ${f(cy+y*ir*.14)}L${f(cx+x*ir*.92)} ${f(cy+y*ir*.92)}" stroke="#000" stroke-opacity="${i%2?.04:.1}" stroke-width="${f(S*.0072)}"/>`}
  g+=c(ar,`fill="none" stroke="#000" stroke-opacity=".3" stroke-width="${f(rw)}"`)+arc(`stroke="${l(ring,.1)}" stroke-opacity=".7" filter="url(#${a}b2)"`)+arc(`stroke="${l(ring,.28)}"`)
   +c(ir,`fill="none" stroke="#000" stroke-opacity=".35" stroke-width="${f(S*.012)}"`)+c(pr,`fill="url(#${a}p)"`);
  if(num!=null)g+=`<text x="${cx}" y="${f(cy+pr*.437)}" font-family="ui-rounded,LensLogNumbers,system-ui" font-weight="700" font-size="${f(pr*1.24)}" fill="#fff" fill-opacity=".92" text-anchor="middle">${num}</text>`;
  g+=`<circle cx="${f(cx-S*.096)}" cy="${f(cy-S*.108)}" r="${f(S*.036)}" fill="#fff" fill-opacity="${f(.85*(1-q*.7))}" filter="url(#${a}b3)"/>`;
  if(on)g+=`<g clip-path="url(#${a}k)">`+c(k,`fill="url(#${a}o)"`)+c(k*.96,`fill="none" stroke="#00C0E8" stroke-opacity=".3" stroke-width="${f(k*.06)}" filter="url(#${a}b4)"`)+c(k,`fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="${f(k*.025)}"`)+`<ellipse cx="${f(hx+k*.525)}" cy="${f(hy+k*.31)}" rx="${f(k*.525)}" ry="${f(k*.31)}" fill="url(#${a}h)" filter="url(#${a}b5)"/></g>`;
  g+='</g>';if(lids)g+=`<g clip-path="url(#${a}c)" fill="url(#${a}l)"><path d="M${f(cx-X)} ${cy}Q${cx} ${f(cu)} ${f(cx+X)} ${cy}V${f(cy-S)}H${f(cx-X)}Z"/><path d="M${f(cx-X)} ${cy}Q${cx} ${f(cl)} ${f(cx+X)} ${cy}V${f(cy+S)}H${f(cx-X)}Z"/></g>`;
  return g};
// The eye over the counter at the end. It shows the same day; a press blinks it on to the next one, and day 15 is a fresh pair's day 1.
const hang=$('hang'),calm=matchMedia('(prefers-reduced-motion: reduce)');let busy=0;
hang.innerHTML='<button type="button"></button>';const btn=hang.firstChild;
const end=()=>{btn.setAttribute('aria-label',`Eye with ${day} in its pupil. Press for the next day.`);btn.innerHTML=`<svg viewBox="0 0 300 300" aria-hidden="true">${eye(150,150,296,{iris:IRIS[pick][2],lid:skin,num:day,prog:day/14,state:day>14?'over':day==14?'last':'ok'})}</svg>`};
// t goes from 0, open, to 1, shut: both lids meet on one curve below the middle.
const lid=t=>{const g=btn.querySelector('svg>g:last-of-type'),p=g.children;g.setAttribute('stroke','#5A3A22');g.setAttribute('stroke-opacity',.55*t);g.setAttribute('stroke-width',3);[...p].forEach((e,i)=>{const[,q]=e.o||(e.o=[0,+e.getAttribute('d').match(/Q\S+ (\S+)/)[1]]);e.setAttribute('d',e.getAttribute('d').replace(/(Q\S+ )\S+/,'$1'+(q+(255-q)*t).toFixed(1)))})};
const blink=(mid,times=1)=>{if(busy)return mid&&mid();if(calm.matches)return mid&&mid();busy=1;const T=performance.now();let done=0;const f=n=>{const v=(n-T)/300,t=v<.4?v/.4:v<.5?1:Math.max(0,1-(v-.5)/.5);if(v>=.4&&!done){done=1;mid&&mid()}lid(Math.max(0,Math.min(1,t)));if(v<1)requestAnimationFrame(f);else{busy=0;if(times>1)setTimeout(()=>blink(0,times-1),120)}};requestAnimationFrame(f)};
const look=(x,y)=>{const g=btn.querySelector('.look');if(g)g.style.transform=`translate(${(x*15).toFixed(1)}px,${(y*13).toFixed(1)}px)`};
btn.addEventListener('click',()=>{blink(()=>{day=day>=14?1:day+1;$('day').value=day;draw()});hang.classList.remove('sway');void hang.offsetWidth;hang.classList.add('sway')});
hang.addEventListener('animationend',()=>hang.classList.remove('sway'));
{const foot=document.querySelector('footer.site .links');let seen=0,left=0,timer;
 const at=(X,Y)=>{const r=btn.getBoundingClientRect(),x=X-r.x-r.width/2,y=Y-r.y-r.height/2,l=Math.hypot(x,y)||1,k=Math.min(1,l/260);look(x/l*k,y/l*k)},spot=a=>{const r=a.getBoundingClientRect();at(r.x+r.width/2,r.y)},move=e=>at(e.clientX,e.clientY);
 // By itself it only blinks, a few times.
 const idle=ms=>{clearTimeout(timer);timer=setTimeout(()=>{if(seen&&left-->0){blink(0,left%2?2:1);idle(4600)}},ms)};
 new IntersectionObserver(([e])=>{seen=e.isIntersecting;if(calm.matches)return;left=5;if(seen){addEventListener('pointermove',move,{passive:true});idle(800)}else{removeEventListener('pointermove',move);clearTimeout(timer)}},{threshold:.5}).observe(hang);
 for(const a of foot.children)a.addEventListener('focus',()=>{if(!calm.matches)spot(a)})}
$('irises').innerHTML=IRIS.map((c,i)=>`<button type="button" aria-pressed="${!i}" aria-label="${c[0]} eye, ${c[7]} skin" data-i="${i}"><i style="--c:${c[2]};--l:${c[6]}"></i></button>`).join('');
$('irises').addEventListener('click',e=>{const b=e.target.closest('button');if(b){pick=+b.dataset.i;skin=IRIS[pick][6];draw()}});
const row=(id,list,set)=>{const g=$(id);g.insertAdjacentHTML('beforeend',list.map((c,i)=>`<button type="button" aria-pressed="false" aria-label="${c[0]}" data-i="${i}"><i style="--c:${c[c.length>2?2:1]}"></i></button>`).join(''));g.addEventListener('click',e=>{const b=e.target.closest('button');if(b){set(+b.dataset.i);draw()}})};
row('mix-eye',IRIS,i=>pick=i);row('mix-skin',SKIN,i=>skin=SKIN[i][1]);
$('day').addEventListener('input',e=>{day=+e.target.value;draw()});
dark.addEventListener('change',draw);
day=+$('day').value;draw();

// The prescription card, as the app draws it (RxCardTabs.swift, RxCardPicture.swift, RxFocus.swift):
// every heading opens a picture and two plain sentences. Pictures are 138 by 86, one per eye when the eyes differ.
const RX={
 sph:['Sphere','Your main power. A minus number means you’re nearsighted: near is clear, far is blurry.','Dot: where light meets. Pink: the back of your eye. Not to scale.'],
 cyl:['Cylinder','Corrects astigmatism. A dash means this prescription doesn’t need any.','Drawn round: nothing to correct.'],
 bc:['Base curve','How curved the back of the lens is, in millimeters. It has to match your eye for a comfortable fit.','The lens from the side, drawn to scale.'],
 dia:['Diameter','How wide the lens is, edge to edge, in millimeters. Your eye doctor fits it along with the curve.','The lens from the front, over your eye.']};
const n2=v=>+v.toFixed(2),dot=(x,y,r,c)=>`<circle class="${c}" cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}"/>`,path=(d,c)=>`<path class="${c}" d="${d}"/>`;
const PIC={
 sph(s){ // two rays meet at the dot, in front of the pink retina, and land on it apart: that gap is the blur
  const r=33.54,x=65.89,y=43,q=(r-2.75)/r,ex=-.785,ey=.62,f=q+1.5*s/(Math.abs(s)+12),dx=f-ex,a=dx*dx+ey*ey,b=2*(ex*dx-ey*ey),t=(-b+Math.sqrt(b*b-4*a*(ex*ex+ey*ey-q*q)))/(2*a),lx=ex+t*dx,ly=ey-t*ey,u=Math.max(35,Math.abs(Math.atan2(ly,lx))*180/Math.PI+4)*Math.PI/180,w=r*q;
  return dot(x,y,r,'e')+path(`M${n2(x+w*Math.cos(u))} ${n2(y-w*Math.sin(u))}A${n2(w)} ${n2(w)} 0 0 1 ${n2(x+w*Math.cos(u))} ${n2(y+w*Math.sin(u))}`,'k')
   +[-1,1].map(d=>path(`M0 ${n2(y+d*ey*r)}H${n2(x+ex*r)}L${n2(x+lx*r)} ${n2(y+d*ly*r)}`,'l')).join('')+dot(x+f*r,y,4.5,'o')},
 cyl:()=>dot(69,43,34.4,'c')+dot(69,43,21.3,'i'),
 bc(){const s=7.36,h=14.2*s/2,r=8.6*s,g=r-Math.sqrt(r*r-h*h),y=43+g/2; // a true arc: radius 8.6 mm, width 14.2 mm
  return path(`M${n2(57-h)} ${n2(y)}H${n2(81+h)}`,'g')+path(`M69 ${n2(y-g+6)}V${n2(y-3)}`,'d')+path(`M${n2(69-h)} ${n2(y)}A${n2(r)} ${n2(r)} 0 0 1 ${n2(69+h)} ${n2(y)}`,'v')},
 dia(){const s=68.8/15,r=14.2*s/2; // over an average iris, 11.8 mm
  return dot(69,37,5.9*s,'f')+dot(69,37,2.36*s,'p')+dot(69,37,r,'c')+path(`M${n2(69-r)} 82H${n2(69+r)}M${n2(69-r)} 78v8M${n2(69+r)} 78v8`,'m')}};
const SEEN={sph:'Light focuses in front of the back of the eye.',cyl:'The eye is drawn round.',bc:'The curve of the lens, seen from the side.',dia:'The lens over the eye, seen from the front.'};
const figs=(k,R,L)=>(R==L?[['Both eyes',R]]:[['Right',R],['Left',L]]).map(([who,v])=>{const w=v=='–'?'none':v;
 return`<figure><svg viewBox="0 0 138 86" role="img" aria-label="${who}, ${w}. ${SEEN[k]}">${PIC[k](parseFloat(v.replace('−','-')))}</svg><figcaption>${who} <b>${w}</b></figcaption></figure>`}).join('');
const tabs=[...document.querySelectorAll('.rxcard [role=tab]')];
const show=t=>{const k=t.dataset.k,[R,L]=[...t.querySelectorAll('b')].map(e=>e.textContent),p=$('rx-panel'),d=RX[k];
 for(const x of tabs){x.setAttribute('aria-selected',x==t);x.tabIndex=x==t?0:-1}
 p.setAttribute('aria-labelledby',t.id);p.classList.toggle('last',t==tabs[tabs.length-1]);
 p.innerHTML=`<div class="pics">${figs(k,R,L)}</div><p class="key" aria-hidden="true">${d[2]}</p><p class="what"><b>${d[0]}</b> ${d[1]}</p>`};
tabs.forEach((t,i)=>{t.onclick=()=>show(t);t.onkeydown=e=>{const j={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:-1}[e.key];if(j==null)return;e.preventDefault();const x=tabs.at(j%tabs.length);x.focus();show(x)}});
show(tabs[0]);
}
}

// The small counter at the end of the other pages. When it comes into view the eye peeks up once and blinks twice; nothing moves with Reduce Motion.
{const p=document.querySelector('.slice .peek');if(p&&!matchMedia('(prefers-reduced-motion: reduce)').matches){const g=p.querySelector('svg>g:last-of-type'),q=[...g.children].map(e=>[e,e.getAttribute('d'),+e.getAttribute('d').match(/Q\S+ (\S+)/)[1]]);g.setAttribute('stroke','#5A3A22');g.setAttribute('stroke-width',4);
const lid=t=>{g.setAttribute('stroke-opacity',.55*t);q.forEach(([e,d,y])=>e.setAttribute('d',d.replace(/(Q\S+ )\S+/,'$1'+(y+(255-y)*t).toFixed(1))))},blink=()=>{const T=performance.now(),f=n=>{const v=Math.max(0,Math.min(1,(n-T)/300));lid(v<.4?v/.4:v<.5?1:Math.max(0,1-(v-.5)/.5));if(v<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
p.classList.add('wait');new IntersectionObserver((s,o)=>{if(s[0].isIntersecting){o.disconnect();setTimeout(()=>p.classList.add('up'),250);setTimeout(blink,1500);setTimeout(blink,5200)}},{threshold:.6}).observe(p)}}
