import assert from 'node:assert/strict'
import {drills,modes,updateRecord,validatedRecords} from './drills.js'

assert.equal(modes.length,15)
assert.equal(new Set(drills.map(d=>d.id)).size,drills.length)
for(let i=0;i<14;i++) assert(drills.some(d=>d.mode===i))
for(const d of drills){
  assert(d.n>=1&&d.n<=72)
  assert(d.options||d.accept||d.parts||d.mode===6)
  if(d.options) for(const script of [0,1]){
    const values=d.options.map(o=>Array.isArray(o)?o[script]:o)
    assert(values.every(Boolean)&&new Set(values).size===values.length,d.id)
    if(d.mode===1)assert.equal(values[0],d.voice[script])
  }
  if(d.mode===6)assert.equal(d.skill,null)
}
let day=20000,r
for(const delay of [1,3,7,14,30,30]){
  r=updateRecord(r,true,day)
  assert.equal(r.due,day+delay)
  assert.equal(updateRecord(r,true,day).due,r.due)
  day=r.due
}
r=updateRecord(r,false,day)
assert(r.wrong&&r.due===day&&r.hits===6)
assert.equal(updateRecord(r,true,day).due,day+1)
assert.throws(()=>validatedRecords({picture:{hits:-1}}))
assert.deepEqual(validatedRecords({picture:r}),{picture:r})
console.log(drills.length,'items, both scripts, schedule and progress checks OK')
