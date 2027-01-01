"""Exercise the published-origin login UI with synthetic replies. No real user writes."""
import json, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).parent
base='https://haishion7.github.io/games/math/'
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    page=browser.new_page(viewport={'width':360,'height':800})
    page.set_default_timeout(6000)
    actions=[]
    errors=[]
    status=200
    page.on('pageerror',lambda e:errors.append(str(e)))
    def intercept(route):
        req=route.request
        url=req.url
        if url.startswith(base) and req.method=='GET':
            if '--live' in sys.argv:return route.continue_()
            f=root/url[len(base):].split('?')[0]
            return route.fulfill(path=f/'index.html' if f.is_dir() else f)
        if url.endswith('/progress'):
            payload=req.post_data_json if req.method=='POST' else {}
            assert 'pin' not in payload
            if payload:
                actions.append(payload['action'])
                assert actions[-1] in ('access','register','login')
                if actions[-1]!='access':
                    assert len(payload['user'])==len(payload['proof'])==64
                    if actions[-1]=='register':assert payload['invite']=='fixture'
            return route.fulfill(status=status if payload else 200,json=dict(ready=True,active=True,session='fixture.9999999999999.local',rev=1),headers={'Access-Control-Allow-Origin':'*'})
        if url.endswith('/locked.html'):return route.fulfill(body='locked')
        return route.abort()
    page.route('**/*',intercept)
    page.goto(base+'cn/')
    page.click('#plus')
    def login(name,register=False):
        page.click('#account')
        if register:
            page.click('#toggle')
            page.fill('[name=again]','123456')
            page.fill('[name=invite]','fixture')
        page.fill('[name=nickname]',name)
        page.fill('[name=pin]','123456')
        page.click('.identity form button')
    login('testA',True)
    page.wait_for_function("document.querySelector('#account')?.textContent==='账号'")
    assert page.inner_text('#sum')=='5 / 10'
    page.click('#minus')
    page.click('nav a')
    page.wait_for_selector('#account')
    assert page.inner_text('#sum')=='4 / 10'
    page.click('#account')
    assert page.locator('.identity a').first.evaluate('a=>a.href')=='https://haishion7.github.io/games/admin/'
    page.click('#logout')
    page.wait_for_function("document.querySelector('#account')?.textContent==='Sign in'")
    assert page.inner_text('#sum')=='6 / 10'
    status=401
    login('testb')
    page.wait_for_selector('#closeLogin:enabled')
    assert 'Check' in page.inner_text('.identity [role=status]')
    status=200
    page.click('#closeLogin')
    login('testb')
    page.wait_for_function("document.querySelector('#account')?.textContent==='Account'")
    assert page.inner_text('#sum')=='5 / 10'
    status=423
    page.reload()
    page.wait_for_url('**/locked.html')
    assert not errors,errors
    print('PASS invitation, sign in, access, locale, logout, guest + 2 profiles, admin URL, invalid PIN, freeze',actions)
    browser.close()
