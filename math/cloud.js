import {validSnapshot} from './snapshot.js?v=7'
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
const copy=v=>JSON.parse(JSON.stringify(v))

// Keep independent lessons, never downgrade awards, and take the latest review schedule.
export function reconcile(base,local,remote){
 if(!remote)return local
 if(!local||same(local,base))return remote
 // A fresh device may have opened the first lesson while the first read was offline.
 const first=local.skills.g1t1s01
 if(!base&&Object.keys(local.skills).length===1&&first&&!first.phase&&!first.won&&first.x===5&&
    !local.avatar&&!local.lab&&!local.spaced&&!local.rounds&&!local.crowns)return remote
 if(same(remote,base))return local
 const result=copy(local)
 for(const [id,r] of Object.entries(remote.skills)){
  const l=local.skills[id],old=base?.skills[id]
  if(!l||same(l,old)){result.skills[id]=r;continue}
  if(same(r,old))continue
  const rank=s=>(((s.won*6+s.phase)*21+s.n)*2+Number(!!s.ok))
  const best={...(rank(r)>rank(l)?r:l)}
  const schedule=(r.reviews||0)>(l.reviews||0)?r:l
  if(schedule.due)Object.assign(best,{due:schedule.due,interval:schedule.interval,reviews:schedule.reviews})
  best.round=Math.max(l.round||0,r.round||0)
  result.skills[id]=best
 }
 for(const [id,won] of Object.entries(remote.crowns||{}))if(won)(result.crowns??={})[id]=true
 for(const [id,n] of Object.entries(remote.rounds||{})){
  result.rounds??={}
  result.rounds[id]=Math.max(n,result.rounds[id]||0)
 }
 if(remote.mixTurn)result.mixTurn=Math.max(remote.mixTurn,result.mixTurn||0)
 if(base&&local.avatar===base.avatar)result.avatar=remote.avatar
 return result
}

export function createSync(key,initial,send,apply,status){
 let local=copy(initial),base=null,rev=null,timer,flight,delay=5000
 const cache=key+':synced'
 try{
  const previous=JSON.parse(localStorage.getItem(cache))
  if(validSnapshot(previous))base=previous
 }catch{}
 function remember(value,revision){
  if(!Number.isSafeInteger(revision)||revision<0)throw Error()
  rev=revision
  base=value
  try{localStorage.setItem(cache,JSON.stringify(value))}catch{}
 }
 async function run(pull){
  status('busy')
  for(let i=0;i<4;i++){
   if(pull||rev===null){
    const data=await send({action:'mathLoad'})
    if(data.value!==null&&!validSnapshot(data.value))throw Error()
    const merged=reconcile(base,local,data.value)
    remember(data.value,data.rev)
    pull=false
    if(!same(merged,local)){
     local=copy(merged)
     apply(copy(merged))
    }
   }
   if(!local||same(local,base))break
   if(!validSnapshot(local))throw Error()
   const value=local
   try{
    const result=await send({action:'mathSave',rev,value})
    remember(value,result.rev)
    if(same(local,base))break
   }catch(e){
    if(e.status!==409)throw e
    rev=null
   }
  }
  if(rev===null||!same(local,base))throw Error()
  delay=5000
  status('saved')
  return true
 }
 function flush(pull=false){
  clearTimeout(timer)
  timer=null
  if(!flight)flight=run(pull).catch(e=>{
   status('error',e.status)
   timer=setTimeout(()=>flush(),delay)
   delay=Math.min(60000,delay*2)
   return false
  }).finally(()=>{flight=null})
  return flight
 }
 function update(value){
  if(same(local,value))return
  local=copy(value)
  status('busy')
  timer??=setTimeout(()=>flush(),1800)
 }
 return {flush,update}
}
