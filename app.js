const $=id=>document.getElementById(id)
const labels=['','Confort','Confort permisible','Ganancias internas','Solar pasiva','Solar activa','Humidificación','Calefacción','Protección solar','Masa térmica','Evaporación','Descarga nocturna','Ventilación','Aire acondicionado','Deshumidificación']
const tips=['','Conserva la sombra y comprueba la temperatura radiante y la actividad.','Revisa ropa y control de ventanas con los ocupantes.','Reduce pérdidas y estima el calor de personas y equipos por horario.','Orienta la captación hacia el sol de invierno y limita pérdidas nocturnas.','Evalúa colectores y almacenamiento con el recurso solar disponible.','Mide la humedad interior antes de añadir vapor. Revisa superficies frías.','Calcula la carga después de mejorar aislamiento y estanqueidad.','Estudia la incidencia solar por fachada y hora antes de dimensionar aleros.','Expón masa interior y comprueba el desfase del pico de calor.','Comprueba el bulbo húmedo y el agua disponible antes de enfriar por evaporación.','Ventila la masa de noche solo si el aire exterior permite evacuar calor.','Verifica el recorrido del aire, su calidad y la velocidad en la zona ocupada.','Simula las cargas sensibles y latentes después de las medidas pasivas.','Controla fuentes de vapor y compara el punto de rocío con las superficies.']
const colors=['','#158259','#75ad41','#eca332','#e37c31','#c85532','#a55c99','#ac4039','#a37512','#3677b0','#159897','#5955ad','#3095c6','#725483','#526ba8']
let focusId=0,series=null,air,points,topW
const cv=$('chart'), c=cv.getContext('2d')
c.scale(2,2)
const X=t=>48+(t+5)*14.6,Y=w=>478-440*w/topW
function draw(){
  const {P,W,HR,classify}=air
  topW=Math.ceil(Math.max(30*101.325/P,...points.map(([t,h])=>W(t,h)+1))/5)*5
  c.fillStyle='white';c.fillRect(0,0,900,540)
  // Sample the same classification as the numerical panel, one pixel per cell.
  for(let i=0;i<803;i++){
    const t=(i+.5)/14.6-5, max=Math.min(topW,W(t,100))
    for(let j=0;j<440*max/topW;j++){
      const w=(j+.5)*topW/440, h=Math.min(100,HR(t,w)),a=classify(t,h)
      const ids=focusId?(a.includes(focusId)?[focusId]:[]):a.filter(n=>n!==8)
      c.fillStyle=ids.length?colors[ids[Math.floor((i+j)/5)%ids.length]]+(focusId?'a6':'66'):'#f5f8f7'
      c.fillRect(48+i,477-j,1,1)
    }
  }
  function line(x,y,u,v,color){
    c.strokeStyle=color;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
  }
  c.font='14px system-ui';c.textAlign='center';c.fillStyle='#324f47'
  for(let t=-5;t<=50;t+=5){
    line(X(t),478,X(t),Y(Math.min(topW,W(t,100))),'#163b3625')
    c.fillText(t,X(t),500)
  }
  for(let w=0;w<=topW;w+=topW>50?10:5){
    line(48,Y(w),851,Y(w),'#163b3625');c.fillText(w,873,Y(w)+5)
  }
  for(let h=10;h<=100;h+=10){
    c.strokeStyle=h===100?'#163b36':'#25463f85';c.lineWidth=h===100?2:1
    c.beginPath()
    let t=-5,w=0
    for(;t<=50.001;t+=.1){w=W(t,h);if(w>topW)break;c.lineTo(X(t),Y(w))}
    c.stroke()
    if(h<=80||h===100)c.fillText(h+'%',X(t)-14,Y(Math.min(topW,w))-7)
  }
  c.lineWidth=1.5;line(48,478,851,478,'#34564f');line(851,478,851,38,'#34564f')
  if(!focusId||focusId===8){
    c.setLineDash([5,4]);line(X(21.5),478,X(21.5),50,colors[8]);c.setLineDash([])
    c.fillStyle='#815600';c.fillText('8 · Sombra →',X(21.5)+53,64)
  }
  c.fillStyle='#183930';c.fillText('Temperatura seca (°C)',450,530)
  c.textAlign='right';c.fillText('Razón de humedad (g/kg)',851,16)
  c.textAlign='left';c.fillText('GIVONI    /    CANARIAS     •     '+P.toFixed(2)+' kPa     •     Curvas de HR',48,16)
  c.textAlign='center'
  const pins=[[24,45],[27.4,42],[18,52],[11,60],[5,60],[10,18],[-1,60],null,[33,31],[37,11],[41,21],[29,65],[40,53],[26,90]]
  pins.forEach((pair,i)=>{
    if(!pair||(focusId&&focusId!==i+1))return
    const [t,h]=pair,w=W(t,h)
    if(Y(w)<51||!classify(t,h).includes(i+1))return
    c.fillStyle=colors[i+1];c.beginPath();c.arc(X(t),Y(w),10,0,7);c.fill()
    c.fillStyle='white';c.fillText(i+1,X(t),Y(w)+5)
  })
  for(const [t,h] of points){
    c.beginPath();c.arc(X(t),Y(W(t,h)),points.length===1?7:3,0,7)
    c.fillStyle='#102b28';c.fill();c.strokeStyle='white';c.lineWidth=points.length===1?2:.6;c.stroke()
  }
  c.lineWidth=1
}
function update(){
  if(!$('form').checkValidity()){
    $('status').textContent='Último cálculo válido. Revisa T (−5 a 50), HR (0 a 100) y altitud (0 a 5000).'
    return
  }
  air=model(+$('alt').value)
  points=series||[[+$('temp').value,+$('rh').value]]
  const [t,h]=points[0],n=points.length
  $('press').textContent=air.P.toFixed(2)+' kPa'
  $('props').textContent=series?n+' registros · Porcentajes con solapes':air.W(t,h).toFixed(2)+' g/kg de aire seco · '+(ps(t)*h/100).toFixed(3)+' kPa de vapor'
  const counts=labels.map(()=>0)
  for(const [x,y] of points)for(const id of air.classify(x,y))counts[id]++
  $('title').textContent=series?'Frecuencia por estrategia':'Estrategias del punto'
  $('results').innerHTML=counts.map((v,i)=>v?'<details '+(series?'':'open')+'><summary>'+dot(i)+i+' · '+labels[i]+(series?' — '+v+' ('+(v*100/n).toFixed(1)+' %)':'')+'</summary><p>'+tips[i]+'</p></details>':'').join('')
  $('status').textContent=focusId?'Zona '+focusId+' · '+labels[focusId]:'Franjas = solapes · Selecciona un punto o una zona'
  $('legend').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',focusId===i+1))
  draw()
}
function dot(i){return '<i style="background:'+colors[i]+'"></i>'}
labels.forEach((s,i)=>{
  if(!i)return
  const b=document.createElement('button')
  b.innerHTML=dot(i)+i+' · '+s
  b.onclick=()=>{focusId=focusId===i?0:i;update();if(focusId)$('status').textContent+=' · '+tips[i]}
  $('legend').append(b)
})
function loadSeries(data){
  series=data
  $('temp').disabled=$('rh').disabled=!!data
  $('msg').textContent=''
  focusId=0;update()
}
$('form').oninput=update
$('form').onsubmit=e=>e.preventDefault()
$('example').onclick=()=>loadSeries([[10,30],[18,60],[24,50],[25,85],[30,40],[43,15]])
$('clear').onclick=()=>loadSeries(null)
$('file').onchange=async e=>{
  try{loadSeries(parseCSV(await e.target.files[0].text()))}
  catch(err){$('msg').textContent=err.message+' Se conserva la selección anterior.'}
  e.target.value=''
}
$('reset').onclick=()=>{focusId=0;update()}
cv.onclick=e=>{
  if(series){$('status').textContent='Pulsa «Volver a un punto» para editar la selección.';return}
  const t=Math.min(50,Math.max(-5,(900*e.offsetX/cv.clientWidth-48)/14.6-5))
  const h=air.HR(t,Math.max(0,(478-540*e.offsetY/cv.clientHeight)*topW/440))
  if(h>101)return
  $('temp').value=t.toFixed(1);$('rh').value=Math.min(100,h).toFixed(1);update()
}
function download(name,url){const a=document.createElement('a');a.href=url;a.download=name;a.click()}
$('save').onclick=()=>download('givoni.png',cv.toDataURL())
$('export').onclick=()=>{
  if(!$('form').reportValidity())return
  const csv=['T_C,HR_pct,Alt_m,P_kPa,W_gkg,Zonas',...points.map(([t,h])=>[t,h,+$('alt').value,air.P.toFixed(4),air.W(t,h).toFixed(4),air.classify(t,h).join('|')].join(','))].join('\n')
  const url=URL.createObjectURL(new Blob([csv],{type:'text/csv'}))
  download('analisis.csv',url);setTimeout(()=>URL.revokeObjectURL(url),2000)
}
update()
