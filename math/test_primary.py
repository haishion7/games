import sys,json
from pathlib import Path
from primary import build,ROOT,LEGACY,SKILLS,BOOKS
from playwright.sync_api import sync_playwright
D=json.loads((ROOT/'primary.json').read_text())
assert D==build() and list(D)==[s['id'] for s in SKILLS]
assert [sum(x['book']==b for x in D.values()) for b in BOOKS]==[13,9,10,11]
rows=[r for sid,c in D.items() for r in (LEGACY.get(sid) or c['rows'])]
assert len(set(r['id'] for r in rows))==len(rows)==43*64
for sid,chapter in D.items():
    if sid in LEGACY:continue
    for q in chapter['rows']+[chapter['example']]:
        kind,*data=q['model']
        y=q['labels'][int(q['answer'])]['en']
        if kind=='column':
            a,op,b=data
            assert int(y)==(a+b if op=='+' else a-b)
        if kind=='array' and sid!='g2t1s10':assert int(y)==data[0]*data[1]
        if kind=='chart':assert int(y)==(sum(data) if sid=='g2t2s10' else max(data)-min(data))
        if kind=='clock':assert y==(f'{data[0]}:{data[1]*5:02}' if 'What time' in q['prompt']['en'] else str(data[1]*5))
        if kind=='ruler':assert int(y)==data[1]-data[0]
        if kind=='place' and sid=='g1t2s03':assert int(y)==(data[0] if 'digit' in q['prompt']['en'] else data[0]*10+data[1])
        if kind=='pay':assert int(y)==5*data[0]+data[1]
        if kind=='dots' and sid=='g2t2s01':
            n=int(q['prompt']['en'].split('bags of ')[1].split('.')[0])
            assert tuple(map(int,y.split(' R ')))==divmod(data[0],n)
print('PASS 43 skills, 2752 IDs, 4 manifests, deterministic generation')
base=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8765/games/math/'
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    page=browser.new_page(viewport={'width':390,'height':850})
    page.set_default_timeout(15000)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.route('https://cdn.jsdelivr.net/**',lambda r:r.abort())
    page.goto(base+'cn/')
    page.wait_for_selector('#book')
    page.click('#atlas')
    for i in range(3):page.click('#nextTerm')
    assert page.locator('[data-node]').count()==11
    page.click('[data-node="42"]')
    assert page.input_value('#book')=='3'
    page.evaluate("""()=>{
      for(const id of order){
        select(ids.indexOf(id))
        if(!document.querySelector('.example')||!document.querySelector('article h1').textContent)throw Error(id)
        for(const row of bank[id]){
          if(!modelFor(k,row)||!tr(row.prompt)||!tr(row.hint)||!tr(row.explanation))throw Error(row.id)
        }
      }
    }""")
    page.select_option('#book','3')
    page.click('[data-skill="42"]')
    page.click('#go')
    page.click('.choice')
    before=page.evaluate('[ids[k],s.n,s.miss,s.ok]')
    page.click('nav a')
    page.wait_for_selector('#book')
    page.reload()
    page.wait_for_selector('#book')
    assert before==page.evaluate('[ids[k],s.n,s.miss,s.ok]')
    page.evaluate('localStorage.removeItem(key)')
    page.reload()
    page.wait_for_selector('#book')
    for book in range(4):
        page.select_option('#book',str(book))
        assert page.locator('.pathway button').count()==[13,9,10,11][book]
        page.screenshot(path=f'/tmp/mcterm{book}.png',full_page=True)
        page.evaluate("""term=>{
          const click=sel=>{const el=document.querySelector(sel);if(!el)throw Error(sel);el.click()}
          for(const id of order.filter(v=>chapters[v].book===books[term])){
            click('[data-skill="'+ids.indexOf(id)+'"]')
            if(!document.querySelector('.example'))throw Error(id)
            click('#go')
            for(let i=0;i<64;i++){
              if(q.id!==bank[id][i].id||!document.querySelector('article h1').textContent.includes(tr(q.prompt)))throw Error(id+' '+i)
              if(i===0)click('.choice:not([data-answer="'+q.answer+'"])')
              click('[data-answer="'+q.answer+'"]')
              if(!s.ok)throw Error('grading')
              click('#next')
              if([3,23,43,63].includes(i))click('#finish')
            }
            if(db.skills[id].won!==3)throw Error(id)
          }
        }""",book)
        print('PASS term',book+1)
    page.reload()
    page.click('#museum')
    assert page.locator('.spec i').count()==6 and page.locator('.gallery details .gem').count()==129
    assert not errors,errors
    print('PASS all 43 paths, 129 tier wins, 6 milestones, locale and reload')
    browser.close()
