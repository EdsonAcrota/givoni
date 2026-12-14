const assert=require('node:assert/strict')
const {model,ps,parseCSV}=require('./modelo')
const m=model(0)
assert.ok(Math.abs(ps(25)-3.169)<.001)
assert.ok(Math.abs(ps(-5)-.4018)<.001)
assert.ok(Math.abs(m.W(25,50)-9.881)<.01)
assert.ok(Math.abs(model(3400).P-66.615)<.001)
for(const z of [0,1000,3400,5000]){
 const a=model(z)
 for(let t=-5;t<=50;t++)for(let h=0;h<=100;h++){
   assert.ok(Math.abs(a.HR(t,a.W(t,h))-h)<1e-9)
   assert.ok(a.classify(t,h).length)
 }
}
for(const [t,h,zones] of [
 [2,45,[7]],[2.5,45,[5]],[8.5,45,[4]],[15,45,[3]],
 [21.5,40,[2,8]],[22,70,[1,8]],[27,50,[1,8]],[28,50,[2,8]],
 [25,85,[8,13,14]],[20,80,[3,14]],[30,40,[8,9,10,12]],
 [43,15,[8,11]],[10,34,[4,6]],[10,35,[4]],[24,50,[1,8]],
 [40.5,10,[8,10,11]],[44,20,[8,11]],[31.5,50,[8,9,12]]
])assert.deepEqual(m.classify(t,h),zones,t+' / '+h)
assert.deepEqual(parseCSV('T;HR\n21,5;30'),[[21.5,30]])
for(const s of ['T,HR\n,55','T,HR\n20,101','T,HR\n-10,50','T,HR','T,HR\n20,NaN'])assert.throws(()=>parseCSV(s))
assert.throws(()=>model(9999))
console.log('OK · psicrometría, 22 624 estados, umbrales, solapes y CSV')
