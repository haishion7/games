"""Release checks. Use isolated browser profiles and never submit real account data."""
from pathlib import Path
import argparse
from urllib.parse import urljoin
from playwright.sync_api import sync_playwright
parser=argparse.ArgumentParser()
parser.add_argument("base",nargs="?",default="http://127.0.0.1:8765/games/math/")
parser.add_argument("--axe",required=True)
parser.add_argument("--shots",type=Path,default=Path('/tmp/math6qa'))
args=parser.parse_args()
args.shots.mkdir(exist_ok=True,parents=True)
failures=[]
def audit(p,view):
    if not p.evaluate('!!window.axe'):p.add_script_tag(path=args.axe)
    result=p.evaluate("""async()=> (await axe.run()).violations.map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary])""")
    if result:failures.append((view,result))
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth && (!document.querySelector("dialog[open]")||document.querySelector("dialog").scrollWidth<=document.querySelector("dialog").clientWidth)'),view

rewards="""()=>{
 const state={skills:{},crowns:{obsolete:true}}
 const inspect=()=>collection(state,chapters)
 const check=ok=>{if(!ok)throw Error('reward audit')}
 check(!inspect().complete&&!inspect().exhibits.length)
 for(const {levels,steps} of inspect().cases){
  const first=levels.filter(id=>chapters[id].book.endsWith('1'))
  check(steps[1].goal===first.length&&steps[2].goal===levels.length)
  let count=inspect().exhibits.length
  for(const id of levels)state.skills[id]={won:1}
  check(inspect().exhibits.length===count+1)
  for(const id of first.slice(1))state.skills[id].won=2
  check(inspect().exhibits.length===count+1)
  state.skills[first[0]].won=2
  check(inspect().exhibits.length===count+2)
  for(const id of levels.slice(0,-1))state.skills[id].won=3
  check(inspect().exhibits.length===count+2)
  state.skills[levels.at(-1)].won=3
  check(inspect().exhibits.length===count+3)
 }
 for(const book of inspect().finals)state.crowns[book]=true
 const snapshot=JSON.stringify(state),c=inspect()
 check(c.complete&&c.crowns.length===4)
 check(new Set([...c.trophies,...c.exhibits,...c.crowns]).size===433)
 check(JSON.stringify(inspect())===JSON.stringify(c)&&snapshot===JSON.stringify(state))
 const extra={...chapters,extra:{book:'g1t1'}}
 check(collection(state,extra).exhibits.length===16)
 for(const tier of [2,3,4])for(const id of order){
  const v={phase:tier,n:19,won:tier-2,score:19}
  battle(v,'correct',100,targets)
  const before=JSON.stringify(v)
  battle(v,'correct',200,targets)
  check(v.won===tier-1&&JSON.stringify(v)===before)
 }
 return c.cases.map(x=>x.levels.length)
}"""
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    for width,suffix in [(1280,''),(360,'cn/'),(320,'')]:
        p=browser.new_page(viewport={'width':width,'height':900},reduced_motion="reduce")
        p.set_default_timeout(12000)
        p.on('pageerror',lambda e:failures.append(str(e)))
        p.route("https://cdn.jsdelivr.net/**",lambda route:route.abort())
        url=args.base+suffix
        for resp in [p.goto(url),p.reload()]:
            assert resp.status==200 and resp.url==url
        p.wait_for_selector('#go')
        assert p.locator('#book option').count()==12
        assert p.evaluate(rewards)==[22,21,24,24,23,23]
        audit(p,'home')
        p.focus('#museum')
        p.keyboard.press('Enter')
        p.wait_for_selector('dialog[open]')
        assert p.locator('.spec i').count()==0
        audit(p,'locked')
        p.keyboard.press('Escape')
        assert p.evaluate('document.activeElement.id')=='museum'
        p.click('#atlas')
        audit(p,'map')
        p.keyboard.press('Escape')
        p.click('#go')
        audit(p,'practice')
        p.click('.choice')
        p.reload()
        p.wait_for_selector('#book')
        assert p.evaluate('s.ok||s.miss')
        p.evaluate("""()=>{
          for(const id of ids)db.skills[id]={phase:0,n:0,round:0,won:3,x:2,score:0}
          db.crowns=Object.fromEntries(books.slice(8).map(b=>[b,true]))
          select(0)
        }""")
        p.click('#museum')
        assert p.locator('.spec i').count()==18
        assert p.locator('.gallery details .gem').count()==411
        audit(p,'museum')
        p.screenshot(path=args.shots/f'museum-{width}.png')
        p.keyboard.press('Escape')
        p.click('#lab')
        p.wait_for_selector('#result')
        audit(p,'lab')
        p.click('#leave')
        p.context.set_offline(True)
        p.click('[data-skill="0"]')
        p.click('#go')
        p.evaluate("""()=>document.querySelector('[data-answer="'+q.answer+'"]').click()""")
        assert p.locator('#next').count()==1
        p.click('#museum')
        assert p.locator('.grand').count()==1
        p.close()
        print('PASS',width,url,'direct, reload, keyboard, rewards, warm offline')
    for path in ('../phonics-island/','../phonics-island/cn/'):
        p=browser.new_page()
        p.set_default_timeout(10000)
        p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(urljoin(args.base,'../')) and r.request.method=='GET' else r.abort())
        assert p.goto(urljoin(args.base,path)).status==200
        p.get_by_text('开始试玩',exact=True).click()
        p.get_by_text('学习广场',exact=False).first.click()
        p.get_by_text('第一课 · 短元音',exact=False).first.wait_for()
        print('PASS UFLI guest lesson',path)
        assert 'Aa' in p.locator('body').inner_text()
        p.close()
    browser.close()
assert not failures,failures
print('PASS 18 axe scans, 411 replay checks, 6 milestone boundaries, 4 crowns and UFLI')
