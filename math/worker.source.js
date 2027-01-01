// Only the packaged kernel is executable. Messages contain data, never source.
const base='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/'
let pending, runtime
onmessage=async({data:m})=>{
 if(m?.version!==2||!Number.isSafeInteger(m.id))return
 if(m.type==='cancel'){if(pending===m.id)pending=null;return}
 if(m.type!=='solve'||!['line','array','place','clock','ruler','fraction','balance','geometry','chart','split'].includes(m.kind)||
    ![m.a,m.b].every(v=>Number.isInteger(v)&&v>=0&&v<=12))return
 pending=m.id
 try{
  if(!runtime){
   importScripts(base+'pyodide.js')
   runtime=loadPyodide({indexURL:base}).then(py=>{py.runPython(kernel);return py.globals.get('solve')})
  }
  const solve=await runtime
  if(pending===m.id)postMessage({id:m.id,value:solve(m.kind,m.a,m.b)})
 }catch{postMessage({id:m.id,error:true})}
}
