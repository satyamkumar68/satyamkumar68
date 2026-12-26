const root=document.documentElement
document.querySelector('.theme').onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('sk-theme',root.dataset.theme)}catch{}}
const stages=[
['01','Keep the heading with the passage','The loader reads each document. The chunker carries its title and section heading into the passage. This helps distinguish a response time for a Sev-1 incident from a similar number in another section.'],
['02','Index each passage twice','Ollama produces a vector with nomic-embed-text. PostgreSQL also stores a full-text representation. Both point to the same chunk, so a match from either search can lead back to the document.'],
['03','Search only documents the reader can open','Both search branches join document permissions using the current principal. Vector distance captures similar meanings. PostgreSQL full-text search picks up matching terms. A restricted passage cannot earn its way into the answer just by scoring highly.'],
['04','Combine ranks, then optionally rerank','A chunk ranked second in vector search and third in keyword search receives 1/62 + 1/63 ≈ 0.032. A first-place result from only one list gets 1/61 ≈ 0.016. This illustrative example shows how reciprocal rank fusion rewards agreement.'],
['05','Choose how to answer','An unambiguous lookup can return a direct excerpt. For questions requiring synthesis, Qwen generates an answer from the retrieved passages. If the evidence is insufficient, the system can decline to answer.']
]
for(const b of document.querySelectorAll('[data-step]'))b.onclick=()=>{
for(const btn of document.querySelectorAll('[data-step]'))btn.setAttribute('aria-pressed',String(btn===b))
const [id,title,text]=stages[Number(b.dataset.step)]
document.querySelector('#stage-title').textContent=title
document.querySelector('#stage-body').textContent=text
}
if(document.querySelector('[data-step]'))document.querySelector('[data-step]').click()
const canvas=document.querySelector('#terrain')
if(canvas){
const ctx=canvas.getContext('2d')
function draw(){
const blue=getComputedStyle(root).getPropertyValue('--blue').trim(),paper=getComputedStyle(root).getPropertyValue('--paper').trim()
ctx.setTransform(3,0,0,3,0,0);ctx.clearRect(0,0,570,380)
const line=(x,y,a,b)=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke()}
ctx.strokeStyle=blue;ctx.lineWidth=.7;ctx.globalAlpha=.28
for(let x of [32,534])for(let y of [39,330]){line(x-5,y,x+5,y);line(x,y-5,x,y+5)}
function point(u,v){
const peak=(x,y,a,b)=>Math.exp(-(((u-x)/a)**2+((v-y)/b)**2))
const z=163*peak(.57,.42,.177,.255)+92*peak(.29,.63,.175,.212)+56*peak(.79,.64,.155,.176)+29*peak(.2,.24,.145,.21)+7*Math.sin(11*u+3*v)*Math.sin(7*v)
return [15+379*u+159*v,210-103*u+141*v-z]
}
for(let j=0;j<=68;j++){
const v=j/68;ctx.beginPath()
for(let k=0;k<=150;k++){let [x,y]=point(k/150,v);if(k===0)ctx.moveTo(x,y);else ctx.lineTo(x,y)}
ctx.strokeStyle=blue;ctx.globalAlpha=.87;ctx.lineWidth=.88;ctx.stroke()
ctx.lineTo(570,390);ctx.lineTo(0,390);ctx.closePath();ctx.fillStyle=paper;ctx.globalAlpha=1;ctx.fill()
if(j<68){ctx.globalAlpha=.42;ctx.lineWidth=.6;for(let k=0;k<=64;k++)line(...point(k/64,v),...point(k/64,(j+1)/68))}
}
ctx.globalAlpha=1;ctx.fillStyle=blue;ctx.strokeStyle=blue;ctx.lineWidth=1
for(let [u,v,tag,dx,dy] of [[.57,.42,'q',30,-14],[.29,.62,'d₁',-52,-38],[.79,.64,'d₂',35,-42]]){
let [x,y]=point(u,v);ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.arc(x,y,9,0,Math.PI*2);ctx.stroke();line(x,y,x+dx,y+dy);ctx.font='italic 19px Georgia';ctx.fillText(tag,x+dx+(dx<0?-20:4),y+dy+1)}
}
draw();new MutationObserver(draw).observe(root,{attributes:true,attributeFilter:['data-theme']})
}