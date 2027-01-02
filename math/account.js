import {createSync} from './cloud.js?v=7'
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
    keepalive:body.action==='mathSave', body:JSON.stringify(body), signal:AbortSignal.timeout(25000)
  })
  if (!response.ok) throw Object.assign(new Error(), {status:response.status})
  return response.json()
}
function freeze(name) {
  sessionStorage.removeItem(slot)
  sessionStorage.setItem('island-restricted',JSON.stringify({name,app:cn?'mathCN':'math'}))
  location.replace(new URL('../locked.html',document.baseURI))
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
    if (!result.session) throw Error()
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

// Same cloud identity as UFLI. Math never writes to the phonics progress API.
const hosted=location.origin==='https://haishion7.github.io'
let profile,checking=false
const read=()=>JSON.parse(sessionStorage.getItem(slot)||'null')
const signed=()=>profile?.mode==='cloud'
const retryText=()=>T('Unable to verify your account. Try again.','暂时无法验证账号，请重试。')
let sync,message=''
function report(state,code){
 message=state==='saved'?T('Saved to cloud','已保存到云端'):state==='busy'?T('Syncing…','正在同步…'):T('Sync pending. Will retry automatically.','尚未同步，将自动重试。')
 const el=$('#syncState')
 if(el)el.textContent=message
 if(code===423)freeze(profile.id)
 if(code===401){sessionStorage.removeItem(slot);location.reload()}
}
export async function connect(key,initial,apply){
 const {user,session}=profile
 sync=createSync(key,initial,body=>request({...body,user,session}),apply,report)
 window.addEventListener('online',()=>sync.flush(true))
 window.addEventListener('pagehide',()=>sync.flush())
 document.addEventListener('visibilitychange',()=>sync.flush(!document.hidden))
 await sync.flush(true)
}
export function changed(value){sync?.update(value)}
async function exit(){
 if(sync&&!await sync.flush()&&!confirm(T('Math progress has not synced. Sign out anyway?','数学进度尚未同步，仍要退出吗？')))return
 if(profile?.draft&&!confirm(T('Phonics has unsynced progress. Sign out and discard it?','拼读奇遇岛还有未同步进度，确定放弃并退出吗？')))return
 sessionStorage.removeItem(slot)
 location.reload()
}
function block(){
 const box=$('dialog')
 if(box.open)box.close()
 $('main').replaceChildren()
 $('header').innerHTML=''
 const message=document.createElement('p')
 message.textContent=retryText()
 const retry=document.createElement('button'),logout=document.createElement('button')
 retry.textContent=T('Retry','重试')
 retry.onclick=()=>location.reload()
 logout.textContent=T('Sign out','退出登录')
 logout.onclick=exit
 $('main').append(message,retry,logout)
}
async function verify(){
 if(checking)return false
 checking=true
 try{
  if(read()?.session!==profile.session){location.reload();return false}
  const result=await request({action:'access',session:profile.session})
  if(result.frozen){freeze(profile.id);return false}
  if(result.active!==true)throw Error()
  return true
 }catch(e){
  if(e.status===423)freeze(profile.id)
  else if(e.status===401){sessionStorage.removeItem(slot);location.reload()}
  else block()
  return false
 }finally{checking=false}
}
export async function start(){
 if(!hosted)return ''
 try{profile=read()}catch{return ''}
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
 if(!signed())return ''
 if(!await verify())return null
 if(!/^[a-f0-9]{64}$/.test(profile.user)){block();return null}
 const refresh=()=>{if(!document.hidden)verify()}
 document.addEventListener('visibilitychange',refresh)
 setInterval(refresh,60000)
 return ':'+profile.user
}
export function mount(){
 if(!hosted)return
 const button=document.createElement('button')
 button.id='account'
 button.textContent=signed()?T('Account','账号'):T('Sign in','登录')
 button.onclick=()=>show(false)
 $('nav').prepend(button)
}
function show(register){
 const box=$('dialog'),find=sel=>box.querySelector(sel)
 const nameLabel=T('Nickname','昵称'),passLabel=T('Six-digit PIN','六位数字密码')
 const action=register?T('Create account','确认注册'):T('Sign in','登录')
 box.className='identity'
 box.setAttribute('aria-label',T('Shared game account','学习游戏共用账号'))
 box.innerHTML='<h2>'+T('Shared game account','学习游戏共用账号')+'</h2><p>'+T('Use your Phonics Island, Ink Hero or Cantonese account. Signed-in math progress syncs privately. Guest progress stays on this device.','与拼读奇遇岛、墨小侠、粤语小天地共用账号。登录后自动私密同步数学进度，游客进度仅存本机。')+'</p>'+
 (signed()?'<h3></h3><p role="status" id="syncState"></p><button id="syncNow">'+T('Sync now','立即同步')+'</button><button id="logout">'+T('Sign out','退出登录')+'</button>':
 '<form><label>'+nameLabel+'<input name="nickname" maxlength="12" autocomplete="username" required></label><label>'+passLabel+'<input name="pin" type="password" inputmode="numeric" maxlength="6" pattern="[0-9]{6}" autocomplete="'+(register?'new':'current')+'-password" required></label>'+
 (register?'<label>'+T('Confirm PIN','确认密码')+'<input name="again" type="password" inputmode="numeric" maxlength="6" autocomplete="new-password" required></label><label>'+T('Invitation code','邀请码')+'<input name="invite" maxlength="64" required></label><p>'+T('Ask a parent first. Other players can see your nickname. Phonics progress is saved publicly without your name.','请家长确认。其他玩家可见昵称，拼读进度将匿名公开保存。')+'</p>':'')+
 '<button class="primary">'+action+'</button></form><button id="toggle">'+(register?T('Already registered? Sign in','已有账号，去登录'):T('Register with an invitation','使用邀请码注册'))+'</button>')+
 '<p role="status"></p><div class="row"><a href="../admin/">'+T('Administration','管理后台')+'</a><a href="../">'+T('All games','游戏大厅')+'</a><button id="closeLogin">'+T('Close','关闭')+'</button></div>'
 const status=find('[role=status]')
 box.onclose=()=>{if(!box.open){box.className='';box.replaceChildren()}}
 find('#closeLogin').onclick=()=>box.close()
 if(signed()){
  find('h3').textContent=profile.id
  find('#syncState').textContent=message
  find('#syncNow').onclick=()=>sync.flush(true)
  find('#logout').onclick=exit
 }else{
  find('#toggle').onclick=()=>show(!register)
  find('form').onsubmit=async e=>{
   e.preventDefault()
   const f=e.target.elements,name=f.nickname.value.trim().normalize('NFC')
   if(!/^[\p{L}\p{N}_-]{1,12}$/u.test(name.normalize('NFKC')))return status.textContent=T('Check your nickname.','请检查昵称。')
   if(register&&(!f.invite.value.trim()||f.pin.value!==f.again.value))return status.textContent=T('Check your PINs and invitation.','请确认两次密码一致并填写邀请码。')
   if(profile?.mode==='local'&&!confirm(T('Replace the local Phonics session with a cloud sign-in?','将本标签页的拼读本地会话切换为云登录吗？')))return
   status.textContent=T('Checking…','正在验证…')
   box.oncancel=ev=>ev.preventDefault()
   box.querySelectorAll('button').forEach(el=>el.disabled=true)
   try{await authenticate(name,f.pin.value,f.invite?.value.trim())}
   catch(err){
    status.textContent=({401:T('Check your nickname and PIN.','昵称或密码不正确。'),409:T('Nickname taken.','昵称已注册。'),422:T('Invalid or expired invitation.','邀请码无效或已过期。'),423:T('Account locked. Contact the administrator.','账号已冻结，请联系管理员。'),429:T('Try again later.','请稍后再试。')})[err.status]||retryText()
   }finally{
    box.oncancel=null
    f.pin.value=''
    if(f.again)f.again.value=''
    box.querySelectorAll('button').forEach(el=>el.disabled=false)
   }
  }
 }
 if(!box.open)box.showModal()
}
