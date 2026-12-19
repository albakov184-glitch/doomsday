(()=>{
const c=document.querySelector('#mist'),g=c.getContext('2d'),toggle=document.querySelector('#fx')
const motion=matchMedia('(prefers-reduced-motion: reduce)')
let run=!motion.matches,visible=true,frame=0,last=0,clock=0
try{run=run&&localStorage.getItem('doomsdayFx')!=='off'}catch{}
const cloud=document.createElement('canvas'),ctx=cloud.getContext('2d')
cloud.width=cloud.height=384
const grain=ctx.createImageData(384,384),noise=Float32Array.from({length:65536},()=>Math.random())
function sample(x,y){
 let a=x|0,b=y|0,u=x-a,v=y-b
 u=u*u*(3-2*u);v=v*v*(3-2*v)
 const i=(b&255)*256+(a&255)
 return (noise[i]*(1-u)+noise[(i+1)&65535]*u)*(1-v)+(noise[(i+256)&65535]*(1-u)+noise[(i+257)&65535]*u)*v
}
function fb(x,y){let s=0,w=.53;for(let i=0;i<6;i++){s+=sample(x,y)*w;x=x*2.08+5;y=y*2.03+10;w*=.51}return s}
for(let y=0;y<384;y++)for(let x=0;x<384;x++){
 const a=x/69,b=y/54,f=fb(a,b),d=fb(a+f*3,b+f*2),i=(y*384+x)*4
 const edge=Math.max(0,1-Math.hypot(x-192,y-192)/192)
 grain.data[i]=135;grain.data[i+1]=218;grain.data[i+2]=168;grain.data[i+3]=Math.max(0,d-.31)*380*edge**1.25
}
ctx.putImageData(grain,0,0)
const sparks=Array.from({length:86},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6.28])
function resize(){const q=Math.min(1.5,devicePixelRatio);c.width=Math.round(c.clientWidth*q);c.height=Math.round(c.clientHeight*q)}
new ResizeObserver(resize).observe(c);resize()
function paint(now){
 frame=requestAnimationFrame(paint)
 if(now-last<33)return
 clock+=Math.min(70,now-last)/1000;last=now
 const w=c.width,h=c.height,t=clock
 g.clearRect(0,0,w,h)
 for(let i=0;i<9;i++){
  const px=(i%3)*.51+.12*Math.sin(t*.14+i*2),py=i<6?.85+.065*Math.cos(t*.17+i):.25+.14*Math.sin(i+t*.1)
  if(i>=6&&px>.58)continue
  const s=Math.max(w*.65,h*.78)
  g.save();g.translate(px*w,h*py);g.scale(1,.54);g.rotate(i+t*(i%2?.051:-.041));g.globalAlpha=i<6?.52:.22;g.drawImage(cloud,-s/2,-s/2,s,s);g.restore()
 }
 for(const [x,y,z,phase] of sparks){
  const v=(y+t*(.016+z*.035))%1,px=x*w+Math.sin(phase+t*.43)*w*.028,py=h*(1-v)
  const size=(.42+z*1.35)*Math.min(1.4,w/850+.4)
  g.globalAlpha=Math.min(1,Math.sin(v*Math.PI)*(.5+.32*Math.sin(phase+t*1.6)))*(v>.52?.42:1)
  g.fillStyle='#82ff9b35';g.beginPath();g.arc(px,py,size*3,0,7);g.fill()
  g.fillStyle='#d2ffce';g.beginPath();g.arc(px,py,size,0,7);g.fill()
 }
 g.globalAlpha=1
}
function apply(){
 cancelAnimationFrame(frame);g.clearRect(0,0,c.width,c.height)
 document.body.classList.toggle('still',!run)
 toggle.setAttribute('aria-pressed',String(run));toggle.title=run?'Отключить эффекты':'Включить эффекты';toggle.setAttribute('aria-label',toggle.title)
 if(run&&visible&&!document.hidden&&!document.querySelector('dialog').open)frame=requestAnimationFrame(paint)
}
toggle.onclick=()=>{run=!run;try{localStorage.setItem('doomsdayFx',run?'on':'off')}catch{}apply()}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;apply()}).observe(c)
new MutationObserver(apply).observe(document.querySelector('dialog'),{attributes:true,attributeFilter:['open']})
document.addEventListener('visibilitychange',apply)
motion.addEventListener('change',()=>{run=!motion.matches;apply()})
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');io.unobserve(e.target)}}))
document.querySelectorAll('section+section').forEach(el=>io.observe(el));apply()
})()
