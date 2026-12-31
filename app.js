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
