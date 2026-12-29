// 每類以穩定 ID 索引。口語兩種字形、粵拼與普通話釋義分開保存。
export const catalog = {
  version: 1,
  words: {
    'word-tea': {hant:'飲茶', hans:'饮茶', jyutping:'jam2 caa4', meaning:'喝茶', audio:'audio-tea'}
  },
  sentences: {
    'sentence-tea': {
      hant:'一齊去飲茶啦！', hans:'一齐去饮茶啦！', jyutping:'jat1 cai4 heoi3 jam2 caa4 laa1',
      meaning:'一起去喝茶吧！', audio:'audio-invite', words:['word-tea'], grammar:['grammar-laa']
    }
  },
  grammar: {
    'grammar-laa': {hant:'啦', hans:'啦', jyutping:'laa1', meaning:'用在句末，表示提议。'}
  },
  lessons: {
    'lesson-tea': {hant:'去飲茶', hans:'去饮茶', sentences:['sentence-tea']}
  },
  lyrics: {
    'lyric-demo': {hant:'歌詞示例', hans:'歌词示例', lines:[], status:'pending'}
  },
  audio: {
    'audio-tea': {locale:'yue-HK'}, 'audio-invite': {locale:'yue-HK'}
  }
}

// 靜態清單 entries 以音頻 ID 索引，src 相對於清單位置。
export async function audioSource(id) {
  if (!Object.hasOwn(catalog.audio, id)) return null
  const url = new URL('./audio-manifest.json', import.meta.url)
  const response = await fetch(url)
  if (!response.ok) return null
  const manifest = await response.json()
  const clip = manifest.entries?.[id]
  if (manifest.version !== 1 || clip?.locale !== 'yue-HK' || !clip.src) return null
  const src = new URL(clip.src, url)
  return src.origin === url.origin ? src.href : null
}
