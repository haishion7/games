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
    cloud={}
    actions=[]
    offline=False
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
                assert actions[-1] in ('access','register','login','mathSave','mathLoad')
                if actions[-1].startswith('math'):
                    assert 'proof' not in payload and 'session' in payload
                    user=payload['user']
                    data=cloud.setdefault(user,dict(rev=0,value=None))
                    code=503 if offline else status
                    if code==200 and actions[-1]=='mathSave':
                        if data['rev']!=payload['rev']:code=409
                        else:data.update(rev=data['rev']+1,value=payload['value'])
                    return route.fulfill(status=code,json=data,headers={'Access-Control-Allow-Origin':'*'})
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
    page.click('#account')
    page.click('#syncNow')
    page.wait_for_function("document.querySelector('#syncState').textContent.includes('已保存')")
    assert list(cloud.values())[0]['value']['skills']['g1t1s01']['x']==4
    page.click('#closeLogin')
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
    page.click('#account')
    page.click('#logout')
    page.wait_for_function("document.querySelector('#account')?.textContent==='Sign in'")
    page.close()
    page=browser.new_page()
    page.set_default_timeout(10000)
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.route('**/*',intercept)
    page.goto(base)
    login('testa')
    page.wait_for_function("document.querySelector('#account')?.textContent==='Account'")
    assert page.inner_text('#sum')=='4 / 10'
    offline=True
    page.click('#minus')
    page.click('#account')
    page.click('#syncNow')
    page.wait_for_function("document.querySelector('#syncState').textContent.includes('pending')")
    offline=False
    first=list(cloud.values())[0]
    first['rev']+=1
    first['value']['skills']['g6t2s13']=dict(phase=0,n=0,score=0,won=3)
    page.click('#syncNow')
    page.wait_for_function("document.querySelector('#syncState').textContent.includes('Saved')")
    assert first['value']['skills']['g1t1s01']['x']==3 and first['value']['skills']['g6t2s13']['won']==3
    status=423
    page.reload()
    page.wait_for_url('**/locked.html')
    assert not errors,errors
    print('PASS invitation, sign in, access, locale, logout, guest + 2 profiles, admin URL, invalid PIN, freeze',actions)
    browser.close()
