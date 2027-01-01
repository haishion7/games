// 只選用設備上的粵語聲線，不讓系統回退到默認語言。
export function bindSpeech(root, settings, t, cards, onPlayed) {
  const synth = window.speechSynthesis
  const voice = () => synth?.getVoices().find(v => v.localService &&
    (/^yue([-_]|$)/i.test(v.lang) || (/^zh[-_]HK$/i.test(v.lang) && /粵|粤|Cantonese/i.test(v.name))))
  const status = root.querySelector('#mediaStatus')
  const recorder = root.querySelector('#record')
  const playback = root.querySelector('audio')
  let active = true, session, clip, timer
  const refresh = () => {
    const available = !!voice()
    root.querySelectorAll('[data-say]').forEach(button => button.disabled = !available)
    root.querySelector('#voice').textContent = available ? t('本機粵語朗讀','本机粤语朗读') :
      t('未找到本機粵語聲線，示範音頻待生成。','未找到本机粤语声线，示范音频待生成。')
  }
  refresh()
  synth?.addEventListener('voiceschanged', refresh)
  root.querySelectorAll('[data-say]').forEach(button => button.onclick = () => {
    const v = voice()
    if (!v || session) return
    playback.pause()
    synth.cancel()
    const utterance = new SpeechSynthesisUtterance(cards[button.dataset.say][0])
    utterance.voice = v
    utterance.lang = v.lang
    utterance.rate = Number(settings.speed)
    utterance.onend = () => { if (active) onPlayed?.() }
    utterance.onerror = e => {
      if (!['interrupted','canceled'].includes(e.error)) status.textContent = t('朗讀失敗，請重試。','朗读失败，请重试。')
    }
    synth.speak(utterance)
  })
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
    synth?.cancel()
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
    } finally { recorder.disabled = false }
  }
  return () => {
    active = false
    stop()
    synth?.removeEventListener('voiceschanged',refresh)
    synth?.cancel()
    playback.pause()
    if (clip) URL.revokeObjectURL(clip)
  }
}
