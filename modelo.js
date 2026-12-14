// SI. Presiones en kPa, razón de humedad en g/kg de aire seco.
function ps(t){
  const k=t+273.15
  const log=t<=0.01
    ? -5674.5359/k+6.3925247-.009677843*k+6.2215701e-7*k**2+2.0747825e-9*k**3-9.484024e-13*k**4+4.1635019*Math.log(k)
    : -5800.2206/k+1.3914993-.048640239*k+4.1764768e-5*k**2-1.4452093e-8*k**3+6.5459673*Math.log(k)
  return Math.exp(log)/1000
}
function model(z){
  if(!Number.isFinite(z)||z<0||z>5000) throw Error('Altitud fuera del rango')
  const P=101.325*(1-2.25577e-5*z)**5.2559
  const W=(t,h)=>621.945*h*ps(t)/(100*P-h*ps(t))
  const HR=(t,w)=>100*P*w/((621.945+w)*ps(t))
  function line(points){
    const a=points.map(([x,h])=>[x,W(x,h)])
    return x=>{
      for(let i=1;i<a.length;i++){
        const [l,u]=a[i-1], [r,v]=a[i]
        if(l<=x&&x<=r)return u+(x-l)*(v-u)/(r-l)
      }
      return NaN
    }
  }
  const comfort=line([[25.5,70],[27,50]])
  const tolerance=line([[26,75],[28,50]])
  const mass=line([[25.5,75],[31.5,50],[35,30]])
  const floor=line([[21.5,20],[35,8],[44,5]])
  const night=line([[31.5,50],[40,32],[44,20]])
  const evap=line([[25.5,75],[35.5,29],[38.5,20],[40.5,10]])
  const wind=line([[29,75],[31.5,50]])
  function classify(t,h){
    if(!Number.isFinite(t)||!Number.isFinite(h)||t< -5||t>50||h<0||h>100)throw Error('Estado fuera del dominio')
    const w=W(t,h), a=[], eps=1e-8
    const ok=t>=22&&t<=27&&h>=20&&(t<=25.5?h<=70:w<=comfort(t)+eps)
    const mild=t>=21.5&&t<=28&&h>=20&&(t<=26?h<=75:w<=tolerance(t)+eps)
    if(ok)a.push(1)
    else if(mild)a.push(2)
    if(t<21.5)a.push(t<2.5?7:t<8.5?5:t<15?4:3)
    if((t<23&&h<20)||(t>=5&&t<=13&&h<35))a.push(6)
    if(t>=21.5)a.push(8)
    if(!mild&&t>=21.5){
      const m=w>=floor(t)-eps&&w<=mass(t)+eps
      const e=t<25.5?h<20:w<=evap(t)+eps
      const n=!m&&t>=31.5&&w<=night(t)+eps&&(t<=35?w>=mass(t)-eps:w>=floor(t)-eps)
      const v=h>=20&&h<=75&&(t<=29||w<=wind(t)+eps)
      if(m)a.push(9)
      if(e)a.push(10)
      if(n)a.push(11)
      if(v)a.push(12)
      if((t>=24&&h>=80)||(t>28&&!m&&!e&&!n&&!v))a.push(13)
    }
    if(t>=20&&h>=80)a.push(14)
    return a
  }
  return {P,W,HR,classify}
}
function parseCSV(s){
  const lines=s.trim().split(/\r?\n/)
  const sep=lines[0].includes(';')?';':','
  if(lines.shift().toLowerCase().replace(/\s/g,'')!=='t'+sep+'hr'||!lines.length)throw Error('Se espera la cabecera T,HR y al menos un registro.')
  return lines.map((l,i)=>{
    const pair=l.split(sep).map(x=>x.trim().replace(',','.'))
    if(pair.length!==2||pair.some(x=>!/^[-+]?\d+(\.\d+)?$/.test(x))||+pair[0]< -5||+pair[0]>50||+pair[1]<0||+pair[1]>100)throw Error('Revisa la fila '+(i+2)+' del CSV.')
    return pair.map(Number)
  })
}
if(typeof module!=='undefined')module.exports={model,ps,parseCSV}
