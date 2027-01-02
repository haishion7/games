import sys,json
from pathlib import Path
from primary import build,ROOT,LEGACY,SKILLS,BOOKS
from playwright.sync_api import sync_playwright
D=json.loads((ROOT/'primary.json').read_text())
assert D==build() and list(D)==[s['id'] for s in SKILLS]
assert [sum(x['book']==b for x in D.values()) for b in BOOKS]==[13,9,10,11,11,13,12,12,12,11,10,13]
rows=[r for sid,c in D.items() for r in (LEGACY.get(sid) or c['rows'])]
assert len(set(r['id'] for r in rows))==len(rows)==137*64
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
print('PASS 137 skills, 8768 IDs, 12 manifests, deterministic generation')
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
    for book in range(4,12):
        page.select_option('#book',str(book))
        page.locator('#explore').press('Home')
        page.locator('#explore').press('ArrowRight')
        assert page.locator('.explore output').inner_text()
        page.screenshot(path=f'/tmp/mc-cn-{book}.png',full_page=True)
        page.click('#go')
        page.evaluate("""()=>document.querySelector('[data-answer="'+q.answer+'"]').click()""")
        assert page.locator('#next').count()
        page.evaluate('''()=>{
          const click=sel=>document.querySelector(sel).click()
          const id=ids[k]
          for(let i=0;i<64;i++){
            if(i)click('[data-answer="'+q.answer+'"]')
            if(!s.ok||!document.querySelector('.good').textContent.includes(tr(q.explanation)))throw Error(q.id)
            click('#next')
            if([3,23,43,63].includes(i))click('#finish')
          }
          if(db.skills[id].won!==3)throw Error(id)
        }''')
        print('PASS Chinese path',book+1)
    page.select_option('#book','9')
    page.evaluate('''()=>{
      select(ids.indexOf("g5t2s06"))
      document.querySelector('#go').click()
      const alt=q.accepted.find(v=>v!==q.answer)
      document.querySelector('[data-answer="'+alt+'"]').click()
      if(!s.ok)throw Error("equivalent")
    }''')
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
    page.evaluate("async()=>{window.checkSnapshot=(await import('./snapshot.js?v=7')).validSnapshot}")
    for book in range(12):
        page.select_option('#book',str(book))
        assert page.locator('.pathway button').count()==[13,9,10,11,11,13,12,12,12,11,10,13][book]
        page.screenshot(path=f'/tmp/mcterm{book}.png',full_page=True)
        page.evaluate("""term=>{
          const click=sel=>{const el=document.querySelector(sel);if(!el)throw Error(sel);el.click()}
          for(const id of order.filter(v=>chapters[v].book===books[term])){
            click('[data-skill="'+ids.indexOf(id)+'"]')
            if(!document.querySelector('.example'))throw Error(id)
            click('#go')
            for(let i=0;i<64;i++){
              if(q.id!==bank[id][i].id||!document.querySelector('article h1').textContent.includes(tr(q.prompt)))throw Error(id+' '+i)
              if(i===0)Array.from(document.querySelectorAll('.choice')).find(el=>!accepts(q,el.dataset.answer)).click()
              click('[data-answer="'+q.answer+'"]')
              if(!s.ok)throw Error('grading')
              click('#next')
              if([3,23,43,63].includes(i))click('#finish')
            }
            if(db.skills[id].won!==3)throw Error(id)
          }
        }""",book)
        assert page.evaluate("()=>window.checkSnapshot(db) && JSON.stringify(db).length<=58000")
        print('PASS term',book+1)
    page.reload()
    page.click('#museum')
    assert page.locator('.spec i').count()==18 and page.locator('.gallery details .gem').count()==411
    page.locator('dialog form button').click()
    page.evaluate("async()=>{window.checkSnapshot=(await import('./snapshot.js?v=7')).validSnapshot}")
    page.click('#mix')
    for j in range(5):
        page.evaluate("""()=>{const r=db.spaced; document.querySelector('[data-recall="'+bank[r.skill][r.index].answer+'"]').click()}""")
        if j<4:page.click('#moreMix')
    page.click('#resume')
    page.evaluate("""()=>{
      const click=sel=>document.querySelector(sel).click()
      for(let i=8;i<12;i++){
        select(ids.indexOf(order.findLast(id=>chapters[id].book===books[i])))
        const saved=JSON.stringify(s)
        click('#prep')
        if(!chapters[ids[k]].prerequisites.includes(db.spaced.skill))throw Error('prerequisite')
        click('#resume')
        for(const misses of [2,1]){
          click('#finalBoss')
          for(let j=0;j<10;j++){
            const r=db.spaced, row=bank[r.skill][r.index]
            if(j<misses)Array.from(document.querySelectorAll('[data-recall]')).find(el=>!accepts(row,el.dataset.recall)).click()
            click('[data-recall="'+row.answer+'"]')
            if(j<9)click('#moreMix')
          }
          if(!!db.crowns?.[books[i]]!==(misses===1))throw Error("threshold")
          click('#resume')
        }
        if(!window.checkSnapshot(db))throw Error('invalid boss save')
        if(saved!==JSON.stringify(s))throw Error("progress")
      }
    }""")
    page.reload()
    page.click('#museum')
    assert "Diamond crown" in page.inner_text('dialog')
    print("PASS prerequisites, 4 bosses, 8/10 vs 9/10, final crown")
    assert not errors,errors
    print('PASS all 137 paths, 411 tier wins, 18 milestones, locale and reload')
    browser.close()
