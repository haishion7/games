import assert from 'node:assert/strict'
import {songs} from './songs.js'
import {parseLines,sampleLines} from './notebook.js'
assert.equal(new Set(songs.map(x=>x.id)).size,40)
assert.deepEqual([0,1,2,3].map(n=>songs.filter(x=>x.group===n).length),[15,10,8,7])
for(const song of songs) {
  assert(!song.lines)
  assert(song.fields.slice(0,5).every(pair=>pair.length===2&&pair.every(Boolean)))
}
for(const line of sampleLines){
  for(const [s,j] of [[line.text,line.jyutping],[line.spoken,line.spokenJyutping]]){
    assert.equal(s.match(/\p{Script=Han}/gu).length,j.split(' ').length)
    assert(j.split(' ').every(x=>/^[a-z]+[1-6]$/.test(x)&&!/[ptk][245]$/.test(x)))
  }
}
assert.equal(parseLines('甲\r\n乙',false).length,2)
assert.equal(parseLines('{"lines":[{"text":"甲","review":true}]}',true)[0].review,undefined)
for(const bad of ['[]','[{}]','[{"text":1}]','[null]','not json']) assert.throws(()=>parseLines(bad,true))
console.log('40 candidates, 3 sample lines, TXT and JSON validation OK')
