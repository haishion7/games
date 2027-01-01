"""Run directly. Pass a game URL for browser checks, plus --python for CDN parity."""
import copy, json, sys, tempfile
from pathlib import Path
from build import ROOT, REGISTRY, RULES, CHECK, pairs, question, activities, unique, validate, build, solve
from fractions import Fraction

def properties():
    cases=[]
    for kind in RULES:
        for a,b in pairs(kind):
            value=solve(kind,a,b)
            assert Fraction(value)==CHECK[kind](a,b)
            if kind in REGISTRY:question(kind,a,b,17,1)
            cases.append([kind,a,b,value])
    for seed in [0,1,17,4294967295]:
        batch=activities(seed)
        assert batch==activities(seed)
        unique(sum(batch.values(),[]))
    row=batch['line'][0]
    mutated=copy.deepcopy(row)
    mutated['prompt']['zh-CN']='反向移动'
    for bad in [lambda:unique([row,row]),lambda:validate(mutated),lambda:validate(dict(row,answer='99')),
                lambda:solve('fraction',2,0),lambda:solve('line',10,2)]:
        try:bad()
        except ValueError:continue
        raise AssertionError('invalid case accepted')
    with tempfile.TemporaryDirectory() as out:
        build(17,Path(out))
        for f in Path(out).iterdir():assert f.read_bytes()==(ROOT/f.name).read_bytes()
    print('PASS',len(cases),'valid pairs, 4 seeds, 5 negative checks, reproducible build')
    return cases

def browser(url,cases):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        browser=pw.chromium.launch()
        p=browser.new_page(viewport={'width':360,'height':810})
        p.set_default_timeout(10000)
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.route('https://cdn.jsdelivr.net/**',lambda r:r.abort())
        p.goto(url)
        p.wait_for_selector('#lab')
        p.evaluate("""()=>{
         localStorage.setItem(key,JSON.stringify({avatar:1,k:0,skills:{g1t1s01:{phase:3,n:6,score:5,won:1,x:3,round:0,miss:true}}}))
        }""")
        p.reload()
        p.wait_for_selector('.choice')
        assert p.evaluate('db.version===2&&db.avatar===1&&s.phase===3&&s.n===6&&s.score===5&&s.miss&&s.won===1&&s.due>Date.now()')
        p.evaluate("""()=>{
        const before=JSON.stringify(db)
        if(JSON.stringify(migrate(db,0))!==before)throw Error('migration')
        for(let phase=2;phase<=4;phase++){
          for(const delta of [-1,0]){
           let v={phase,n:19,score:Math.ceil(20*targets[phase])+delta-1,won:phase-2}
           battle(v,'correct',100,targets)
           const snapshot=JSON.stringify(v)
           battle(v,'correct',200,targets)
           if(snapshot!==JSON.stringify(v)||v.won!==phase-1+delta)throw Error('reward')
           battle(v,'next',200,targets);battle(v,'finish',200,targets)
           if(v.phase!==(delta?phase:(phase+1)%5))throw Error('tier')
          }
        }
        s.due=1;render()
        }""")
        p.click('.due')
        p.evaluate("""()=>{
         const r=db.spaced,y=bank[r.skill][r.index].answer
         document.querySelector('[data-recall]:not([data-recall="'+y+'"])').click()
         document.querySelector('[data-recall="'+y+'"]').click()
         if(s.interval!==0||s.reviews!==1||s.due<=Date.now()||s.n!==6)throw Error('review')
         const now=s.due; schedule(s,true,now)
         if(s.due!==now+3*day)throw Error('spacing')
        }""")
        p.click('#resume')
        p.click('#lab')
        p.wait_for_selector('#a')
        assert p.evaluate('(rows)=>rows.every(([kind,a,b,y])=>calculate(kind,a,b)===y)',cases)
        for kind in REGISTRY:
            p.select_option('#tool',kind)
            p.locator('#a').press('Home')
            p.locator('#b').press('End')
            assert p.inner_text('#result') and p.locator('#picture svg').count()==1
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
            if kind=='clock':
                p.screenshot(path='/tmp/math-clock.png',full_page=True)
                p.click('nav a')
                p.wait_for_selector('#a')
                assert p.input_value('#tool')==kind and p.input_value('#b')=='11'
            p.click('[data-mode="1"]')
            p.evaluate("""()=>{
            for(let i=0;i<12;i++){
             const r=activities[db.lab.kind][i]
             document.querySelector('[data-pick="'+r.answer+'"]').click()
             if(!db.lab.solved)throw Error(r.id)
             document.querySelector('#another').click()
            }
            }""")
        p.click('#leave')
        assert p.evaluate('s.n===6&&s.miss&&unavailable')
        print('PASS migration, tiers, repeated rewards, recall, 9 JS demos and 108 exercises')
        if '--python' in sys.argv:
            p.unroute('https://cdn.jsdelivr.net/**')
            p.reload()
            p.wait_for_selector('.choice')
            p.click('#lab')
            p.wait_for_function('ready===true')
            # Send every shared case to the actual Python worker.
            p.evaluate("""async rows=>{
             for(const [k,a,b,y] of rows){
              await new Promise((resolve,reject)=>{
               const timer=setTimeout(()=>reject(Error(k)),2200)
               compute(k,a,b,(value,py)=>{if(py&&value===y){clearTimeout(timer);resolve()}})
              })
             }
             let stale=false
             compute('split',8,3,(_,py)=>{if(py)stale=true})
             cancelSolve()
             await new Promise(resolve=>compute('split',8,2,(_,py)=>{if(py)resolve()}))
             if(stale)throw Error('late response')
            }""",cases)
            print('PASS Python parity and cancellation',len(cases))
        assert not errors,errors
        browser.close()

if __name__=='__main__':
    cases=properties()
    if len(sys.argv)>1:browser(sys.argv[1],cases)
