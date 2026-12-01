/**
 * 她岛 Tala · V2 匹配引擎
 *
 * 产品定位：按「相处感 + 兴趣同频 + 边界舒适度」匹配，而不是按技术 / 段位排序
 *
 * 计算顺序：
 *   0) 雷点硬过滤（双向互斥 → 直接不出现）
 *   1) 关系期待   20%
 *   2) 性格与沟通 30%
 *   3) 兴趣圈层   20%
 *   4) 游戏偏好   15%
 *   5) 作息时间   15%
 *
 * 输出：同频度总分 + 六维分项 + 契合点 + 风险点 + 推荐理由 + 开局建议 + 避雷提醒
 */
import {
  PLAY_STYLE_MAP, EXPECT_MAP, MINE_TO_RULE, OPENING_TIPS, guardTipsFor, canonMine
} from './taxonomy.js'

export const WEIGHTS = [
  { key: 'expect', name: '关系期待', weight: 20, icon: '🤝' },
  { key: 'persona', name: '性格与沟通', weight: 30, icon: '🫧' },
  { key: 'interest', name: '兴趣圈层', weight: 20, icon: '🌸' },
  { key: 'game', name: '游戏偏好', weight: 15, icon: '🎮' },
  { key: 'time', name: '作息时间', weight: 15, icon: '🌙' }
]

/** 慢热相关关键词（真实自述里「慢热型 15 / 需要磨合期 / 前期话少」同样高频） */
const SLOW_KEYS = [
  '慢热型', '社恐型', '被动型', '需要主动引导', '偏好低强度开局',
  '不喜欢一上来太热情', '前期话少', '需要磨合期'
]

function arr(v) { return Array.isArray(v) ? v : [] }

function inter(a, b) {
  return arr(a).filter(function (x) { return arr(b).indexOf(x) > -1 })
}

/** 重合率：0~1，双方都为空时给中性值 */
function overlapRate(a, b, neutral) {
  const A = arr(a), B = arr(b)
  if (!A.length || !B.length) return neutral === undefined ? 0.35 : neutral
  const n = inter(A, B).length
  return n / Math.max(1, Math.min(A.length, B.length))
}

/** Jaccard 相似度：对短标签列表更稳，避免随手写两个标签就满分 */
function jaccard(a, b, neutral) {
  const A = arr(a), B = arr(b)
  if (!A.length || !B.length) return neutral === undefined ? 0.3 : neutral
  const n = inter(A, B).length
  const union = {}
  A.concat(B).forEach(function (x) { union[x] = 1 })
  return n / Object.keys(union).length
}

/** MBTI 相似度：同型 1，逐维递减 */
function mbtiRate(meCode, otherCode) {
  if (!meCode || !otherCode) return 0.5
  let same = 0
  for (let i = 0; i < 4; i++) if (meCode[i] === otherCode[i]) same++
  return 0.35 + same * 0.1625
}

/* ============ 0. 雷点硬过滤 ============ */

export function mineCheck(me, other) {
  const myMines = arr(me.mines).map(canonMine)
  const otherRisk = arr(other.risk).map(canonMine)
  const otherMines = arr(other.mines).map(canonMine)
  const myRisk = arr(me.risk).map(canonMine)

  const hits = []
  // 她有「我不能接受」的行为 → 过滤
  inter(myMines, otherRisk).forEach(function (t) {
    hits.push({ tag: t, side: 'other', text: '她的相处习惯里有你在意的：' + t })
  })
  // 我有「她不能接受」的行为 → 同样过滤（双向保护）
  inter(otherMines, myRisk).forEach(function (t) {
    hits.push({ tag: t, side: 'me', text: '她明确不接受：' + t })
  })
  return { blocked: hits.length > 0, hits: hits }
}

/* ============ 各维度得分 ============ */

function scoreExpect(me, other) {
  const mine = arr(me.expect)
  const hers = arr(other.expect)
  if (!mine.length || !hers.length) return 45
  const rate = jaccard(mine, hers, 0.3)
  let s = 35 + rate * 60
  // 「不找 CP」与「长期固定」不构成冲突，但纯玩 vs 长期会有轻微偏差
  if (mine.indexOf('casual') > -1 && hers.indexOf('long') > -1) s -= 8
  if (mine.indexOf('long') > -1 && hers.indexOf('casual') > -1) s -= 8
  return s
}

function scorePersona(me, other, opts) {
  const mbti = mbtiRate(me.mbti, other.mbti)
  const tags = jaccard(
    arr(me.socialRhythm).concat(arr(me.commStyle), arr(me.emotionNeeds)),
    arr(other.socialRhythm).concat(arr(other.commStyle), arr(other.emotionNeeds)),
    0.3
  )
  let s = mbti * 60 + tags * 40
  if (opts && opts.slowWarm) {
    const meSlow = inter(arr(me.socialRhythm).concat(arr(me.commStyle)), SLOW_KEYS).length
    const sheSlow = inter(arr(other.socialRhythm).concat(arr(other.commStyle)), SLOW_KEYS).length
    if (meSlow && sheSlow) s += 12
    else if (sheSlow) s += 4
    else s -= 6
  }
  return s
}

function scoreInterest(me, other) {
  const rate = jaccard(arr(me.interests), arr(other.interests), 0.3)
  const life = jaccard(arr(me.lifeTags), arr(other.lifeTags), 0)
  return 32 + Math.sqrt(rate) * 56 + life * 8
}

function scoreGame(me, other, opts) {
  const games = jaccard(arr(me.games), arr(other.games), 0.2)
  const play = jaccard(arr(me.playStyles), arr(other.playStyles), 0.25)
  let s = 30 + games * 40 + play * 30
  // 慢热模式下，重竞技倾向会略微降权（避免带来上分压力）
  if (opts && opts.slowWarm && arr(other.playStyles).indexOf('rank') > -1) s -= 6
  return s
}

function scoreTime(me, other) {
  const rate = jaccard(arr(me.schedule), arr(other.schedule), 0.3)
  let s = 38 + rate * 58
  if (other.online) s += 4
  return s
}

/* ============ 契合点 / 风险点 ============ */

function buildHighlights(me, other, parts) {
  const list = []
  const commonInterest = inter(arr(me.interests), arr(other.interests))
  const commonGame = inter(arr(me.games), arr(other.games))
  const commonPlay = inter(arr(me.playStyles), arr(other.playStyles))
  const commonStyle = inter(
    arr(me.commStyle).concat(arr(me.socialRhythm)),
    arr(other.commStyle).concat(arr(other.socialRhythm))
  )
  const commonExpect = inter(arr(me.expect), arr(other.expect))
  const commonRhythm = inter(arr(me.schedule), arr(other.schedule))

  if (commonStyle.length) list.push('都' + commonStyle[0] + '，节奏比较合')
  if (commonExpect.length) list.push('都想要「' + nameOfExpect(commonExpect[0]) + '」')
  if (commonGame.length) list.push('都在玩 ' + commonGame.slice(0, 2).join(' / '))
  if (commonPlay.length) list.push('都偏好' + playName(commonPlay[0]))
  if (commonInterest.length) list.push('共同兴趣：' + commonInterest.slice(0, 3).join('、'))
  if (commonRhythm.length) list.push('作息重合：' + commonRhythm[0])

  // 按维度得分补充
  const top = parts.slice().sort(function (a, b) { return b.score - a.score })[0]
  if (list.length < 3 && top) list.push(top.name + '相近（' + Math.round(top.score) + '分）')

  return list.slice(0, 3)
}

function buildRisks(me, other) {
  const risks = []
  const myMines = arr(me.mines)
  const herRisk = arr(other.risk)
  // 未被硬过滤、但接近雷区的部分（她的 risk 与我的雷点语义相近）
  const soft = herRisk.filter(function (t) {
    return myMines.indexOf(t) === -1 && t !== ''
  })
  soft.slice(0, 2).forEach(function (t) {
    risks.push('她偶尔会有「' + t + '」，可以先观察一下')
  })
  if ((other.expect || []).indexOf('long') > -1 && (me.expect || []).indexOf('casual') > -1) {
    risks.push('她想找长期固定搭子，而你更随缘，可以提前说清楚')
  }
  if ((other.playStyles || []).indexOf('rank') > -1 && (me.mines || []).indexOf('强迫上分') > -1) {
    risks.push('她也玩排位，如果你不想被催，开局先说一句就好')
  }
  if ((other.socialRhythm || []).indexOf('熟悉后很活跃') > -1 && (me.socialRhythm || []).indexOf('慢热型') > -1) {
    risks.push('她熟了之后会比较粘，慢热的你可能需要一点适应')
  }
  return risks.slice(0, 3)
}

function nameOfExpect(key) {
  return EXPECT_MAP[key] ? EXPECT_MAP[key].name : key
}

function playName(key) {
  return PLAY_STYLE_MAP[key] ? PLAY_STYLE_MAP[key].name : key
}

/** 推荐理由：≤30 字，不提技术 / 段位 / 颜值 */
function buildReason(me, other, parts, total) {
  const commonPlay = inter(arr(me.playStyles), arr(other.playStyles))
  const commonStyle = inter(
    arr(me.commStyle).concat(arr(me.socialRhythm)),
    arr(other.commStyle).concat(arr(other.socialRhythm))
  )
  const commonMine = inter(arr(me.mines), arr(other.mines))
  const commonGame = inter(arr(me.games), arr(other.games))

  if (total < 55) {
    if (commonStyle.length) return '你们都' + commonStyle[0] + '，但其他方面差得比较多'
    if (commonMine.length) return '你们介意的事很像，其它还差一点火候'
    if (commonPlay.length) return '都喜欢' + playName(commonPlay[0]) + '，但节奏差得多'
    if (commonGame.length) return '先从 ' + commonGame[0] + ' 聊起，慢慢看看合不合'
    return '相处节奏差得多，不太建议优先匹配'
  }
  if (commonStyle.length && commonStyle[0] === '慢热型') return '你们都慢热，可以先挂机熟悉'
  // 真实自述里最高频的共同雷点，理由写得更自然一点
  const MINE_REASON = {
    '冷暴力': '你们都很在意被冷落，不会让彼此干等',
    '已读不回': '你们都在意回应，节奏应该合得来',
    '边界感差': '你们都很有边界感，相处不会越界',
    '单字回复': '你们都不喜欢敷衍，聊天会很舒服',
    '嫌我菜': '你们都不被技术绑架，玩得轻松就好',
    '评价外貌/声音/技术': '你们都不爱被评价，聊起来不累',
    '高浓度追星': '你们对这个话题浓度都不高，话题挺合'
  }
  const hitKey = commonMine.filter(function (t) { return MINE_REASON[t] })[0]
  if (hitKey) return MINE_REASON[hitKey]
  if (commonMine.length) return '你们都很在意「' + commonMine[0] + '」，沟通习惯比较合'
  if (commonStyle.length) return '你们都' + commonStyle[0] + '，聊天应该不累'
  if (commonPlay.length) return '都喜欢' + playName(commonPlay[0]) + '，可以先一起' + (commonPlay[0] === 'rank' ? '打一把' : '挂会儿机')
  if (commonGame.length) return '你们都在玩 ' + commonGame[0] + '，可以从这里开始'
  const top = parts.slice().sort(function (a, b) { return b.score - a.score })[0]
  return top ? top.name + '很接近，可以先慢慢认识' : '你们的节奏挺合的，可以先慢慢认识'
}

/** 开局建议：按慢热程度给出低压力的开场方式 */
function buildOpening(me, other, opts) {
  const sheSlow = inter(arr(other.socialRhythm).concat(arr(other.commStyle)), SLOW_KEYS).length > 0
  const meSlow = inter(arr(me.socialRhythm).concat(arr(me.commStyle)), SLOW_KEYS).length > 0
  const keys = (opts && opts.slowWarm) || (sheSlow && meSlow)
    ? ['hang', 'daily', 'text', 'slow']
    : sheSlow ? ['run', 'text', 'mic'] : ['daily', 'talk', 'mic']
  const map = {}
  OPENING_TIPS.forEach(function (t) { map[t.key] = t })
  return keys.map(function (k) { return map[k] }).filter(Boolean).slice(0, 3)
}

/* ============ 主入口 ============ */

/**
 * 生成一份完整的「同频度报告」
 * @param {Object} me    当前用户（含 V2 六维字段）
 * @param {Object} other 候选搭子
 * @param {Object} opts  { slowWarm: Boolean }
 */
export function analyze(me, other, opts) {
  const options = opts || {}
  const check = mineCheck(me, other)

  const raw = {
    expect: scoreExpect(me, other),
    persona: scorePersona(me, other, options),
    interest: scoreInterest(me, other),
    game: scoreGame(me, other, options),
    time: scoreTime(me, other)
  }

  const parts = WEIGHTS.map(function (w) {
    const score = Math.max(0, Math.min(100, raw[w.key]))
    return { key: w.key, name: w.name, icon: w.icon, weight: w.weight, score: score }
  })

  let total = parts.reduce(function (s, p) { return s + p.score * p.weight / 100 }, 0)
  total = Math.round(Math.max(35, Math.min(99, total)))
  if (check.blocked) total = Math.min(total, 42)

  const highlights = buildHighlights(me, other, parts)
  const risks = buildRisks(me, other)
  const reason = buildReason(me, other, parts, total)

  return {
    total: total,
    parts: parts,
    highlight: highlights,
    risks: risks,
    reason: reason,
    opening: buildOpening(me, other, options),
    guards: guardTipsFor(other),
    blocked: check.blocked,
    blockHits: check.hits,
    /** 我的雷点 → 对方需要遵守的小约定 */
    myRules: arr(me.mines).slice(0, 3).map(function (t) {
      return { tag: t, rule: MINE_TO_RULE[t] || '请尽量避开这个雷点' }
    })
  }
}

/** 一批候选人 → 排序后的推荐列表（已在 useXXX 之外的层过滤掉被屏蔽的） */
export function rank(me, list, opts) {
  const options = opts || {}
  return arr(list)
    .map(function (c) {
      const report = analyze(me, c, options)
      return Object.assign({}, c, { match: report.total, report: report })
    })
    .filter(function (c) {
      return !c.report.blocked
    })
    .sort(function (a, b) {
      if (b.online !== a.online) return b.online ? 1 : -1
      return b.match - a.match
    })
}

