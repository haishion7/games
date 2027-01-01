import {publishedClips} from './audio-index.js'

const clips = new Map(publishedClips.map(({text,jyutping,src})=>[text+'|'+jyutping,src]))
function localVoice(){
  return window.speechSynthesis?.getVoices().find(v=>v.localService &&
    (/^yue([-_]|$)/i.test(v.lang) || (/^zh[-_]HK$/i.test(v.lang) && /粵|粤|Cantonese/i.test(v.name))))
}

// 使用已核准的同站路徑。匯入的私人文本不會提交到遠端。
export function bindReading(root,settings,t,cards,onPlayed,recording=()=>false){
  const synth=window.speechSynthesis
  const status=root.querySelector('#voice')
  const buttons=Array.from(root.querySelectorAll('[data-say]'))
  const failed=new Set()
  let audio,turn=0,active=true,timer
  const lookup=button=>{
    const [text,,jp]=cards[button.dataset.say]
    const src=clips.get(text+'|'+jp)
    return src && /^audio\/[a-f0-9]{64}\.mp3$/.test(src) && !failed.has(src)?src:null
  }
  const refresh=()=>{
    const voice=localVoice()
    for(const button of buttons)button.disabled=recording()||(!lookup(button)&&!voice)
    status.textContent=buttons.some(lookup)?t('粵語示範','粤语示范'):voice?t('本機粵語朗讀','本机粤语朗读'):
      t('未找到本機粵語聲線，示範音頻待生成。','未找到本机粤语声线，示范音频待生成。')
  }
  const cancel=()=>{
    turn++
    clearTimeout(timer)
    if(audio){audio.onerror=audio.onended=null;audio.pause();audio=null}
    synth?.cancel()
  }
  refresh()
  synth?.addEventListener('voiceschanged',refresh)
  for(const button of buttons)button.onclick=()=>{
    if(!active||recording())return
    cancel()
    root.querySelector('audio')?.pause()
    const current=turn
    const valid=()=>active && current===turn
    const complete=()=>{
      if(!valid())return
      clearTimeout(timer)
      turn++
      onPlayed?.()
    }
    const read=()=>{
      if(!valid())return
      const voice=localVoice()
      refresh()
      if(!voice)return
      const u=new SpeechSynthesisUtterance(cards[button.dataset.say][0])
      u.voice=voice
      u.lang=voice.lang
      u.rate=Number(settings.speed)
      u.onend=complete
      u.onerror=()=>{if(valid()){turn++;status.textContent=t('朗讀失敗，請重試。','朗读失败，请重试。')}}
      try{synth.speak(u)}catch{u.onerror()}
    }
    const src=lookup(button)
    if(!src)return read()
    const player=audio=new Audio(new URL(src,import.meta.url).href)
    const fallback=()=>{
      if(!valid()||audio!==player)return
      clearTimeout(timer)
      player.onerror=player.onended=null
      player.pause()
      audio=null
      failed.add(src)
      read()
    }
    player.playbackRate=Number(settings.speed)
    player.onplaying=()=>{if(valid()&&audio===player)clearTimeout(timer)}
    player.onended=complete
    player.onerror=fallback
    timer=setTimeout(fallback,6000)
    player.play().catch(fallback)
  }
  return {cancel,refresh,dispose(){
    active=false
    cancel()
    synth?.removeEventListener('voiceschanged',refresh)
  }}
}

export function bindSpeech(root,settings,t,cards,onPlayed){
  const status=root.querySelector('#mediaStatus')
  const recorder=root.querySelector('#record')
  const playback=root.querySelector('audio')
  let active=true,session,clip,timer,requesting=false
  const reader=bindReading(root,settings,t,cards,onPlayed,()=>!!session||requesting)
  playback.onplay=()=>reader.cancel()
  function stop() {
    clearTimeout(timer)
    if (session?.state === 'recording') session.stop()
    session?.stream.getTracks().forEach(track => track.stop())
  }
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
    recorder.disabled = true
    status.textContent = t('此環境不支援錄音。','此环境不支持录音。')
  }
  recorder.onclick = async () => {
    if (session) return stop()
    recorder.disabled = true
    playback.pause()
    requesting=true
    reader.cancel()
    reader.refresh()
    let stream
    try {
      stream = await navigator.mediaDevices.getUserMedia({audio:true})
      if (!active) return stream.getTracks().forEach(track => track.stop())
      const chunks = []
      session = new MediaRecorder(stream)
      session.ondataavailable = e => chunks.push(e.data)
      session.onstop = () => {
        clearTimeout(timer)
        stream.getTracks().forEach(track => track.stop())
        if (!active) return
        const blob = new Blob(chunks, {type:session.mimeType})
        session = null
        reader.refresh()
        recorder.textContent = t('再錄一次','再录一次')
        if (!blob.size) {
          status.textContent = t('未錄到聲音。','未录到声音。')
          return
        }
        if (clip) URL.revokeObjectURL(clip)
        clip = URL.createObjectURL(blob)
        playback.src = clip
        playback.hidden = false
        playback.onerror = () => status.textContent = t('無法回放。','无法回放。')
        status.textContent = t('可回放這次錄音。','可回放这次录音。')
      }
      session.start()
      playback.hidden = true
      timer = setTimeout(stop, 30000)
      recorder.textContent = t('停止錄音','停止录音')
      status.textContent = t('錄音中，最多三十秒。','录音中，最多三十秒。')
    } catch {
      session = null
      stream?.getTracks().forEach(track => track.stop())
      status.textContent = t('無法錄音，請檢查麥克風和權限。','无法录音，请检查麦克风和权限。')
    } finally { requesting=false;recorder.disabled=false;if(active)reader.refresh() }
  }
  return () => {
    active = false
    stop()
    reader.dispose()
    playback.pause()
    if (clip) URL.revokeObjectURL(clip)
  }
}
