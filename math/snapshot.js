// Shared by the static game and the private account service. No free text.
const counts=[13,9,10,11,11,13,12,12,12,11,10,13]
const skill=id=>{
 const m=typeof id==='string'&&/^g([1-6])t([12])s(\d\d)$/.exec(id)
 return !!m&&+m[3]>0&&+m[3]<=counts[2*m[1]+ +m[2]-3]
}
const final=id=>typeof id==='string'&&/^g[56]t[12]$/.test(id)
const record=v=>!!v&&typeof v==='object'&&!Array.isArray(v)
const int=max=>v=>Number.isSafeInteger(v)&&v>=0&&v<=max
const flag=v=>typeof v==='boolean'
const counter=int(1e9)
const map=(key,rule)=>v=>record(v)&&Object.entries(v).every(([k,x])=>key(k)&&rule(x))
const fields=(v,rules)=>record(v)&&Object.entries(v).every(([k,x])=>Object.hasOwn(rules,k)&&rules[k](x))
function attempt(v){
 return record(v)&&int(4)(v.phase)&&int(v.phase===1?4:20)(v.n)&&int(20)(v.score)&&int(3)(v.won)&&
 fields(v,{phase:int(4),n:int(20),score:int(20),won:int(3),x:int(10),round:counter,
  interval:int(3),due:int(1e14),reviews:counter,miss:flag,ok:flag,hint:flag,review:flag})
}
function review(v){
 return record(v)&&skill(v.skill)&&int(63)(v.index)&&
 (!v.queue||Array.isArray(v.queue)&&v.queue.length<=137&&v.queue.every(skill)&&v.queue[v.pos]===v.skill)&&
 (!v.boss||v.queue?.length===10&&int(10)(v.score))&&
 fields(v,{skill,index:int(63),queue:Array.isArray,pos:int(136),boss:b=>b===null||final(b),score:int(10),prep:flag,miss:flag,done:flag})
}
function lab(v){
 const operand=x=>x===null||int(12)(x)
 return record(v)&&int(11)(v.index)&&['line','array','place','clock','ruler','fraction','balance','geometry','chart'].includes(v.kind)&&
 fields(v,{index:int(11),kind:x=>typeof x==='string',a:operand,b:operand,quiz:flag,solved:flag,missed:flag})
}
export function validSnapshot(v){
 return record(v)&&v.version===2&&skill(v.current)&&record(v.skills)&&Object.hasOwn(v.skills,v.current)&&int(1)(v.avatar)&&
 fields(v,{version:x=>x===2,current:skill,k:int(136),avatar:int(1),skills:map(skill,attempt),
  mixTurn:counter,rounds:map(k=>skill(k)||final(k),counter),crowns:map(final,flag),lab,spaced:review})
}
