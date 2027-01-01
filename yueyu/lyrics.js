import {songs} from './songs.js'
import {labels,normalizeLine,parseLines} from './notebook.js'
import {bindSpeech} from './speech.js'
import {today} from './drills.js'

const escapeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const songFilter={search:'',group:'',level:'',stars:false}
export function library({notes,t,settings,id}){
  const root=document.querySelector('main')
  const $=q=>root.querySelector(q)
  const tr=x=>t(...x)
  const esc=escapeText
  const groups=[t('武俠影視','武侠影视'),'Beyond',t('張國榮','张国荣'),t('李克勤','李克勤')]
  const levels=[t('入門','入门'),t('進階','进阶'),t('挑戰','挑战')]
  const demo=t('原創示例 · 巷燈','原创示例 · 巷灯')
  const song=songs.find(s=>s.id===id)
  const title=song?tr(song.fields[0]):demo
  const state=notes.book
  let stop,hidden=false
  const text=(row,k)=>t(row[k],row[k+'Simple']||row[k])
  const orig=row=>t(row.text,row.simple||row.text)
  const action=(name,label)=>`<button id="${name}">${label}</button>`
  function favorite(key){
    const b=state(key)
    return `<button data-fav="${key}" aria-label="${t('收藏','收藏')} ${key==='demo'?demo:tr(songs.find(s=>s.id===key).fields[0])}" aria-pressed="${b.star}">${b.star?'★':'☆'}</button>`
  }
  function wireStars(){
    root.querySelectorAll('[data-fav]').forEach(el=>el.onclick=()=>{
      const key=el.dataset.fav
      const b=state(key)
      b.star=!b.star
      notes.put(key)
      if(!id)list()
      else {el.textContent=b.star?'★':'☆';el.setAttribute('aria-pressed',b.star)}
    })
  }
  function list(){
    const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[ ·.．]/g,'').replaceAll('倆','兩').replaceAll('裡','裏')
    const found=songs.filter(s=>(!songFilter.stars||state(s.id).star)&&
      (!songFilter.group||s.group===+songFilter.group-1)&&(!songFilter.level||s.level===+songFilter.level-1)&&
      s.fields.flat().some(x=>norm(x).includes(norm(songFilter.search))))
    $('#total').textContent=found.length+' / 40'
    $('#shelf').innerHTML=found.map(s=>{
      const [name,who]=s.fields.map(tr),b=state(s.id)
      return `<div class="song"><a href="#${s.id}"><strong>${name}</strong><div>${who} · ${levels[s.level]}</div>
        <small>${b.lines.length?(b.index+1)+' / '+b.lines.length:t('待匯入','待导入')} · ${s.fields.some(v=>v[0].includes('待核實'))?t('部分待核實','部分待核实'):t('已查資料','已查资料')}</small></a>${favorite(s.id)}</div>`
    }).join('')||t('找不到相符曲目。','找不到相符曲目。')
    wireStars()
  }
  if(!id){
    const last=['demo',...songs.map(x=>x.id)].filter(k=>state(k).updated&&state(k).lines.length).sort((a,b)=>state(b).updated-state(a).updated)[0]
    const select=(key,name,options)=>`<select id="${key}" aria-label="${name}"><option value="">${name}</option>${options.map((v,i)=>`<option value="${i+1}" ${songFilter[key]==i+1?'selected':''}>${v}</option>`).join('')}</select>`
    root.innerHTML=`<div class="library"><header class="shelf"><div><small>${t('小醒獅讀詞','小醒狮读词')}</small><h1>${t('經典歌詞','经典歌词')}</h1>
      <a class="go" href="#demo">${demo} →</a></div><img src="./street.svg" alt=""></header>
      ${last?`<p><a href="#${last}">▶ ${t('續學','续学')} · ${last==='demo'?demo:tr(songs.find(x=>x.id===last).fields[0])} · ${state(last).index+1}</a></p>`:''}
      <p>${t('只讀詞，不播放音樂。候選曲目需自行匯入有權使用的文本。難度為學習建議。','只读词，不播放音乐。候选曲目需自行导入有权使用的文本。难度为学习建议。')}</p>
      <input type="search" placeholder="${t('搜尋曲名、歌手、詞人或影視作品','搜索曲名、歌手、词人或影视作品')}" value="${esc(songFilter.search)}">
      <div class="filters">${select('group',t('全部分類','全部分类'),groups)}${select('level',t('全部難度','全部难度'),levels)}
      <label><input type="checkbox" ${songFilter.stars?'checked':''}>★ 收藏</label><b id="total"></b></div><div id="shelf"></div></div>`
    $('input[type=search]').oninput=e=>{songFilter.search=e.target.value;list()}
    $('input[type=checkbox]').onchange=e=>{songFilter.stars=e.target.checked;list()}
    for(const key of ['group','level'])$('#'+key).onchange=e=>{songFilter[key]=e.target.value;list()}
    list()
    return
  }
  const b=state(id)
  const warn=()=>{if(!notes.available())document.querySelector('#warning').textContent=t('本機儲存不可用，請匯出備份。','本机存储不可用，请导出备份。')}
  const commit=()=>{b.updated=Date.now();notes.put(id);warn()}
  function show(){
    stop?.()
    const line=b.lines[b.index]
    const meta=song?.fields.map(tr)
    root.innerHTML=`<div class="course library">
      <div class="steps"><small>${song?groups[song.group]+' · '+levels[song.level]:t('原創教學短詩，非真實歌曲','原创教学短诗，非真实歌曲')}</small>${song?favorite(id):''}</div>
      <h1>${title}</h1>
      ${song?`<div class="contrast">${meta[1]} · ${meta[4]}<br>${t('詞作者','词作者')} · ${meta[2]}<br>${t('影視','影视')} · ${meta[3]}<br>${meta[5]}</div>
      <details class="panel" ${line?'':'open'}><summary>${line?t('本機文本與備份','本机文本与备份'):t('待匯入','待导入')}</summary>
      <p>${t('僅匯入有權使用的文本。資料只存本機，不上傳。純文字每行一句；結構化檔案使用句子陣列。','仅导入有权使用的文本。资料只存本机，不上传。纯文本每行一句，结构化文件使用句子数组。')}</p>
      <code>[{"text":"${t('原文','原文')}","jyutping":"","meaning":"","word":"","gloss":"","grammar":"","literary":"","spoken":""}]</code>
      <p><input type="file" accept=".txt,.json" aria-label="${t('匯入','导入')}"></p>
      <div id="error" role="status"></div>${line?action('backup',t('匯出標注','导出标注'))+action('remove',t('刪除本機文本','删除本机文本')):''}</details>`:''}
      <div id="reader"></div></div>`
    wireStars()
    warn()
    if(song){
      const input=$('input[type=file]')
      input.onchange=async()=>{
        const file=input.files[0]
        if(!file)return
        try{
          if(file.size>2000000||!/[.](txt|json)$/i.test(file.name))throw Error()
          const lines=parseLines(await file.text(),/\.json$/i.test(file.name))
          if(!input.isConnected)return
          if(line&&!confirm(t('取代原文、標注與這首的複習卡？','替换原文、标注与这首的复习卡？')))return
          b.lines=lines;b.index=0;commit();show()
        }catch{if(input.isConnected)$('#error').textContent=t('請檢查格式。最多 500 句，每欄 1200 字，檔案不超過 2 MB。','请检查格式。最多 500 句，每栏 1200 字，文件不超过 2 MB。')}
        finally{input.value=''}
      }
      if(!line)return
      $('#backup').onclick=()=>{
        const a=document.createElement('a')
        a.download=title+'.json'
        a.href=URL.createObjectURL(new Blob([JSON.stringify(b.lines.map(normalizeLine),null,2)],{type:'application/json'}))
        a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
      }
      $('#remove').onclick=()=>{
        if(!confirm(t('刪除這首的本機文本、標注及複習卡？','删除这首的本机文本、标注及复习卡？')))return
        b.lines=[];b.index=0;commit();show()
      }
    }
    const hint=(k,v)=>`<dt>${tr(labels[k])}</dt><dd>${esc(v||t('待標注','待标注'))}</dd>`
    $('#reader').innerHTML=`<div class="steps"><small>${b.index+1} / ${b.lines.length} · ${t('掌握','掌握')} ${b.lines.filter(x=>x.mastered).length}</small>
      ${action('hints',hidden?t('顯示提示','显示提示'):t('隱藏提示','隐藏提示'))}</div>
      <div class="panel"><h2>${esc(orig(line))}</h2>
      <div ${hidden?'hidden':''}>
      ${settings.spelling==='show'?`<div class="sound">${esc(line.jyutping||t('待標注','待标注'))}</div>`:''}
      ${settings.meaning==='show'?`<div class="meaning">${esc(line.meaning||t('待標注','待标注'))}</div>`:''}
      <dl>${hint('word',[text(line,'word'),text(line,'gloss')].filter(Boolean).join(' · '))}${hint('grammar',text(line,'grammar'))}${hint('literary',text(line,'literary'))}${hint('spoken',text(line,'spoken'))}</dl>
      ${settings.spelling==='show'?esc(line.spokenJyutping):''}</div>
      <div id="voice"></div><button data-say="0">${t('讀原文','读原文')}</button>
      ${line.spoken&&!hidden?`<button data-say="1">${t('讀口語','读口语')}</button>`:''}
      ${action('record',t('跟讀錄音','跟读录音'))}<div id="mediaStatus" role="status"></div><audio controls hidden></audio>
      <p>${t('只供回聽，切換句子即清除。','只供回听，切换句子即清除。')}</p>
      ${action('master',line.mastered?'✓ '+t('已掌握','已掌握'):t('標記掌握','标记掌握'))}
      ${action('addCard',line.review?t('移出複習','移出复习'):t('加入複習','加入复习'))}
      ${line.review?'<a href="#practice">'+t('去複習','去复习')+' →</a>':''}
      ${song?action('edit',t('編輯本句','编辑本句')):''}<div id="message" role="status"></div></div>
      <div class="steps">${action('prev','‹ 上一句')}<a href="#lyrics">${t('曲目','曲目')}</a>${action('nextLine','下一句 ›')}</div>`
    stop=bindSpeech(root,settings,t,[[line.text,null,song?null:line.jyutping],[line.spoken,null,song?null:line.spokenJyutping]])
    $('#hints').onclick=()=>{hidden=!hidden;show()}
    $('#master').onclick=()=>{line.mastered=!line.mastered;commit();show()}
    $('#addCard').onclick=()=>{
      if(!line.word||!line.gloss){$('#message').textContent=t('請先編輯重點詞與詞義。','请先编辑重点词与词义。');return}
      if(line.review)delete line.review
      else line.review={hits:0,tries:0,due:today(),step:-1,wrong:false}
      commit();show()
    }
    for(const [key,step] of [['prev',-1],['nextLine',1]]){
      $('#'+key).disabled=!b.lines[b.index+step]
      $('#'+key).onclick=()=>{b.index+=step;commit();show();$('#reader').scrollIntoView()}
    }
    if(song)$('#edit').onclick=()=>{
      stop?.()
      $('#reader').innerHTML=`<form class="panel">${Object.entries(labels).map(([k,name])=>`<label>${tr(name)}<textarea name="${k}" maxlength="1200" ${k==='text'?'required':''}>${esc(line[k])}</textarea></label>`).join('')}
      <button class="go">${t('儲存本句','保存本句')}</button><button type="button" id="cancel">取消</button></form>`
      $('#cancel').onclick=show
      $('form').onsubmit=e=>{
        e.preventDefault()
        const data=Object.fromEntries(new FormData(e.target))
        if(!data.text.trim())return
        const next=normalizeLine(data)
        if(next.word!==line.word||next.gloss!==line.gloss)delete line.review
        if(next.text!==line.text)line.mastered=false
        Object.assign(line,next);commit();show()
      }
    }
  }
  if(b.lines.length)commit()
  show()
  return ()=>stop?.()
}
