import json,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
base=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8765/games/math/'
bank=json.loads(Path(__file__).with_name('bank.json').read_text())
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    page=browser.new_page(viewport={'width':1100,'height':900})
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_default_timeout(4000)
    page.route('https://cdn.jsdelivr.net/**',lambda r:r.abort())
    for url in (base,base+'cn/'):
        page.goto(url)
        page.reload()
        page.wait_for_selector('#go')
    page.screenshot(path='/tmp/mcdesktop.png')
    page.set_viewport_size({'width':360,'height':800})
    page.screenshot(path='/tmp/mcmobile.png',full_page=True)
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    page.click('#plus')
    page.click('nav a')
    page.wait_for_selector('#go')
    assert page.inner_text('#sum')=='6 / 10'
    page.click('[data-skill="2"]')
    page.click('#plus')
    assert page.inner_text('#sum')=='4 + 4 = 8'
    page.click('[data-skill="0"]')
    page.click('#go')
    page.click('.choice:not([data-answer="1"])')
    page.reload()
    page.wait_for_selector('.oops')
    assert 'Try again' in page.inner_text('.oops')
    page.click('nav a')
    page.wait_for_selector('.choice')
    assert '再试试' in page.inner_text('.oops')
    for i,rows in enumerate(bank.values()):
        page.evaluate("""([i,rows])=>{
        const click=sel=>{const e=document.querySelector(sel);if(!e)throw Error(sel);e.click()}
        click('[data-skill="'+i+'"]')
        if(i)click('#go')
        for(let [j,q] of rows.entries()){
          if(!document.querySelector('h1').textContent.includes(q.prompt['zh-CN']))throw Error(q.id)
          click('[data-answer="'+q.answer+'"]')
          click('#next')
          if([3,23,43,63].includes(j))click('#finish')
        }}""",[i,rows])
    page.reload()
    page.click('#museum')
    assert page.locator('.gallery details .gem').count()==18
    assert not errors,errors
    print('PASS 6 skills, 384 answers, 18 specimens, wrong retry, language, reload, JS fallback, mobile')
    browser.close()
