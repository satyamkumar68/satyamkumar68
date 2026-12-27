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
const runs=[[1,20.3556,2.5919,true,false],[2,7.9635,0.0724,true,false],[3,14.0623,16.7137,false,false],[4,17.1383,0.0617,true,false],[5,8.8481,0.056,true,false],[6,14.4059,16.0419,false,false],[7,24.4632,0.0829,true,false],[8,15.1242,16.7397,false,false],[9,13.4371,15.8528,false,false],[10,14.2248,15.6108,false,false],[11,18.1031,0.0724,true,false],[12,11.1762,0.0837,true,false],[13,4.978,0.0811,true,false],[14,13.2732,0.0622,true,false],[15,30.6364,0.0642,true,false],[16,17.3708,0.0726,true,false],[17,15.1616,0.0718,true,false],[18,12.3018,14.495,false,false],[19,12.3612,12.3567,false,false],[20,15.8141,15.6318,false,false],[21,19.9575,17.914,false,false],[22,9.8627,12.4317,false,false],[23,12.9472,12.9778,false,false],[24,11.1708,11.3524,false,false],[25,14.8191,14.0637,false,false],[26,13.9077,13.7635,false,false],[27,12.7904,12.3374,false,false],[28,7.3778,7.7338,false,false],[29,10.5658,10.5482,false,false],[30,14.1917,13.8237,false,false],[31,8.0152,8.0939,false,false],[32,14.4187,15.2984,false,false],[33,12.1933,12.3847,false,false],[34,16.4784,0.0786,true,false],[35,7.3724,7.0063,false,false],[36,11.6933,12.1723,false,true],[37,7.6335,8.122,false,true],[38,6.4505,6.3576,false,true],[39,8.8055,8.8966,false,true],[40,6.5286,6.8934,false,true],[41,8.8088,8.6092,false,true],[42,7.3149,7.2067,false,true],[43,12.3466,12.5277,false,true],[44,9.2812,9.3547,false,true],[45,11.4485,11.6069,false,true],[46,7.8732,8.0105,false,true],[47,7.9106,7.9278,false,true],[48,5.1983,5.088,false,true],[49,9.9877,10.0158,false,true],[50,9.2435,9.3277,false,true],[51,8.5623,8.2558,false,true],[52,10.1325,10.2424,false,true],[53,9.0191,9.4107,false,true],[54,8.2025,7.9807,false,true],[55,10.708,10.7158,false,true],[56,9.2967,5.1848,false,true],[57,17.2754,17.2147,false,false],[58,10.9477,11.2186,false,false],[59,12.9579,13.4307,false,false],[60,11.1589,0.066,true,false],[61,41.862,0.065,true,false],[62,15.8509,15.215,false,false],[63,10.4478,10.6516,false,false],[64,10.9677,10.9986,false,false],[65,16.6214,16.0239,false,false],[66,11.2549,11.5735,false,false],[67,8.2602,8.1346,false,false],[68,14.9815,15.1887,false,false]]
const questions={"2":"What is the maximum allowed duration for temporary break-glass access?","3":"Where are production database credentials forbidden from being shared?","9":"How fast must emergency deprovisioning occur for adverse employee departures?","15":"What is the response SLA for a Sev-1 incident?","22":"How long do engineering teams have to resolve action items resulting from a post-mortem?","34":"What happens during Sev-0 and Sev-1 incidents regarding ad-hoc team communications?","36":"What is the annual gym membership reimbursement allowance for employees?"}
const chooser=document.querySelector('#timing-id')
if(chooser){
const show=()=>{
const [id,first,last,extracted,abstained]=runs.find(r=>r[0]===Number(chooser.value))
const kind=extracted?'Direct excerpt':abstained?'Qwen · declined':'Qwen · generated'
document.querySelector('#trace-kind').textContent=kind
document.querySelector('#trace-question').textContent=questions[id]||'Question '+id+' in the published evaluation set'
document.querySelector('#trace-delta').textContent=Math.abs(last-first).toFixed(3)+' s '+(last>first?'slower':'faster')
for(const [i,n] of [first,last].entries()){
const el=document.getElementById('time-'+i)
el.textContent=n.toFixed(3)+' s'
el.previousElementSibling.firstElementChild.style.width=n/42*100+'%'
}
}
chooser.onchange=show
for(const btn of document.querySelectorAll('[data-id]'))btn.onclick=()=>{chooser.value=btn.dataset.id;show()}
show()
}
const shots=document.querySelectorAll('[data-shot]')
for(const button of shots)button.onclick=()=>{
for(const b of shots)b.setAttribute('aria-pressed',String(b===button))
const reply=button.dataset.shot==='15'
const pic=document.querySelector('#screen')
pic.src=reply?'incident.jpg':'abstention.jpg'
pic.alt=reply?'Knowledge Copilot citing the incident playbook and a 30-minute response deadline':'Knowledge Copilot declining the gym reimbursement question'
document.querySelector('#replay-caption').textContent=reply?'Question 15 · The response deadline is 30 minutes. Status updates are due every 60 minutes.':'Question 36 · No gym allowance appears in the corpus, so the assistant declines to give a number.'
}

