const base='https://cdn.jsdelivr.net/pyodide/v0.27.7/full/'
importScripts(base+'pyodide.js')
const ready=loadPyodide({indexURL:base})
onmessage=async({data:[a,b]})=>{
 if(![a,b].every(Number.isInteger)||a<0||a>10||b<0||b>a)return
 const py=await ready
 py.globals.set('whole',a)
 py.globals.set('part',b)
 postMessage([a,b,py.runPython('whole - part')])
}
