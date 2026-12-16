const s=[...document.querySelectorAll('section')],nav=document.querySelector('nav'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;let cur=0,mx=0,my=0;
const go=i=>s[Math.max(0,Math.min(i,s.length-1))].scrollIntoView();
s.forEach((e,i)=>{const b=document.createElement('button');b.title=b.ariaLabel=e.dataset.n;b.onclick=()=>go(i);nav.append(b)});
const io=new IntersectionObserver(a=>a.forEach(x=>{const i=s.indexOf(x.target);if(x.intersectionRatio>.35){x.target.classList.add('on')}else if(!x.isIntersecting)x.target.classList.remove('on')}),{threshold:[0,.4]});
setTimeout(()=>s.forEach(e=>io.observe(e)),1400);
function frame(){const h=innerHeight;bar.style.transform=`scaleX(${scrollY/(document.body.scrollHeight-h)||0})`;
s.forEach((e,i)=>{const r=e.getBoundingClientRect(),p=r.top/h;if(Math.abs(p)>1.2)return;if(Math.abs(p)<.5){cur=i;[...nav.children].forEach((b,j)=>b.classList.toggle('a',j==i))}
if(!still)e.firstChild.style.transform=`rotateX(${p*-18+(Math.abs(p)<.1?-my*3:0)}deg) rotateY(${Math.abs(p)<.1?mx*3:0}deg) scale(${1-Math.min(Math.abs(p),1)*.18})`});requestAnimationFrame(frame)}frame();
onpointermove=e=>{if(e.pointerType!='mouse')return;mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;dot.style.opacity=1;dot.style.transform=`translate(${e.clientX}px,${e.clientY}px) scale(${e.target.closest('a,button,.page')?1.6:1})`};
onkeydown=e=>{if(box.open)return;const d={ArrowDown:1,PageDown:1,ArrowRight:1,ArrowUp:-1,PageUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();go(cur+d)}};
document.fonts.ready.then(()=>document.querySelectorAll('.t[data-w]').forEach(t=>{const n=t.offsetWidth,m=t.parentElement.offsetWidth*t.dataset.w/100;if(n)t.style.transform=`scaleX(${m/n})`}));
