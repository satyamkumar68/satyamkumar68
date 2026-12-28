
;(()=>{
const q=s=>document.querySelector(s),reduce=matchMedia('(prefers-reduced-motion: reduce)'),c=q('#orbit')
if(!reduce.matches&&'IntersectionObserver'in window){
let ob=new IntersectionObserver(rows=>rows.forEach(({target,isIntersecting})=>{if(isIntersecting){target.classList.remove('waiting');ob.unobserve(target)}}),{rootMargin:'0px 0px 50px'})
document.querySelectorAll('.feature,.item,.prose figure,.preview').forEach(e=>{e.classList.add('rise','waiting');ob.observe(e)})
for(const el of document.querySelectorAll('.feature .image')){
el.onpointermove=e=>{if(e.pointerType!=='mouse')return;let b=el.getBoundingClientRect();el.style.transform='perspective(900px) rotateX('+(0.5-(e.clientY-b.top)/b.height)*8+'deg) rotateY('+((e.clientX-b.left)/b.width-.5)*10+'deg)'}
el.onpointerleave=()=>el.style.transform=''
}}
if(!c)return
const ctx=c.getContext('2d'),btn=q('#pause'),{sin,cos,PI}=Math
let t=.45,x=0,y=0,X=0,Y=0,paused=reduce.matches,visible=true,frame=0,last=0
function paint(){
ctx.clearRect(0,0,1200,960)
ctx.strokeStyle=getComputedStyle(document.documentElement).getPropertyValue('--blue')
for(let j=0;j<86;j++){
let a=2*PI*j/86
ctx.beginPath()
for(let i=0;i<=210;i++){
let u=i*PI/105, v=a+u*2+t, r=328+108*cos(v)+44*cos(3*u+t),z=150*sin(v)+118*sin(2*u+t*.53),p=r*cos(u),l=r*sin(u),tilt=.79+.13*sin(t)+y
let h=l*cos(tilt)-z*sin(tilt),w=p*cos(x)+sin(x)*(l*sin(tilt)+z*cos(tilt))
ctx.lineTo(601+1.08*w+.28*h,480+h-.2*w)}
ctx.globalAlpha=.42+.22*sin(a);ctx.lineWidth=1.8;ctx.stroke()}}
function tick(now){if(now-last>32){t+=Math.min(50,now-last)*.00043;last=now;x+=(X-x)*.085;y+=(Y-y)*.085;paint()}if(visible&&!paused)frame=requestAnimationFrame(tick)}
function sync(){cancelAnimationFrame(frame);btn.textContent=paused?'Play ↻':'Pause Ⅱ';paint();if(!paused&&visible)frame=requestAnimationFrame(tick)}
btn.onclick=()=>{paused=!paused;sync()};reduce.onchange=()=>{paused=reduce.matches;sync()}
c.onpointermove=e=>{let b=c.getBoundingClientRect();X=((e.clientX-b.left)/b.width-.5)*.85;Y=((e.clientY-b.top)/b.height-.5)*.66}
c.onpointerleave=()=>X=Y=0
q('.theme').addEventListener('click',paint)
sync();new IntersectionObserver(([a])=>{visible=a.isIntersecting;sync()}).observe(c)
})();