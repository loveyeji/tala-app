/**
 * 她岛 Tala · 本地数据仓库
 * 全局 reactive state + 加密持久化；接后端时只需把这里换成 HTTP / 云开发调用，页面层 API 不变
 */
import { reactive } from 'vue'
import * as mock from '../mock/index.js'
import * as engine from '../mock/match.js'
import { DEFAULT_ME_V2 } from '../mock/profiles.js'
import { encrypt, decrypt } from '../utils/crypto.js'
import { uid } from '../utils/format.js'

const KEY = 'tala_app_state_v1'
const OB_KEY = 'tala_app_onboarded_v1'

export const state = reactive(mock.createState())
let inited = false

/* ---------------- 持久化 ---------------- */

function persist() {
  try {
    uni.setStorageSync(KEY, encrypt(JSON.parse(JSON.stringify(state))))
  } catch (e) {}
}

function readSaved() {
  try {
    const raw = uni.getStorageSync(KEY)
    if (!raw) return null
    return decrypt(raw)
  } catch (e) {
    return null
  }
}

export function commit() {
  persist()
}

export function initState() {
  if (inited) return state
  const saved = readSaved()
  if (saved && saved.version === mock.version) Object.assign(state, saved)
  state.companions = (state.companions || []).map(mock.decorateCompanion)
  // V2 字段补全：兼容旧版本存档
  defaults.meFields.forEach(function (k) {
    if (state.me[k] === undefined) state.me[k] = DEFAULT_ME_V2[k]
  })
  defaults.settings.forEach(function (k) {
    if (state.settings[k] === undefined) state.settings[k] = defaults.settingsValues[k]
  })
  inited = true
  persist()
  return state
}

/** V2 新增字段的默认值（用于旧存档升级） */
const defaults = {
  meFields: [
    'ageGroup', 'identity', 'attr', 'schedule', 'expect', 'socialRhythm',
    'commStyle', 'emotionNeeds', 'interests', 'playStyles', 'gameLevel',
    'mines', 'risk', 'lifeTags', 'commQuizTaken'
  ],
  settings: ['slowWarm'],
  settingsValues: { slowWarm: false }
}

export function reset() {
  Object.assign(state, mock.createState())
  state.companions = state.companions.map(mock.decorateCompanion)
  persist()
  return state
}

/* ---------------- 引导 ---------------- */

export function hasOnboarded() {
  try {
    return !!uni.getStorageSync(OB_KEY)
  } catch (e) {
    return false
  }
}

export function setOnboarded() {
  try {
    uni.setStorageSync(OB_KEY, true)
  } catch (e) {}
}

export function resetOnboarded() {
  try {
    uni.removeStorageSync(OB_KEY)
  } catch (e) {}
}

/* ---------------- 工具 ---------------- */

function serviceTypeOf(svc) {
  if (svc.type) return svc.type
  const n = svc.name || ''
  if (n.indexOf('排位') > -1) return 'rank'
  if (n.indexOf('哄睡') > -1 || n.indexOf('深夜') > -1) return 'sleep'
  if (n.indexOf('树洞') > -1 || n.indexOf('倾听') > -1) return 'tree'
  if (n.indexOf('剧情') > -1 || n.indexOf('唠嗑') > -1) return 'story'
  if (n.indexOf('逛') > -1 || n.indexOf('跑图') > -1 || n.indexOf('种田') > -1 || n.indexOf('经营') > -1) return 'stroll'
  if (n.indexOf('派对') > -1 || n.indexOf('整活') > -1 || n.indexOf('闯关') > -1) return 'party'
  return 'chill'
}

export function needInfo(key) {
  return mock.COMPANION_NEEDS.filter(function (n) { return n.key === key })[0] || mock.COMPANION_NEEDS[3]
}

/** MBTI 契合度：同型 100，逐维递减 */
export function mbtiMatch(code) {
  const me = (state.me && state.me.mbti) || ''
  if (!code || !me) return 60
  let score = 40
  for (let i = 0; i < 4; i++) if (me[i] === code[i]) score += 15
  return Math.min(99, score)
}

/* ---------------- 陪玩 ---------------- */

export function allCompanions() {
  return state.companions || []
}

export function getCompanion(id) {
  return (state.companions || []).filter(function (c) { return c.id === id })[0]
}

/** V2 匹配参数：慢热模式来自设置，可在首页一键切换 */
export function matchOptions() {
  return { slowWarm: !!(state.settings && state.settings.slowWarm) }
}

/**
 * 首页推荐：V2 六维「同频度」排序
 * 雷点互斥的人会被硬过滤（不出现在推荐流里）
 */
export function recommendCompanions(limit) {
  return engine.rank(state.me, allCompanions(), matchOptions()).slice(0, limit || 6)
}

/** 点单广场的同侪推荐（带同频度报告） */
export function rankedCompanions() {
  return engine.rank(state.me, allCompanions(), matchOptions())
}

/** 某人的同频度详情报告（同频详情页 / 陪玩主页用） */
export function syncReport(id) {
  const c = getCompanion(id)
  if (!c) return null
  return engine.analyze(state.me, c, matchOptions())
}

/** 推荐语（≤30 字，不讲技术 / 段位） */
export function syncReason(c) {
  return engine.analyze(state.me, c, matchOptions()).reason
}

/* ---------------- V2 档案编辑 ---------------- */

export function setSlowWarm(v) {
  state.settings.slowWarm = !!v
  commit()
  return state.settings.slowWarm
}

/** 关系期待（陪伴定位）多选 */
export function toggleExpect(key) {
  const list = state.me.expect || []
  const i = list.indexOf(key)
  if (i > -1) list.splice(i, 1)
  else list.push(key)
  state.me.expect = list
  commit()
  return state.me.expect
}

/** 避雷清单：自定义雷点 */
export function toggleMine(tag) {
  const list = state.me.mines || []
  const i = list.indexOf(tag)
  if (i > -1) list.splice(i, 1)
  else list.push(tag)
  state.me.mines = list
  commit()
  return state.me.mines
}

export function toggleInArray(field, value) {
  const list = state.me[field] || []
  const i = list.indexOf(value)
  if (i > -1) list.splice(i, 1)
  else list.push(value)
  state.me[field] = list
  commit()
  return state.me[field]
}

/** 沟通风格测试：把结果并入我的性格 / 沟通标签 */
export function saveCommQuiz(tags) {
  const mergeOut = function (field) {
    const cur = state.me[field] || []
    tags.forEach(function (t) { if (cur.indexOf(t) === -1) cur.push(t) })
    return cur
  }
  state.me.commStyle = mergeOut('commStyle')
  state.me.socialRhythm = mergeOut('socialRhythm')
  state.me.emotionNeeds = mergeOut('emotionNeeds')
  state.me.commQuizTaken = true
  commit()
  return tags
}

/** 点单广场：全部可下单的陪伴服务 */
export function allServices() {
  const list = []
  ;(state.companions || []).forEach(function (c) {
    ;(c.services || []).forEach(function (svc) {
      const type = serviceTypeOf(svc)
      const need = needInfo(type)
      let game = c.games[0]
      for (let i = 0; i < c.games.length; i++) {
        if ((svc.name || '').indexOf(c.games[i]) > -1) {
          game = c.games[i]
          break
        }
      }
      list.push({
        key: c.id + '_' + svc.id,
        sid: svc.id,
        companionId: c.id,
        companionName: c.name,
        avatar: c.avatar,
        avatarBg: c.avatarBg,
        online: !!c.online,
        rating: c.rating,
        orderCount: c.orderCount,
        mbti: c.mbti,
        levelName: c.levelInfo ? c.levelInfo.name : '初岛之光',
        levelIcon: c.levelInfo ? c.levelInfo.icon : '🕊️',
        friendlyName: c.friendlyName,
        friendlyIcon: c.friendlyIcon,
        friendlyScore: c.friendlyScore,
        girlVerified: c.girlVerified !== false,
        game: game,
        name: svc.name,
        desc: svc.desc,
        price: svc.price,
        unit: svc.unit || '小时',
        type: type,
        typeName: need.name,
        typeIcon: need.icon
      })
    })
  })
  return list
}

/* ---------------- 手记 ---------------- */

export function allJournals() {
  return (state.journals || []).slice().sort(function (a, b) { return b.time - a.time })
}

export function likeJournal(id) {
  ;(state.journals || []).forEach(function (j) {
    if (j.id === id) j.likes = (j.likes || 0) + 1
  })
  commit()
}

/* ---------------- 笔记 ---------------- */

export function allNotes() {
  return state.notes || []
}

export function getNote(id) {
  return (state.notes || []).filter(function (n) { return n.id === id })[0]
}

export function isLiked(id) {
  return state.likes.indexOf(id) > -1
}

export function isCollected(id) {
  return state.collects.indexOf(id) > -1
}

export function toggleLike(id) {
  const idx = state.likes.indexOf(id)
  const note = getNote(id)
  let liked
  if (idx > -1) {
    state.likes.splice(idx, 1)
    liked = false
    if (note) note.likes = Math.max(0, note.likes - 1)
  } else {
    state.likes.push(id)
    liked = true
    if (note) note.likes += 1
  }
  commit()
  return liked
}

export function toggleCollect(id) {
  const idx = state.collects.indexOf(id)
  const note = getNote(id)
  let collected
  if (idx > -1) {
    state.collects.splice(idx, 1)
    collected = false
    if (note) note.collects = Math.max(0, note.collects - 1)
  } else {
    state.collects.push(id)
    collected = true
    if (note) note.collects += 1
  }
  commit()
  return collected
}

export function addNote(note) {
  state.notes.unshift(Object.assign({ id: uid('n'), createdAt: Date.now(), commentList: [] }, note))
  commit()
  return note
}

export function addComment(noteId, content) {
  const note = getNote(noteId)
  if (!note) return null
  const c = {
    id: uid('cm'),
    user: state.me.nickname,
    avatar: state.me.avatar,
    avatarBg: state.me.avatarBg,
    content: content,
    time: Date.now(),
    likes: 0
  }
  note.commentList = note.commentList || []
  note.commentList.unshift(c)
  commit()
  return c
}

/* ---------------- 关注 ---------------- */

export function isFollowed(uidStr) {
  return state.follows.indexOf(uidStr) > -1
}

export function toggleFollow(uidStr) {
  const idx = state.follows.indexOf(uidStr)
  let followed
  if (idx > -1) {
    state.follows.splice(idx, 1)
    state.stats.following = Math.max(0, state.stats.following - 1)
    followed = false
  } else {
    state.follows.push(uidStr)
    state.stats.following += 1
    followed = true
  }
  commit()
  return followed
}

/* ---------------- 我的陪玩身份 ---------------- */

export function getMyCompanion() {
  return state.myCompanion
}

export function updateMyCompanion(patch) {
  state.myCompanion = Object.assign(state.myCompanion, patch || {})
  commit()
  return state.myCompanion
}

export function applyCompanion(payload) {
  const base = state.myCompanion
  const proofImages = (payload && payload.proofImages) || base.proofImages || []
  state.myCompanion = Object.assign({}, base, payload || {}, {
    applied: true,
    appliedAt: base.appliedAt || Date.now(),
    girlVerified: true,
    pledge: true,
    status: proofImages.length ? 'certified' : 'casual'
  })
  state.me.girlVerified = true
  state.me.gender = '女'
  commit()
  return state.myCompanion
}

export function myServices() {
  return state.myCompanion.services || []
}

export function addMyService(svc) {
  const item = Object.assign({ id: uid('ms'), unit: '小时', type: 'chill', createdAt: Date.now() }, svc)
  state.myCompanion.services = (state.myCompanion.services || []).concat([item])
  commit()
  return item
}

export function myLevelProgress() {
  return mock.levelProgress(state.myCompanion)
}

export function myFriendly() {
  return mock.friendlyOf(
    Object.assign({ certified: state.myCompanion.status === 'certified' }, state.myCompanion)
  )
}

/* ---------------- 订单 / 支付 ---------------- */

export function createOrder(order) {
  const o = Object.assign(
    { id: uid('o'), orderNo: 'PW' + Date.now().toString().slice(-8), status: 'serving', createdAt: Date.now() },
    order
  )
  state.orders.unshift(o)
  ensureOrderConversation(o)
  commit()
  return o
}

export function getOrder(id) {
  return (state.orders || []).filter(function (o) { return o.id === id })[0]
}

export function updateOrder(id, patch) {
  ;(state.orders || []).forEach(function (o) {
    if (o.id === id) Object.assign(o, patch)
  })
  commit()
}

export function getCurrency() {
  return state.currency
}

/** 账户可用总额：金币 + 星贝（1 星贝 = 1 金币） */
export function balance() {
  return (state.currency.coin || 0) + (state.currency.diamond || 0)
}

/** 是否付得起（星贝可 1:1 抵扣） */
export function canAfford(amount) {
  return balance() >= amount
}

/**
 * 点单支付：先扣金币，不足部分用星贝 1:1 补上
 * @param {Number} amount 金币数
 * @param {String} title  账单标题（一般是服务名）
 */
export function payByCoin(amount, title) {
  const need = Number(amount) || 0
  if (need <= 0) return true
  if (!canAfford(need)) return false

  const useCoin = Math.min(state.currency.coin || 0, need)
  const useDiamond = need - useCoin
  state.currency.coin -= useCoin
  state.currency.diamond -= useDiamond

  state.bills.unshift({
    id: uid('b'),
    title: title || '点单消费',
    amount: '-' + need,
    coin: true,
    diamond: useDiamond || 0,
    time: Date.now()
  })
  commit()
  return true
}

/**
 * 充值：金币 = 基础 + 赠送；首充再送 100% 金币；星贝按档位赠送
 * @param {Object} pack     RECHARGE_PACKS 里的档位
 * @param {Object} opts     { method: 'wechat' | 'alipay' | 'friend' }
 * @returns {Object} { gain, bonusCoin, bonusDiamond, first, coin, diamond }
 */
export function recharge(pack, opts) {
  if (!pack) return null
  const options = opts || {}
  const first = !state.currency.firstRecharged
  // 首充双倍：额外再送与档位等额的金币
  const firstBonus = first ? pack.coin : 0
  const bonusCoin = (pack.bonus || 0) + firstBonus
  const gain = pack.coin + bonusCoin
  const gainDiamond = pack.diamond || 0

  state.currency.coin = (state.currency.coin || 0) + gain
  state.currency.diamond = (state.currency.diamond || 0) + gainDiamond
  if (first) state.currency.firstRecharged = true

  const methodMap = { wechat: '微信支付', alipay: '支付宝', friend: '朋友代付' }
  state.bills.unshift({
    id: uid('b'),
    title: '充值 ' + pack.coin + ' 金币' +
      (bonusCoin ? '（赠送 ' + bonusCoin + '）' : '') +
      (gainDiamond ? ' · 赠 ' + gainDiamond + ' 星贝' : ''),
    amount: '+' + gain,
    coin: true,
    price: pack.price,
    pay: methodMap[options.method] || '微信支付',
    time: Date.now()
  })
  commit()
  return {
    gain: gain,
    bonusCoin: bonusCoin,
    bonusDiamond: gainDiamond,
    first: first,
    coin: state.currency.coin,
    diamond: state.currency.diamond
  }
}

/** 账单流水（充值 / 消费） */
export function getBills() {
  return state.bills || []
}

/* ---------------- 会话 ---------------- */

export function ensureOrderConversation(order) {
  let conv = (state.conversations || []).filter(function (c) { return c.orderId === order.id })[0]
  if (conv) return conv
  const c = getCompanion(order.companionId)
  conv = {
    id: uid('cv'),
    kind: 'order',
    orderId: order.id,
    orderNo: order.orderNo,
    userId: order.companionId,
    name: order.companionName || (c && c.name) || '她岛陪玩',
    avatar: (c && c.avatar) || '🌙',
    avatarBg: (c && c.avatarBg) || '#E7E0F7',
    serviceName: order.serviceName || '',
    game: order.game || '',
    online: true,
    unread: 0,
    messages: [
      {
        id: uid('m'),
        from: 'other',
        type: 'system',
        content:
          '已为你和' + ((c && c.name) || order.companionName || '她') + '建立订单专属会话，陪伴过程与交付都在这里完成',
        time: Date.now()
      }
    ]
  }
  state.conversations.unshift(conv)
  return conv
}

export function getConversations() {
  return (state.conversations || [])
    .map(function (c, i) {
      const last = c.messages[c.messages.length - 1]
      const unread = c.unread || 0
      return Object.assign({}, c, {
        kind: c.kind || (c.orderId ? 'order' : 'chat'),
        lastMsg: last ? (last.type === 'text' ? last.content : '[系统消息]') : '',
        lastTime: last ? last.time : Date.now(),
        warmLine: unread > 0 ? mock.WARM_LINES[i % mock.WARM_LINES.length] : '',
        hasNew: unread > 0
      })
    })
    .sort(function (a, b) { return b.lastTime - a.lastTime })
}

export function getConversation(id) {
  return (state.conversations || []).filter(function (c) { return c.id === id })[0]
}

export function ensureConversation(companionId, name, avatar, avatarBg) {
  let conv = (state.conversations || []).filter(function (c) {
    return c.userId === companionId && c.kind !== 'order'
  })[0]
  if (!conv) {
    conv = {
      id: uid('cv'),
      kind: 'chat',
      userId: companionId,
      name: name,
      avatar: avatar,
      avatarBg: avatarBg,
      online: true,
      unread: 0,
      messages: [
        {
          id: uid('m'),
          from: 'other',
          type: 'system',
          content: '你们已互为陪伴对象，什么时候想说话都可以～',
          time: Date.now()
        }
      ]
    }
    state.conversations.unshift(conv)
    commit()
  }
  return conv
}

export function sendMessage(convId, content, from) {
  const conv = getConversation(convId)
  if (!conv) return null
  const msg = { id: uid('m'), from: from || 'me', type: 'text', content: content, time: Date.now() }
  conv.messages.push(msg)
  if (msg.from !== 'me') conv.unread = (conv.unread || 0) + 1
  commit()
  return msg
}

/** 演示用自动回复（真实项目换成 WebSocket 推送） */
export function autoReply(convId) {
  const conv = getConversation(convId)
  if (!conv) return null
  const list = mock.AUTO_REPLIES
  const text = list[Math.floor(Math.random() * list.length)]
  return sendMessage(convId, text, 'other')
}

export function markRead(convId) {
  const conv = getConversation(convId)
  if (conv) {
    conv.unread = 0
    commit()
  }
}

export function markAllSeen() {
  ;(state.conversations || []).forEach(function (c) { c.unread = 0 })
  commit()
}

export function unreadConvCount() {
  return (state.conversations || []).filter(function (c) { return (c.unread || 0) > 0 }).length
}

/** 弱化未读焦虑：不说「N 条未读」，翻译成一句温柔的话 */
export function warmSummary() {
  const n = unreadConvCount()
  if (n === 0) return '今天没有等着你的事，去做你想做的吧'
  if (n === 1) return '有 1 位姐妹给你留了话，不急，慢慢看'
  return '有 ' + n + ' 位姐妹给你留了话，不急，你什么时候方便都可以'
}

/* ---------------- 资料 / 设置 ---------------- */

export function updateProfile(patch) {
  Object.assign(state.me, patch || {})
  commit()
}

export function updateSettings(patch) {
  Object.assign(state.settings, patch || {})
  commit()
}

export function verifyGirl(name) {
  state.me.girlVerified = true
  state.me.gender = '女'
  state.me.girlVerifyName = name || state.me.nickname
  state.myCompanion.girlVerified = true
  commit()
  return state.me
}

export function agreePledge() {
  state.me.pledgeAgreed = true
  commit()
  return state.me
}
