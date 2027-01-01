import { openNotebook } from './notebook.js'
import { library } from './lyrics.js'
import { practice } from './practice.js'
import { validatedRecords } from './drills.js'
import { account } from './account.js'
import { study, validIds } from './study.js'
import { catalog, audioSource } from './data.js'

const $ = selector => document.querySelector(selector)
const identity = await account()
const notes = identity===null?null:await openNotebook(identity)
if (identity!==null) startGame()
function startGame() {
const storageKey = 'yueyu-v1' + identity
const choices = {
  script: [['文字','文字'], ['hant','繁體','繁体'], ['hans','簡體','简体']],
  spelling: [['粵拼','粤拼'], ['show','顯示','显示'], ['hide','隱藏','隐藏']],
  meaning: [['普通話釋義','普通话释义'], ['show','顯示','显示'], ['hide','隱藏','隐藏']],
  size: [['字號','字号'], ['17','標準','标准'], ['20','大','大'], ['23','特大','特大']],
  speed: [['語速','语速'], ['1','正常','正常'], ['0.75','慢速','慢速'], ['1.25','快速','快速']]
}
let unavailable = false
let saved
try {
  saved = JSON.parse(localStorage.getItem(storageKey))
} catch (e) {
  unavailable = e.name !== 'SyntaxError'
}
if (saved?.version !== 1) saved = {}
const settings = {}
for (const [key, [, ...options]] of Object.entries(choices)) {
  settings[key] = options.find(([v]) => v === saved.settings?.[key])?.[0] ?? options[0][0]
}
const sentenceId = catalog.lessons['lesson-tea'].sentences[0]
const progress = {seen: Array.isArray(saved.progress?.seen)
  ? Object.keys(catalog.sentences).filter(id => saved.progress.seen.includes(id)) : []}
progress.completed = validIds.filter(id => Array.isArray(saved.progress?.completed) && saved.progress.completed.includes(id))
try { progress.records=validatedRecords(saved.progress?.records) }
catch { progress.records={} }
let dispose
const solved = new Set()
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({version:1, settings, progress}))
  } catch {
    unavailable = true
    $('#warning').textContent = t('無法在本機保存。','无法在本机保存。')
  }
}
const t = (traditional, simplified) => settings.script === 'hant' ? traditional : simplified
const routes = {
  learn: [['學習','学习'], ['跟阿樂學日常對話','跟阿乐学日常对话'], '<path d="M4 9q12-4 20 3 8-7 20-3v30q-11-4-20 2-9-6-20-2Z M24 12v29M10 17l8 1m-8 6 8 1m12-7 8-1m-8 8 8-1"/>'],
  practice: [['練習','练习'], ['同阿晴溫習詞句','和阿晴温习词句'], '<path d="M9 32 33 8q5-5 10 4L18 37 6 41Zm0 0 9 5m10-24 9 5M26 40h16"/>'],
  lyrics: [['經典歌詞','经典歌词'], ['跟小醒獅讀歌詞','跟小醒狮读歌词'], '<path d="M10 6h27v29H10q-7 4 0 7h29M7 38V10q0-4 3-4m6 10h15m-15 6h10m-15 16h25"/>']
}
const dialog = $('dialog')
$('#settings').onclick = () => dialog.showModal()
$('#fields').onchange = event => {
  settings[event.target.name] = event.target.value
  save()
  render()
  $('#fields select[name="'+event.target.name+'"]').focus()
}
let audio
let source
const sentence = catalog.sentences[sentenceId]
function render() {
  dispose?.()
  dispose = null
  audio?.pause()
  document.documentElement.lang = t('zh-Hant','zh-Hans')
  document.documentElement.style.fontSize = settings.size + 'px'
  const match = location.hash.match(/^#(lesson|review)([1-9]|1[0-2])$/)
  const track = location.hash.match(/^#(demo|song(?:[1-9]|[1-3]\d|40))$/)
  const route = track?'lyrics':match ? (match[1]==='review'?'practice':'learn') : location.hash==='#reviews'?'practice':location.hash.slice(1)
  const page = Object.hasOwn(routes, route) && routes[route]
  const title = t('粵語小天地','粤语小天地')
  document.title = page ? t(...page[0]) + ' · ' + title : title
  $('#back').href = page ? './' : '../'
  $('#back').textContent = '‹　' + (page ? title : t('遊戲首頁','游戏首页'))
  $('#settings').textContent = '⚙︎ ' + t('設定','设置')
  $('#heading').textContent = t('學習設定','学习设置')
  $('#done').textContent = '完成'
  $('#fields').innerHTML = Object.entries(choices).map(([key,[label,...items]]) =>
    `<label>${t(...label)}<select name="${key}">${items.map(([value,...name]) =>
      `<option value="${value}" ${settings[key]===value?'selected':''}>${t(...name)}</option>`).join('')}</select></label>`).join('')
  $('#warning').textContent = unavailable ? t('無法在本機保存。','无法在本机保存。') : ''
  if (route==='lyrics') {
    if(track){
      $('#back').href='#lyrics'
      $('#back').textContent='‹　'+t('曲目','曲目')
    }
    dispose=library({notes,t,settings,id:track?.[1]})
    return
  }
  if (location.hash==='#practice') {
    dispose=practice({notes,progress,save,settings,t,solved})
    return
  }
  if (route==='learn' || route==='practice') {
    if (match) {
      $('#back').href = route==='practice'?'#reviews':'#learn'
      $('#back').textContent = '‹　' + t(...page[0])
    }
    dispose = study({n: Number(match?.[2]),review:route==='practice',settings,progress,save,t,solved})
    return
  }
  const icon = paths => `<svg aria-hidden="true" viewBox="0 0 48 48">${paths}</svg>`
  const seen = progress.seen.includes(sentenceId)
  $('main').innerHTML = `
    <header>
      <div><small>${t('早晨，歡迎你！','早晨，欢迎你！')}</small>
      <h1>${title}</h1>
      ${t('同阿樂、阿晴、小醒獅一齊學粵語。','和阿乐、阿晴、小醒狮一起学粤语。')}</div>
      <img src="./street.svg" alt="${t('阿樂、阿晴和小醒獅在茶樓前','阿乐、阿晴和小醒狮在茶楼前')}">
    </header>
    <section>${Object.entries(routes).map(([key,[name,description,paths]]) =>
      `<a href="#${key}">${icon(paths)}<div><strong>${t(...name)}</strong><small>${key==='learn'?progress.completed.length+' / 12':key==='practice'?t('15 類','15 类'):'40 首'}</small>
      <div>${t(...description)}</div></div><b>›</b></a>`).join('')}</section>
    <article>
      <div><small>${t('茶樓一句','茶楼一句')}</small>
      <h2>${sentence[settings.script]}</h2>
      ${settings.spelling==='show' ? `<div class="sound">${sentence.jyutping}</div>` : ''}
      ${settings.meaning==='show' ? `<div class="meaning" lang="zh-Hans">普通话 · ${sentence.meaning}</div>` : ''}</div>
      <aside><button id="read" aria-pressed="${seen}">${seen ? t('✓ 已讀','✓ 已读') : t('標為已讀','标为已读')}</button>
      <span id="clip">${t('音頻待生成','音频待生成')}</span></aside>
    </article>`
  if ($('#read')) $('#read').onclick = () => {
    progress.seen = seen ? progress.seen.filter(id => id !== sentenceId) : [...progress.seen, sentenceId]
    save()
    render()
    $('#read').focus()
  }
  if (source && $('#clip')) {
    $('#clip').innerHTML = '<button>' + t('聽粵語','听粤语') + '</button>'
    $('#clip button').onclick = async () => {
      audio ??= new Audio(source)
      audio.currentTime = 0
      audio.playbackRate = Number(settings.speed)
      try { await audio.play() } catch { if ($('#clip')) $('#clip').textContent = t('暫無音頻','暂无音频') }
    }
  }
}
window.onhashchange = () => {
  solved.clear()
  render()
  window.scrollTo(0,0)
}
window.onpagehide = () => dispose?.()
window.onpageshow = e => { if (e.persisted) render() }
render()
audioSource(sentence.audio).then(url => {
  if (url) { source = url; if (!location.hash) render() }
}).catch(() => {}) // 清單離線時保留待生成提示
}
