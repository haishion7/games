const kernel="\"\"\"Trusted arithmetic kernel. Imported by the authoring CLI and bundled for the worker.\"\"\"\nfrom fractions import Fraction\n\n# Ranges are inclusive. The last predicate constrains the operand pair.\nRULES = {\n    'line': (0, 10, 1, 10, lambda a,b:a+b<=10, lambda a,b:a+b),\n    'array': (1, 6, 1, 8, lambda a,b:True, lambda a,b:a*b),\n    'place': (1, 9, 0, 9, lambda a,b:True, lambda a,b:10*a+b),\n    'clock': (1, 12, 0, 11, lambda a,b:True, lambda a,b:5*b),\n    'ruler': (0, 9, 1, 10, lambda a,b:a<b, lambda a,b:b-a),\n    'fraction': (1, 10, 2, 10, lambda a,b:a<=b, lambda a,b:Fraction(a,b)),\n    'balance': (1, 10, 1, 10, lambda a,b:True, lambda a,b:abs(a-b)),\n    'geometry': (1, 8, 1, 6, lambda a,b:True, lambda a,b:2*(a+b)),\n    'chart': (1, 10, 1, 10, lambda a,b:True, lambda a,b:a+b),\n    'split': (1, 10, 0, 10, lambda a,b:b<=a, lambda a,b:a-b)\n}\n\ndef solve(kind,a,b):\n    lo,hi,left,right,valid,op=RULES[kind]\n    if type(a)!=int or type(b)!=int or not (lo<=a<=hi and left<=b<=right and valid(a,b)):\n        raise ValueError('invalid operands')\n    return str(op(a,b))\n"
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
