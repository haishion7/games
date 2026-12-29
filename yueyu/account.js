// Race read-only health checks only. Never resend a PIN proof, a save or an audio clip.
const islandFetch=(()=>{
 let active='',pending
 async function choose(primary){
  const cn='https://phonics-island-d0gqefbk94a739434.service.tcloudbase.com/island'
  const preferCN=/\/cn\/?$/.test(location.pathname)||new URLSearchParams(location.search).get('route')==='cn'
  const hosts=preferCN?[cn,primary]:[primary,cn]
  hosts.push('https://phonics-island-link-idsdu.pages.dev')
  return new Promise((resolve,reject)=>{
   let left=hosts.length,done=false
   hosts.forEach((host,i)=>setTimeout(async()=>{
    if(done)return
    const ctl=new AbortController()
    const timer=setTimeout(()=>ctl.abort(),10000)
    try{
     const r=await fetch(host+'/progress',{credentials:'omit',cache:'no-store',signal:ctl.signal})
     if(!r.ok||!(await r.json()).ready)throw Error()
     if(!done){done=true;active=host;resolve(host)}
    }catch{if(!--left)reject(new TypeError('云端暂时无法连接'))}
    finally{clearTimeout(timer)}
   },i*1800))
  })
 }
 return async(url,opts)=>{
  if(!url.startsWith('https://'))return fetch(url,opts)
  const dest=new URL(url)
  const host=active||await (pending??=choose(dest.origin).finally(()=>{pending=null}))
  try{
   const response=await fetch(host+dest.pathname+dest.search,opts)
   if(response.status>=500||response.status===429)active=''
   return response
  }catch(e){active='';throw e}
 }
})()

const slot = 'island-tab-v2'
async function request(body) {
  const response = await islandFetch('https://phonics-island-progress.ids-du.workers.dev/progress',{
    method:'POST', credentials:'omit', headers:{'Content-Type':'application/json'},
    body:JSON.stringify(body), signal:AbortSignal.timeout(25000)
  })
  if (!response.ok) throw Object.assign(new Error(), {status:response.status})
  return response.json()
}
function freeze(name) {
  sessionStorage.removeItem(slot)
  sessionStorage.setItem('island-restricted',JSON.stringify({name,app:'yueyu'}))
  location.replace('../locked.html')
}
async function authenticate(name,pin,invite) {
  const canonical = name.normalize('NFKC').toLowerCase()
  const bytes = text => new TextEncoder().encode(text)
  const hex = data => Array.from(new Uint8Array(data),b=>b.toString(16).padStart(2,'0')).join('')
  const key = await crypto.subtle.importKey('raw',bytes(pin),'PBKDF2',false,['deriveBits'])
  async function attempt(value) {
    const user = hex(await crypto.subtle.digest('SHA-256',bytes('island:'+value)))
    const proof = hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt:bytes(user)},key,256))
    const result = await request({action:invite?'register':'login',name,user,proof,invite})
    if (result.frozen) return freeze(name)
    const {session,rev} = result
    sessionStorage.setItem(slot,JSON.stringify({id:name,mode:'cloud',session,user,rev,until:Number(session.split('.')[1]),draft:null}))
    location.reload()
  }
  try {await attempt(invite?canonical:name)}
  catch(e) {
    if (invite || name===canonical || e.status!==401) throw e
    await attempt(canonical)
  }
}

export async function account() {
  if (location.origin!=='https://haishion7.github.io') return ''
  const control = document.createElement('button')
  control.id='account'
  document.querySelector('nav').insertBefore(control,document.querySelector('#settings'))
  const box = document.createElement('dialog')
  box.id='identity'
  document.body.append(box)
  let profile
  try { profile=JSON.parse(sessionStorage.getItem(slot)) } catch {}
  const signed = profile?.mode==='cloud'
  const exit = () => {
    if (profile?.draft && !confirm('拼讀奇遇島有未同步的進度。確定放棄並退出？')) return
    sessionStorage.removeItem(slot)
    location.reload()
  }
  function show(register=false) {
    box.innerHTML = `<h2>拼讀奇遇島共用帳戶</h2>
      <p>粵語進度只保存在本機，試玩與各帳戶分開保存。</p>
      ${signed ? '<strong></strong> <button id="logout">退出登入</button>' :
      `<form><label>暱稱<input name="nickname" maxlength="12" autocomplete="username" required></label>
      <label>六位數字密碼<input name="pin" type="password" pattern="[0-9]{6}" maxlength="6" inputmode="numeric" autocomplete="${register?'new':'current'}-password" required></label>
      ${register?'<label>確認密碼<input name="again" type="password" autocomplete="new-password" required></label><label>邀請碼<input name="invite" maxlength="64" required></label><p>請家長確認。註冊會建立共用雲帳戶，拼讀的匿名進度會公開保存，登入玩家可見暱稱。</p>':''}
      <button class="go">${register?'確認註冊':'登入'}</button></form>
      <button id="toggle">${register?'已有帳戶':'用邀請碼註冊'}</button>`}
      <p role="status"></p><a href="../admin/">管理後台</a> · <a href="../phonics-island/">拼讀奇遇島</a>
      <button id="closeLogin">關閉</button>`
    const find = selector => box.querySelector(selector)
    find('#closeLogin').onclick=()=>box.close()
    if (signed) {
      find('strong').textContent=profile.id
      find('#logout').onclick=exit
    } else {
      find('#toggle').onclick=()=>show(!register)
      find('form').onsubmit=async e=>{
        e.preventDefault()
        const f=e.target.elements, msg=find('[role=status]')
        const name=f.nickname.value.trim().normalize('NFC')
        if (!/^[\p{L}\p{N}_-]{1,12}$/u.test(name.normalize('NFKC'))) return msg.textContent='請檢查暱稱。'
        if (register && (!f.invite.value.trim() || f.pin.value!==f.again.value)) return msg.textContent='請確認兩次密碼一致並填寫邀請碼。'
        msg.textContent='正在核對帳戶…'
        for (const el of box.querySelectorAll('button')) el.disabled=true
        try { await authenticate(name,f.pin.value,f.invite?.value.trim()) }
        catch(err) {
          msg.textContent=({401:'暱稱或密碼不正確。',409:'暱稱已註冊。',422:'邀請碼無效或已過期。',429:'請稍後再試。'})[err.status]||'暫時無法連接，請重試。'
        } finally { for (const el of box.querySelectorAll('button')) el.disabled=false }
      }
    }
    if (!box.open) box.showModal()
  }
  box.onclose=()=>box.replaceChildren()
  control.onclick=()=>show()
  control.textContent=signed?'帳戶':'登入'
  if (!signed) return ''
  async function check() {
    if (sessionStorage.getItem(slot)===null) return location.reload()
    try {
      const result=await request({action:'access',session:profile.session})
      return result.active===true
    } catch(e) {
      if (e.status===423) freeze(profile.id)
      else if (e.status===401) {sessionStorage.removeItem(slot);location.reload()}
      else {
        document.querySelector('main').replaceChildren()
        const retry=document.createElement('button')
        retry.textContent='帳戶驗證失敗，點此重試'
        retry.onclick=()=>location.reload()
        document.querySelector('main').append(retry)
        window.onhashchange=()=>location.reload()
      }
      return false
    }
  }
  if (!await check()) return null
  setInterval(()=>{if(!document.hidden) check()},60000)
  document.addEventListener('visibilitychange',()=>{if(!document.hidden) check()})
  return ':'+profile.user
}
