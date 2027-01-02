import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createSync,reconcile} from './cloud.js'
import {validSnapshot} from './snapshot.js'

const progress=x=>({version:2,current:'g1t1s01',k:0,avatar:0,skills:{g1t1s01:{phase:0,n:0,score:0,won:0,round:0,x}}})
test('Known curriculum only, including review, lab and boss snapshots',()=>{
 const db=progress(3)
 db.lab={index:0,kind:'clock',a:12,b:11}
 assert.ok(validSnapshot(db))
 delete db.lab
 db.spaced={skill:db.current,index:44,boss:'g6t2',queue:Array(10).fill(db.current),score:1,pos:2}
 assert.ok(validSnapshot(db))
 assert.ok(!validSnapshot({...db,name:'student'}))
 assert.ok(!validSnapshot({...db,current:'g6t2s14'}))
})
test('Stale writes reload and preserve independent lessons, with the latest edits in flight',async()=>{
 let remote=progress(4),rev=1,applied,conflicts=0
 const sync=createSync('test',null,async body=>{
  if(body.action==='mathLoad')return {value:remote,rev}
  if(body.rev!==rev){conflicts++;throw Object.assign(Error(),{status:409})}
  if(rev===2)sync.update({...body.value,avatar:1})
  remote=body.value
  return {rev:++rev}
 },value=>applied=value,()=>{})
 assert.ok(await sync.flush(true))
 assert.deepEqual(applied,progress(4))
 sync.update(progress(3))
 remote=progress(4)
 remote.skills.g6t2s13={phase:0,n:0,score:0,won:3}
 rev++
 assert.ok(await sync.flush())
 assert.equal(conflicts,1)
 assert.equal(remote.avatar,1)
 assert.equal(remote.skills.g1t1s01.x,3)
 assert.equal(remote.skills.g6t2s13.won,3)
})
test('A new device or an unchanged backup resumes the remote lesson',()=>{
 const r=progress(2)
 assert.deepEqual(reconcile(null,progress(5),r),r)
 assert.deepEqual(reconcile(progress(4),progress(4),r),r)
})
