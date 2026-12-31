const $=s=>document.querySelector(s)
const field=$('#entry'), theme=$('#theme'), canvas=$('canvas'), ctx=canvas.getContext('2d')
function update(){
 const value=field.value
 let message='Checked in this tab. Use a made-up example. Scores are estimates.', level=0
 if(value.length>100)message='Over 100 UTF-16 units. No score calculated.'
 else if(value && typeof zxcvbn!=='function')message='Scoring library unavailable.'
 else if(value){
  const {score,feedback}=zxcvbn(value)
  level=score+1
  message=['Very weak','Weak','Fair','Strong','Very strong'][score]+' · '+score+'/4 — '+(feedback.warning||feedback.suggestions[0]||'An estimate only. Use a unique password for every account.')
 }
 $('#status').textContent=message
 $('#meter').style.setProperty('--level',level*20+'%')
}
field.oninput=update
$('#clear').onclick=()=>{field.value='';update();field.focus()}
window.onpagehide=()=>{field.value='';update()}
update()
const styles=[
 'Axon 090b10 adff63','Shelf f5e9ce 992f18','Honey ffe4a3 763b06','Reelmark c5fbe2 075c48',
 'Runway ede3dd 862649','Orvante 111111 ffffff','Facet 0b1026 99cbff','Moss 183529 bef58a',
 'Solar ffeadb b33e11','Freight 15222a ffb75c','Laptop e3e6ff 4032aa','Wave 050409 97aaff',
 'Wild ddf2fd 036185','Bookshop 19120e f9cb82','Smoothie ffbaca 871038','Jack 311269 f0de56'
].map(s=>s.split(' '))
styles.forEach(([name],i)=>theme.add(new Option('Scene '+String(i+1).padStart(2,'0')+' / '+name,i)))
let mode=0,color,x=0,y=0
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function scene(){
 mode=theme.selectedIndex
 const [name,bg,accent]=styles[mode]
 color='#'+accent
 const root=document.documentElement.style
 root.setProperty('--bg','#'+bg)
 root.setProperty('--accent',color)
 root.setProperty('--ink',bg[0]>'9'?'#161419':'#fafafa')
 $('h1').style.fontFamily=[1,4,7,8,13].includes(mode)?'Georgia':'Arial'
 draw(0)
}
theme.onchange=scene
canvas.onpointermove=e=>{
 x=e.offsetX/canvas.clientWidth-.5
 y=e.offsetY/canvas.clientHeight-.5
}
function draw(t){
 ctx.clearRect(0,0,960,960)
 ctx.fillStyle=color
 const tau=Math.PI*2, sin=Math.sin,cos=Math.cos
 for(let i=0;i<12000;i++){
  const u=i%200/200,v=Math.floor(i/200)/60,a=u*tau,b=v*tau
  let r=260+105*cos(b+3*a+t),X=r*cos(a),Y=r*sin(a),Z=105*sin(b+3*a+t)+90*sin(3*a+t)
  switch(mode){
   case 1:X=640*(u-.5);Y=420*(v-.5)+60*sin(12*u+t);Z=50*sin(a*12);break
   case 2:r=290*Math.sqrt(v)*(1+.18*cos(6*a+t));X=r*cos(a);Y=r*sin(a);Z=90*cos(6*a);break
   case 3:X=650*(u-.5);Y=290*(v-.5)-170*sin(a/2)+80;Z=90*cos(7*a+t);break
   case 4:X=(u-.5)*(180+540*v);Y=550*(v-.5);Z=90*sin(b*4+t);break
   case 5:X=570*(u-.5);Y=570*(v-.5);Z=100*Math.sign(sin(a+b+t));break
   case 6:r=370*(1-Math.abs(2*v-1));X=r*cos(a);Y=770*(v-.5);Z=r*sin(a);break
   case 7:Y=200*v+65*sin(4*a+t)*v-100;X=350*v*cos(a);Z=350*v*sin(a);break
   case 8:X=340*cos(a)*v;Y=340*sin(a)*v;Z=60*sin(40*v-t);break
   case 9:X=620*(u-.5);Y=580*(v-.5);Z=110*cos(a*5+t);break
   case 10:X=640*(u-.5);Y=v<.6?600*v-320:40;Z=v<.6?0:(v-.6)*800;break
   case 11:X=800*(u-.5);Y=155*sin(a+t+v*3)+90*cos(a*2+t);Z=180*cos(b);break
   case 12:X=180*cos(a)+145*Math.sign(cos(a));Y=180*sin(a);Z=120*sin(b+t+a);break
   case 13:X=610*(u-.5);Y=390*(v-.5)-X*.32;Z=100*sin(16*a+t);break
   case 14:r=235+100*sin(5*a+t+b);X=r*cos(a);Y=r*sin(a);Z=120*cos(b);break
   case 15:X=325*sin(b)*cos(a);Y=325*cos(b);Z=325*sin(b)*sin(a)
  }
  const h=.45*sin(t*.45)+x*1.6,k=.48+y*1.6+.18*cos(t)
  const d=Z*cos(h)-X*sin(h),depth=(Y*sin(k)+d*cos(k))/500
  const size=2.6+2*depth
  ctx.globalAlpha=Math.max(.06,.51+depth*.65)
  ctx.fillRect(480+X*cos(h)+Z*sin(h),480+Y*cos(k)-d*sin(k),size,size)
 }
}
scene()
let last=0
function loop(ms){
 if(!reduced.matches&&ms-last>33){draw(ms*.00065);last=ms}
 requestAnimationFrame(loop)
}
requestAnimationFrame(loop)
