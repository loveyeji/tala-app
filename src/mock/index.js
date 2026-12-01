/**
 * 她岛 Tala · 本地 mock 数据（由小程序 utils/mock.js 迁移）
 */
/**
 * 本地 mock 数据（原型阶段使用，后续可平滑替换为云开发 / 服务端接口）
 * v2：以「陪伴疗愈」为定位 —— 二游/治愈系游戏为主，陪玩师带 MBTI 与性格标签，
 * 每款游戏含「排位/娱乐/手记」等分区，手记 = 陪玩师的陪伴日常。
 * v5：接入 V2 标签体系与四大游戏分类，详见 ./taxonomy.js 与 ./games.js
 */
import { decorateGames } from './games.js'
import { COMPANION_V2, DEFAULT_ME_V2 } from './profiles.js'

export const version = 6
export const H = 3600 * 1000
export const D = 24 * H
const now = Date.now()

/* ============ 游戏库（四大分类：二次元治愈 / 热门竞技休闲 / 端游 Steam / 小众休闲） ============ */
const BASE_GAME_LIST = [
  {
    id: 'genshin', name: '原神', icon: '🏔️', kind: '二次元 · 开放世界', tag: '二游', color: '#6E8BFF',
    grad: 'linear-gradient(135deg,#6E8BFF,#8ED1FF)', desc: '翻过山丘，也有人陪你看风景',
    zones: [
      { key: 'fun', name: '大世界漫游', icon: '🌿', desc: '锄地 / 拍照 / 做委托，不赶进度' },
      { key: 'chill', name: '纯陪伴', icon: '🎧', desc: '不想打游戏，只想被陪着说说话' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的旅行随笔' }
    ]
  },
  {
    id: 'sr', name: '崩坏：星穹铁道', icon: '🚂', kind: '二次元 · 回合制', tag: '二游', color: '#8A7BFF',
    grad: 'linear-gradient(135deg,#8A7BFF,#B7A6FF)', desc: '星穹列车上，做彼此的旅伴',
    zones: [
      { key: 'fun', name: '开荒同行', icon: '🚂', desc: '一起打模拟宇宙 / 周本' },
      { key: 'chill', name: '剧情同好', icon: '💬', desc: '一起嗑剧情聊角色，当你的追番搭子' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的星轨手帐' }
    ]
  },
  {
    id: 'sky', name: '光·遇', icon: '🕯️', kind: '治愈 · 社交冒险', tag: '治愈', color: '#57B6E6',
    grad: 'linear-gradient(135deg,#57B6E6,#9ADCF0)', desc: '一起点亮蜡烛，看同一片晚霞',
    zones: [
      { key: 'fun', name: '跑图同行', icon: '🌌', desc: '献祭带路 / 找先祖 / 一起看云海' },
      { key: 'chill', name: '篝火夜话', icon: '🔥', desc: '在云野聊天挂机，互相取暖' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的光遇日常' }
    ]
  },
  {
    id: 'egg', name: '蛋仔派对', icon: '🥚', kind: '休闲 · 派对', tag: '休闲', color: '#F58FC0',
    grad: 'linear-gradient(135deg,#F58FC0,#FFC3DC)', desc: '蛋仔的世界里，摔倒也有人拉你',
    zones: [
      { key: 'fun', name: '闯关搭子', icon: '🎈', desc: '乐园闯关 / 地图互坑' },
      { key: 'chill', name: '摆烂唠嗑', icon: '🍿', desc: '挂着麦聊天，怎么开心怎么来' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的派对日记' }
    ]
  },
  {
    id: 'hok', name: '王者荣耀', icon: '⚔️', kind: '竞技对抗', tag: '对抗', color: '#B08CFF',
    grad: 'linear-gradient(135deg,#B08CFF,#D9B8FF)', desc: '输赢不重要，重要的是有人陪你打',
    zones: [
      { key: 'rank', name: '排位', icon: '👑', desc: '想玩排位也有人陪，输了不挨骂' },
      { key: 'fun', name: '娱乐', icon: '🎮', desc: '五排整活 / 阵容乱炖' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的峡谷日常' }
    ]
  },
  {
    id: 'idv', name: '第五人格', icon: '🎃', kind: '非对称对抗', tag: '对抗', color: '#9B6CE0',
    grad: 'linear-gradient(135deg,#9B6CE0,#C49BFF)', desc: '心跳加速的庄园，有人陪你跑',
    zones: [
      { key: 'rank', name: '排位', icon: '🏆', desc: '四排一起玩，赛后陪你聊聊就好' },
      { key: 'fun', name: '娱乐', icon: '🎪', desc: '匹配欢乐局 / 一起当监管者搞事情' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的庄园手记' }
    ]
  },
  {
    id: 'stardew', name: '星露谷物语', icon: '🌾', kind: '治愈 · 模拟经营', tag: '小众', color: '#7BC96F',
    grad: 'linear-gradient(135deg,#7BC96F,#C6E9A8)', desc: '种田钓鱼看日落，慢一点也没关系',
    zones: [
      { key: 'fun', name: '一起种田', icon: '🌱', desc: '开荒浇水钓鱼，边聊边经营' },
      { key: 'chill', name: '挂机唠嗑', icon: '🍵', desc: '不赶进度，边逛农场边说话' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的农场日记' }
    ]
  },
  {
    id: 'acnh', name: '动物森友会', icon: '🏝️', kind: '治愈 · 模拟经营', tag: '小众', color: '#5FC9A8',
    grad: 'linear-gradient(135deg,#5FC9A8,#B8F2E0)', desc: '在无人的小岛上，慢慢过完一整天',
    zones: [
      { key: 'fun', name: '串门逛岛', icon: '🍃', desc: '互相串门 / 捡贝壳 / 看流星雨' },
      { key: 'chill', name: '海边发呆', icon: '🌊', desc: '什么都不做，听海浪也很好' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的岛屿日记' }
    ]
  },
  {
    id: 'mc', name: '我的世界', icon: '⛏️', kind: '沙盒 · 创造', tag: '小众', color: '#8D9DB6',
    grad: 'linear-gradient(135deg,#8D9DB6,#C7D2E0)', desc: '一起搭一座，只属于我们的小房子',
    zones: [
      { key: 'fun', name: '联机生存', icon: '🪓', desc: '挖矿盖房打怪，慢慢来不着急' },
      { key: 'chill', name: '创造摸鱼', icon: '🧱', desc: '随便搭点什么，边搭边聊' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的方块日常' }
    ]
  },
  {
    id: 'arknights', name: '明日方舟', icon: '🐧', kind: '二次元 · 塔防', tag: '二游', color: '#4F7FA8',
    grad: 'linear-gradient(135deg,#4F7FA8,#9FC6E0)', desc: '抄作业也能很快乐，博士慢慢来',
    zones: [
      { key: 'fun', name: '一起抄作业', icon: '📋', desc: '带低配攻略 / 一起刷材料' },
      { key: 'chill', name: '剧情考据', icon: '📚', desc: '聊设定、嗑角色、讲前文明' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的罗德岛手记' }
    ]
  },
  {
    id: 'love', name: '恋与深空', icon: '💌', kind: '乙女 · 剧情', tag: '乙女', color: '#F290B5',
    grad: 'linear-gradient(135deg,#F290B5,#FFD4E4)', desc: '和同好一起，把心动讲给懂的人听',
    zones: [
      { key: 'fun', name: '一起养卡', icon: '💗', desc: '刷芯核 / 打深空 / 规划资源' },
      { key: 'chill', name: '乙女唠嗑', icon: '🫧', desc: '一起嗑剧情、聊心动瞬间' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的心动手帐' }
    ]
  },
  {
    id: 'taoyuan', name: '桃源深处有人家', icon: '🏡', kind: '国风 · 治愈经营', tag: '小众', color: '#9FD8C0',
    grad: 'linear-gradient(135deg,#9FD8C0,#E4F5EC)', desc: '在山野之间，把日子过成一首慢诗',
    zones: [
      { key: 'fun', name: '一起经营', icon: '🎋', desc: '种田做菜、布置家园' },
      { key: 'chill', name: '山野闲聊', icon: '🍃', desc: '边看风景边说说今天' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的桃源手记' }
    ]
  }
]

export const GAME_LIST = decorateGames(BASE_GAME_LIST)

export const GAME_NAMES = GAME_LIST.map(function (g) { return g.name })
export const GAMES = GAME_NAMES.slice()
export const GAME_CHIPS = ['全部'].concat(GAME_NAMES)

/* ============ 她岛女性友好公约（所有用户与陪玩需共同遵守） ============ */
export const GIRL_PLEDGE = [
  '不评判、不说教，也不催你「变强」',
  '不索取照片、联系方式等私人信息',
  '不进行任何性缘向的暗示与打扰',
  '不把游戏输赢变成对你的情绪压力',
  '尊重你说「今天不想说话」的权利'
]

/* ============ 陪玩师（她岛仅开放女玩家 / 女陪玩认证，全部为女性陪玩） ============ */
export const USERS = [
  { id: 'u1', name: '星野酱', avatar: '🐱', avatarBg: '#F1E6F4', title: '元气小太阳', gender: '女' },
  { id: 'u2', name: '阿柚', avatar: '🍊', avatarBg: '#FAE9DA', title: '温柔陪练', gender: '女' },
  { id: 'u3', name: '孤影随行', avatar: '🐺', avatarBg: '#E7E0F7', title: '安静可靠', gender: '女' },
  { id: 'u4', name: '柠檬不酸', avatar: '🍋', avatarBg: '#E4EBF7', title: '深夜树洞', gender: '女' },
  { id: 'u5', name: '林晚晚', avatar: '🐰', avatarBg: '#F7E4EC', title: '二次元同好', gender: '女' },
  { id: 'u6', name: '云端漫步', avatar: '☁️', avatarBg: '#F7E4EC', title: '治愈电台', gender: '女' },
  { id: 'u7', name: '白夜', avatar: '🌙', avatarBg: '#F1E6F4', title: '稳定的灯', gender: '女' },
  { id: 'u8', name: '糖糖', avatar: '🍬', avatarBg: '#E4EBF7', title: '快乐多巴胺', gender: '女' }
]

export const COMPANIONS = [
  {
    id: 'c1', name: '星野酱', avatar: '🐱', avatarBg: '#F1E6F4',
    gender: '女', age: 21, city: '上海', voice: '软萌治愈音', mbti: 'ENFP', vibe: '阳光小太阳',
    tags: ['陪你聊天不冷场', '声控福利', '输了不甩锅', '可盐可甜'], title: '五年的老搭子',
    rating: 4.9, orderCount: 1286, price: 26, unit: '小时', online: true,
    games: ['王者荣耀', '原神', '蛋仔派对'], zoneCovers: ['rank', 'fun', 'chill'],
    intro: '擅长把每一局都变得热闹：开黑时帮你打气，emo 时当你树洞。输赢随缘，开心最重要。',
    likes: 12800, fans: 3400,
    services: [
      { id: 's1', name: '王者 · 娱乐连麦', desc: '五排整活 / 边打边聊，赢不赢都开心', price: 26, unit: '小时', zone: 'fun' },
      { id: 's2', name: '王者 · 排位陪伴', desc: '想玩排位也有人陪，逆风不骂你', price: 36, unit: '小时', zone: 'rank' },
      { id: 's3', name: '原神 · 大世界漫游', desc: '锄地 / 拍照 / 做委托，陪你清世界', price: 28, unit: '小时', zone: 'fun' },
      { id: 's4', name: '纯陪伴 · 连麦唠嗑', desc: '不打游戏也行，听你讲今天的故事', price: 22, unit: '小时', zone: 'chill' }
    ],
    reviews: [
      { id: 'r1', user: '小K', avatar: '🐼', avatarBg: '#F1E6F4', rating: 5, game: '王者荣耀', time: now - 2 * D, content: '输了也一直给我打气，声音太好听了，输了不亏！' },
      { id: 'r2', user: '路过的鱼', avatar: '🐟', avatarBg: '#E4EBF7', rating: 5, game: '原神', time: now - 5 * D, content: '陪我锄了一晚上地，还帮我想好了下版本抽卡计划。' }
    ]
  },
  {
    id: 'c2', name: '阿柚', avatar: '🍊', avatarBg: '#FAE9DA',
    gender: '女', age: 24, city: '北京', voice: '温和耐心', mbti: 'INTJ', vibe: '安静可靠',
    tags: ['心态稳', '不催不卷', '会讲思路', '安静陪伴'], title: '陪你慢慢打的姐姐',
    rating: 4.8, orderCount: 860, price: 36, unit: '小时', online: true,
    games: ['王者荣耀', '第五人格'], zoneCovers: ['rank', 'fun'],
    intro: '玩了七年，但现在打游戏只为放松。不评价你的操作，不催你练英雄：赢了一起开心，输了陪你聊聊天。',
    likes: 9800, fans: 2600,
    services: [
      { id: 's1', name: '王者 · 轻松排位', desc: '赢了开心，逆风也能聊着天打完', price: 40, unit: '小时', zone: 'rank' },
      { id: 's2', name: '第五人格 · 一起跑图', desc: '陪你玩想玩的角色，不指挥不安排', price: 38, unit: '小时', zone: 'rank' },
      { id: 's3', name: '赛后闲聊 · 慢慢讲', desc: '不教学不复盘，只当帮你理思路的朋友', price: 30, unit: '小时', zone: 'fun' }
    ],
    reviews: [
      { id: 'r1', user: '阿七', avatar: '🐯', avatarBg: '#E4EBF7', rating: 5, game: '王者荣耀', time: now - 1 * D, content: '连输三把我都不想打了，她陪我聊着天又打了一把，全程没有一句重话。' }
    ]
  },
  {
    id: 'c3', name: '孤影随行', avatar: '🐺', avatarBg: '#E7E0F7',
    gender: '女', age: 26, city: '成都', voice: '安静温柔', mbti: 'ISTP', vibe: '寡言但靠谱',
    tags: ['听得懂人话', '会照顾萌新', '不装不演', '不催进度'], title: '安静的老玩家',
    rating: 4.7, orderCount: 640, price: 25, unit: '小时', online: false,
    games: ['王者荣耀', '第五人格'], zoneCovers: ['rank', 'fun'],
    intro: '话不多，但每一句都在照顾你：萌新不会的慢慢教，想玩的玩法陪着来，情绪价值管够。',
    likes: 6200, fans: 1800,
    services: [
      { id: 's1', name: '第五人格 · 四排陪伴', desc: '一起修机、一起溜鬼，卡住了陪你慢慢来', price: 35, unit: '小时', zone: 'rank' },
      { id: 's2', name: '王者 · 一起开黑', desc: '补位什么都能玩，陪你浪到底', price: 25, unit: '小时', zone: 'fun' }
    ],
    reviews: [
      { id: 'r1', user: '菜菜', avatar: '🐰', avatarBg: '#F1E6F4', rating: 5, game: '第五人格', time: now - 3 * D, content: '不会修机她真的一点一点教，还会帮我挡监管者，安全感拉满。' }
    ]
  },
  {
    id: 'c4', name: '柠檬不酸', avatar: '🍋', avatarBg: '#E4EBF7',
    gender: '女', age: 20, city: '广州', voice: '清甜慢热', mbti: 'INFP', vibe: '温柔树洞',
    tags: ['倾听者', '慢热但暖', '深夜档', '共情力强'], title: '深夜树洞',
    rating: 4.9, orderCount: 1540, price: 24, unit: '小时', online: true,
    games: ['原神', '光·遇', '崩坏：星穹铁道'], zoneCovers: ['fun', 'chill'],
    intro: '比起游戏，更擅长陪你聊心事。开心的事陪你笑，难过的事接着你，想安静时也可以只挂着麦。',
    likes: 15200, fans: 4200,
    services: [
      { id: 's1', name: '原神 · 陪你锄大地', desc: '逛世界 / 聊天 / 顺手帮你拿宝箱', price: 28, unit: '小时', zone: 'fun' },
      { id: 's2', name: '光遇 · 跑图同行', desc: '点亮蜡烛的路，陪你慢慢走', price: 30, unit: '小时', zone: 'fun' },
      { id: 's3', name: '深夜树洞 · 纯陪伴', desc: '只聊天不打游戏，听你讲心里话', price: 22, unit: '小时', zone: 'chill' }
    ],
    reviews: [
      { id: 'r1', user: '失眠患者', avatar: '🌛', avatarBg: '#F1E6F4', rating: 5, game: '原神', time: now - 10 * H, content: '三点睡不着找她，真的陪我聊到四点，听我把工作全吐槽完了。' }
    ]
  },
  {
    id: 'c5', name: '林晚晚', avatar: '🐰', avatarBg: '#F7E4EC',
    gender: '女', age: 22, city: '杭州', voice: '温柔清澈', mbti: 'ISFJ', vibe: '二次元同好',
    tags: ['二次元浓度高', '剧情党', '声控', '会接梗'], title: '铁血开拓者',
    rating: 4.8, orderCount: 720, price: 24, unit: '小时', online: true,
    games: ['崩坏：星穹铁道', '光·遇'], zoneCovers: ['fun', 'chill'],
    intro: '从星穹列车到光遇，二次元浓度随时在线：陪你嗑角色、过剧情、聊抽卡玄学，接得上你每一个梗。',
    likes: 8100, fans: 2300,
    services: [
      { id: 's1', name: '星铁 · 开荒同行', desc: '模拟宇宙 / 周本 / 刷遗器搭子', price: 26, unit: '小时', zone: 'fun' },
      { id: 's2', name: '剧情同好唠嗑', desc: '一起当剧情党，边玩边给你讲解', price: 22, unit: '小时', zone: 'chill' },
      { id: 's3', name: '光遇 · 烛火结伴', desc: '跑图 / 拍照 / 一起送烛火', price: 24, unit: '小时', zone: 'fun' }
    ],
    reviews: [
      { id: 'r1', user: '开拓者', avatar: '🌟', avatarBg: '#F7E4EC', rating: 5, game: '崩坏：星穹铁道', time: now - 6 * H, content: '陪我把匹诺康尼剧情又过了一遍，像在看番一样快乐。' }
    ]
  },
  {
    id: 'c6', name: '云端漫步', avatar: '☁️', avatarBg: '#F7E4EC',
    gender: '女', age: 23, city: '深圳', voice: '治愈电台音', mbti: 'ENFJ', vibe: '深夜电台',
    tags: ['哄睡安眠', '声音治愈', '凌晨在线', '讲故事'], title: '夜间电台常驻',
    rating: 4.9, orderCount: 2100, price: 26, unit: '小时', online: true,
    games: ['光·遇', '蛋仔派对'], zoneCovers: ['fun', 'chill'],
    intro: '深夜档常驻：睡不着就来找我。可以一起跑图看星星，也可以听我读故事哄你入睡。',
    likes: 18700, fans: 6300,
    services: [
      { id: 's1', name: '光遇 · 跑图看星星', desc: '带你去看每个地图的夜景', price: 26, unit: '小时', zone: 'fun' },
      { id: 's2', name: '哄睡电台', desc: '23:00 后专属，读故事 / 轻语哄睡', price: 32, unit: '小时', zone: 'chill' },
      { id: 's3', name: '蛋仔 · 闯关搭子', desc: '陪你跳跳跳，卡关了就拉你一把', price: 22, unit: '小时', zone: 'fun' }
    ],
    reviews: [
      { id: 'r1', user: '夜猫子', avatar: '🌙', avatarBg: '#E8EDF2', rating: 5, game: '光·遇', time: now - 10 * H, content: '听着她的声音真的睡着了，第二天醒来发现麦还挂着。' }
    ]
  },
  {
    id: 'c7', name: '白夜', avatar: '🌙', avatarBg: '#F1E6F4',
    gender: '女', age: 25, city: '南京', voice: '冷静温柔', mbti: 'INFJ', vibe: '冷静的灯',
    tags: ['情绪稳定', '会哄人', '声音有安全感', '不评判'], title: '情绪稳定的姐姐',
    rating: 4.8, orderCount: 980, price: 34, unit: '小时', online: true,
    games: ['第五人格', '王者荣耀'], zoneCovers: ['rank', 'fun', 'chill'],
    intro: '最会「接住情绪」的陪玩：输了会先安慰你，再慢慢帮你把问题理清。输赢都会有结果，但你永远被照顾。',
    likes: 9400, fans: 3100,
    services: [
      { id: 's1', name: '第五人格 · 一起排位', desc: '溜鬼支援两不误，输赢都不让你难受', price: 38, unit: '小时', zone: 'rank' },
      { id: 's2', name: '王者 · 陪你打两把', desc: '中辅野都能补，陪你稳稳打', price: 36, unit: '小时', zone: 'rank' },
      { id: 's3', name: '陪你乱斗 · 边打边哄', desc: '心态崩了？来把娱乐局缓一缓', price: 24, unit: '小时', zone: 'fun' }
    ],
    reviews: [
      { id: 'r1', user: '无名', avatar: '👻', avatarBg: '#F7E4EC', rating: 5, game: '第五人格', time: now - 4 * D, content: '五连败心态炸了，她陪我打了两把匹配，全程没有一句重话，还把我哄笑了。' }
    ]
  },
  {
    id: 'c8', name: '糖糖', avatar: '🍬', avatarBg: '#E4EBF7',
    gender: '女', age: 19, city: '武汉', voice: '元气少女', mbti: 'ESFP', vibe: '快乐多巴胺',
    tags: ['开心果', '接梗王', '会拍照', '嘴甜'], title: '庄园开心果',
    rating: 5.0, orderCount: 460, price: 22, unit: '小时', online: true,
    games: ['第五人格', '蛋仔派对', '原神'], zoneCovers: ['fun', 'chill'],
    intro: '快乐是会被传染的！她能把平平无奇的一局玩成搞笑综艺，最适合需要补充多巴胺的你。',
    likes: 5600, fans: 1400,
    services: [
      { id: 's1', name: '第五人格 · 欢乐匹配', desc: '一起当监管者搞事情 / 双排整活', price: 24, unit: '小时', zone: 'fun' },
      { id: 's2', name: '蛋仔 · 跑酷大笑话', desc: '边闯关边讲冷笑话，卡关也快乐', price: 22, unit: '小时', zone: 'fun' },
      { id: 's3', name: '原神 · 拍照打卡贴贴', desc: '带你找拍照点，帮你的角色出图', price: 26, unit: '小时', zone: 'chill' }
    ],
    reviews: [
      { id: 'r1', user: '糖分', avatar: '🍭', avatarBg: '#F7E4EC', rating: 5, game: '蛋仔派对', time: now - 8 * H, content: '笑到肚子疼，她真的自带综艺感。' }
    ]
  },
  {
    id: 'c9', name: '小满', avatar: '🌾', avatarBg: '#F7E4EC',
    gender: '女', age: 23, city: '成都', voice: '轻软慢语', mbti: 'ISFP', vibe: '温柔艺术家',
    tags: ['慢热但真诚', '不催进度', '会画画', '喜欢安静'], title: '农场里的树洞',
    rating: 4.8, orderCount: 96, price: 20, unit: '小时', online: true,
    games: ['星露谷物语', '动物森友会'], zoneCovers: ['fun', 'chill'],
    casual: true, needs: ['stroll', 'chill'],
    intro: '不是职业陪玩，只是个喜欢慢慢过日子的普通玩家。你可以什么都不做，我们就一起发会儿呆。',
    likes: 2300, fans: 640,
    services: [
      { id: 's1', name: '星露谷 · 一起种田', desc: '浇水钓鱼看日落，边聊边经营', price: 20, unit: '小时', zone: 'fun', type: 'stroll' },
      { id: 's2', name: '动森 · 串门逛岛', desc: '互相串门捡贝壳，看一场流星雨', price: 22, unit: '小时', zone: 'fun', type: 'stroll' },
      { id: 's3', name: '纯陪伴 · 什么都不做', desc: '挂着麦各玩各的，想说话就说', price: 18, unit: '小时', zone: 'chill', type: 'chill' }
    ],
    reviews: [
      { id: 'r1', user: '小麦', avatar: '🐤', avatarBg: '#E4EBF7', rating: 5, game: '星露谷物语', time: now - 16 * H, content: '她全程没有催过我一次，像和一个老朋友在乡下过周末。' }
    ]
  },
  {
    id: 'c10', name: '阿萤', avatar: '🐧', avatarBg: '#E4EBF7',
    gender: '女', age: 20, city: '长沙', voice: '软糯清透', mbti: 'INFP', vibe: '温柔树洞',
    tags: ['乙女浓度高', '考据党', '会接梗', '深夜档'], title: '深夜唠嗑搭子',
    rating: 4.9, orderCount: 210, price: 22, unit: '小时', online: true,
    games: ['明日方舟', '恋与深空'], zoneCovers: ['fun', 'chill'],
    needs: ['story', 'tree', 'sleep'],
    intro: '喜欢把设定讲成睡前故事，也喜欢听你讲今天的小事。你不需要很懂，只要想聊就够了。',
    likes: 4300, fans: 1250,
    services: [
      { id: 's1', name: '舟游 · 一起抄作业', desc: '低配攻略带过，不嫌你练度低', price: 22, unit: '小时', zone: 'fun', type: 'stroll' },
      { id: 's2', name: '乙女同好 · 剧情唠嗑', desc: '一起嗑剧情，把心动讲给懂的人听', price: 24, unit: '小时', zone: 'chill', type: 'story' },
      { id: 's3', name: '深夜树洞 · 轻声陪聊', desc: '睡不着就来，我慢慢听你说', price: 26, unit: '小时', zone: 'chill', type: 'sleep' }
    ],
    reviews: [
      { id: 'r1', user: '博士', avatar: '🦆', avatarBg: '#F1E6F4', rating: 5, game: '明日方舟', time: now - 30 * H, content: '讲前文明讲得像说书，我一个菜鸟都听入迷了。' }
    ]
  },
  {
    id: 'c11', name: '芋圆', avatar: '🧋', avatarBg: '#F1E6F4',
    gender: '女', age: 19, city: '厦门', voice: '元气软妹', mbti: 'ESFP', vibe: '山野小太阳',
    tags: ['治愈经营狂热', '会盖房子', '笑点低', '不卷'], title: '桃源种田搭子',
    rating: 4.7, orderCount: 68, price: 18, unit: '小时', online: false,
    games: ['桃源深处有人家', '我的世界'], zoneCovers: ['fun', 'chill'],
    casual: true, needs: ['stroll', 'party', 'chill'],
    intro: '刚来她岛不久的普通玩家～最擅长盖歪歪扭扭的小房子和讲冷笑话，愿意陪你从零开始。',
    likes: 980, fans: 260,
    services: [
      { id: 's1', name: '桃源 · 一起经营', desc: '种田做菜布置家园，慢慢来', price: 18, unit: '小时', zone: 'fun', type: 'stroll' },
      { id: 's2', name: 'MC · 联机盖房子', desc: '挖矿盖房打怪，盖歪了也算风格', price: 20, unit: '小时', zone: 'fun', type: 'party' },
      { id: 's3', name: '摸鱼闲聊局', desc: '各玩各的也行，想说话随时说', price: 16, unit: '小时', zone: 'chill', type: 'chill' }
    ],
    reviews: []
  }
]

/* ============ 手记（陪玩师服务手记） ============ */
export const JOURNALS = [
  { id: 'j1', game: '第五人格', companionId: 'c7', author: USERS[6], time: now - 4 * H, likes: 326,
    title: '今晚遇到一个悄悄红眼眶的姐妹',
    content: '连着几局不顺，她在结束后一言不发。我没急着开下一把，陪她去逛了逛风景，听她讲白天的糟心事。陪伴的意义或许从来不是赢——是有人愿意听。',
    tags: ['温柔陪伴', '情绪疏导'] },
  { id: 'j2', game: '原神', companionId: 'c4', author: USERS[3], time: now - 7 * H, likes: 289,
    title: '陪萌新时被一句谢谢治愈了',
    content: '陪一个刚玩不久的姐妹逛璃月，她全程哇哇叫“原来这里能飞”。结束的时候她说：谢谢你啊，今晚是这周最开心的一晚。我也开心。',
    tags: ['萌新守护', '暖心瞬间'] },
  { id: 'j3', game: '光·遇', companionId: 'c6', author: USERS[5], time: now - 12 * H, likes: 410,
    title: '凌晨一点，遇见蹲在雨林的小黑',
    content: '雨林终点有人一直在淋雨发呆，我举着伞过去陪她蹲着。后来她说今天失恋了。天亮前她点了蜡烛牵上我，我们跑完了一整张图。',
    tags: ['深夜陪伴', '治愈时刻'] },
  { id: 'j4', game: '崩坏：星穹铁道', companionId: 'c5', author: USERS[4], time: now - 20 * H, likes: 198,
    title: '陪一个失业的开拓者过剧情',
    content: '她开着语音一句不说，我一句一句地给她讲贝洛伯格的剧情。过了三个小时后她说：感觉像有人陪我把难熬的日子也过成了一段剧情。',
    tags: ['剧情同好', '无声陪伴'] },
  { id: 'j5', game: '王者荣耀', companionId: 'c1', author: USERS[0], time: now - 26 * H, likes: 233,
    title: '她说今天被队友骂哭了',
    content: '一进语音就听见她在哭，原来是逆风被队友甩锅。我直接关了游戏音效，陪她打了三把娱乐，用最离谱的阵容笑到岔气。输了没关系，赢回心情就行。',
    tags: ['被骂安慰', '情绪急救'] },
  { id: 'j6', game: '蛋仔派对', companionId: 'c8', author: USERS[7], time: now - 30 * H, likes: 167,
    title: '捡到一只挂在悬崖边的小熊',
    content: '她卡在悬崖上十分钟了死活不肯松手，说要自己跳下去才有成就感。我就坐在旁边给她喊“加油”，她跳了三十次终于过了。这种快乐只有蛋仔懂。',
    tags: ['快乐日常', '搞笑瞬间'] },
  { id: 'j7', game: '第五人格', companionId: 'c3', author: USERS[2], time: now - 2 * D, likes: 275,
    title: '连着几局不顺后，她问我为什么还愿意陪她玩',
    content: '我说因为认识你那天你说过一句话让我很开心。有些陪伴求的不是结果，是“今天有个人在”，那就值得继续。',
    tags: ['温柔陪伴', '陪伴的意义'] },
  { id: 'j8', game: '光·遇', companionId: 'c4', author: USERS[3], time: now - 3 * D, likes: 352,
    title: '在禁阁塔顶听她说考研的压力',
    content: '她不想跑图，只想去禁阁塔顶坐着。我们坐在那里看了半小时云海，她说了很多很多。能当一座有人陪的塔，很荣幸。',
    tags: ['深夜树洞', '考研加油'] }
]

/* ============ 社区笔记流 ============ */
export const NOTES = [
  {
    id: 'n1', type: 'note', ratio: 1.2,
    title: '记录今天被治愈的瞬间：原神里有人等我上线',
    content: '出差回来打开原神，发现列表里有人留言“回来啦，我带你去新地图玩”。明明只是游戏，却像有人在等我回家。\n有人在游戏里等你，真的会想哭。',
    covers: ['linear-gradient(135deg,#6E8BFF,#8ED1FF)', 'linear-gradient(135deg,#A78BFA,#6E8BFF)'],
    game: '原神', tags: ['暖心瞬间', '大世界'], likes: 328, collects: 96, views: 12030,
    author: USERS[6], createdAt: now - 1 * H,
    commentList: [
      { id: 'cm1', user: '小K', avatar: '🐼', avatarBg: '#F1E6F4', content: '被等着的感觉真的很好', time: now - 40 * 60 * 1000, likes: 12 },
      { id: 'cm2', user: '菜菜', avatar: '🐰', avatarBg: '#F1E6F4', content: '我也是靠这个撑过加班的', time: now - 20 * 60 * 1000, likes: 5 }
    ]
  },
  {
    id: 'n2', type: 'service', ratio: 1.0, companionId: 'c6',
    title: '【深夜哄睡】睡不着的话，来听我读故事吧',
    content: '夜间电台常驻，声音治愈系。\n可以一起跑光遇看星星，也可以什么都不做，听我读一段睡前故事。\n23:00 后在线，失眠的你随时来找我。',
    covers: ['linear-gradient(135deg,#A78BFA,#F9A8D4)', 'linear-gradient(135deg,#F9A8D4,#FDE68A)'],
    game: '光·遇', tags: ['哄睡', '深夜陪伴'], likes: 892, collects: 342, views: 45210,
    author: USERS[5], createdAt: now - 3 * H,
    commentList: [
      { id: 'cm1', user: '夜猫子', avatar: '🌙', avatarBg: '#E8EDF2', content: '昨晚听着睡着了，很治愈', time: now - 2 * H, likes: 33 }
    ]
  },
  {
    id: 'n3', type: 'note', ratio: 0.85,
    title: '光遇新手避坑：这 12 件事早点知道就好了',
    content: '1. 蜡烛别乱花，先换矮人\n2. 每天和好友互心不亏\n3. 雨林淋雨会掉翼，但有人撑伞就不用怕\n4. 献祭后别急着走，去重生路看风景\n5. 找不到先祖就看攻略\n6. 真正治愈的是陪你跑图的人\n\n祝你在云野遇到温柔的旅人～',
    covers: ['linear-gradient(135deg,#57B6E6,#9ADCF0)'],
    game: '光·遇', tags: ['萌新攻略', '治愈'], likes: 2140, collects: 1560, views: 98210,
    author: USERS[3], createdAt: now - 20 * H,
    commentList: [
      { id: 'cm1', user: '阿七', avatar: '🐯', avatarBg: '#E4EBF7', content: '第 6 条才是重点哈哈哈', time: now - 18 * H, likes: 88 }
    ]
  },
  {
    id: 'n4', type: 'note', ratio: 1.35,
    title: '崩铁剧情后劲太大了，我需要一个搭子一起哭',
    content: '匹诺康尼的剧情过完之后坐在星穹列车上发了好久的呆。\n有人愿意陪我重新过一遍剧情吗？我准备了好吃的和纸巾。',
    covers: ['linear-gradient(135deg,#8A7BFF,#B7A6FF)', 'linear-gradient(135deg,#F472B6,#B7A6FF)'],
    game: '崩坏：星穹铁道', tags: ['剧情党', '求搭子'], likes: 1560, collects: 980, views: 66210,
    author: USERS[4], createdAt: now - 26 * H,
    commentList: []
  },
  {
    id: 'n5', type: 'service', ratio: 1.1, companionId: 'c4',
    title: '原神陪玩 | 不打深渊也可以，只想陪你说说话',
    content: '很多人找我并不是为了打本，只是想找个人说说话。\n可以陪你锄地逛世界，也可以听你讲最近的生活。\n你不需要很会玩，我接住你就好。',
    covers: ['linear-gradient(135deg,#FBBF24,#FB923C)', 'linear-gradient(135deg,#FDE68A,#F9A8D4)'],
    game: '原神', tags: ['纯陪伴', '树洞'], likes: 640, collects: 210, views: 32100,
    author: USERS[3], createdAt: now - 30 * H,
    commentList: []
  },
  {
    id: 'n6', type: 'note', ratio: 0.9,
    title: '第五人格玩累了，其实可以不打排位的',
    content: '今晚的第五人格，打三把匹配遇到了很好的队友，我们赛后互相加油，然后一起加了好友。\n原来这个游戏，也可以不打排位就很快乐。',
    covers: ['linear-gradient(135deg,#9B6CE0,#C49BFF)'],
    game: '第五人格', tags: ['深夜emo', '暖心瞬间'], likes: 4210, collects: 320, views: 88210,
    author: USERS[6], createdAt: now - 8 * H,
    commentList: [
      { id: 'cm1', user: '软糖布丁', avatar: '🍮', avatarBg: '#E7E0F7', content: '我现在只玩匹配了，快乐翻倍', time: now - 7 * H, likes: 66 }
    ]
  },
  {
    id: 'n7', type: 'note', ratio: 1.2,
    title: '蛋仔派对：心情不好的时候就去跑酷',
    content: '试过了，亲测有效。\n当你从第一百次摔下去的地方成功跳过去的时候，那一瞬间真的什么都好了。\n如果有个人在旁边给你喊加油，效果翻倍。',
    covers: ['linear-gradient(135deg,#F58FC0,#FFC3DC)', 'linear-gradient(135deg,#FDE68A,#F58FC0)'],
    game: '蛋仔派对', tags: ['治愈攻略', '开心日常'], likes: 1120, collects: 760, views: 43210,
    author: USERS[7], createdAt: now - 2 * D,
    commentList: []
  },
  {
    id: 'n8', type: 'note', ratio: 1.0,
    title: '王者荣耀：输了别怕，我陪你打到赢为止',
    content: '朋友说今晚连着几局都不顺，想卸载游戏了，我说别急，我陪你。\n后来我们用娱乐模式笑了一晚上，第二天她告诉我心情好多了。\n游戏是用来开心的，不是用来折磨自己的。',
    covers: ['linear-gradient(135deg,#B08CFF,#D9B8FF)', 'linear-gradient(135deg,#A78BFA,#6EE7E0)'],
    game: '王者荣耀', tags: ['心态疏导', '暖心'], likes: 890, collects: 540, views: 38900,
    author: USERS[0], createdAt: now - 3 * D,
    commentList: []
  },
  {
    id: 'n9', type: 'note', ratio: 0.85,
    title: '星露谷第 3 年：我的农场终于有了风铃和猫',
    content: '今天终于把院子铺完了，风一吹风铃叮叮响。\n猫趴在门口，鸡在栅栏里踱步，我什么也没干，就站那儿看了十分钟。\n原来慢一点的生活，真的会被治好一点点。',
    covers: ['linear-gradient(135deg,#7BC96F,#C6E9A8)', 'linear-gradient(135deg,#9FD8C0,#E4F5EC)'],
    game: '星露谷物语', tags: ['治愈瞬间', '小众游戏', '日常分享'], likes: 1560, collects: 720, views: 52300,
    author: USERS[6], createdAt: now - 5 * H,
    commentList: [
      { id: 'cm1', user: '小麦', avatar: '🐤', avatarBg: '#E4EBF7', content: '风铃那段我也看愣了', time: now - 3 * H, likes: 41 }
    ]
  },
  {
    id: 'n10', type: 'note', ratio: 1.0,
    title: '动森小岛：给每个来过的朋友都留了一把椅子',
    content: '朋友说岛上太空，我就在海边摆了一排椅子。\n谁来了都可以坐一会儿，看会儿海，不说话也行。\n如果你今天很累，我的岛一直开着。',
    covers: ['linear-gradient(135deg,#5FC9A8,#B8F2E0)'],
    game: '动物森友会', tags: ['日常分享', '治愈瞬间'], likes: 1120, collects: 460, views: 32100,
    author: USERS[1], createdAt: now - 9 * H,
    commentList: []
  }
]

/* ============ 会话 / 订单 ============ */
/** 陪伴感话术：降级未读压力，把「你还没回」换成「她给你留了句话」 */
export const WARM_LINES = [
  '她给你留了一句话，不急，慢慢看',
  '有人在等你，也允许你现在不回',
  '她说，你什么时候方便都可以',
  '给你留了盏灯，你回来就好',
  '没有催你的意思，只是想说声晚安'
]

export const CONVERSATIONS = [
  {
    id: 'cv1', userId: 'c1', name: '星野酱', avatar: '🐱', avatarBg: '#F1E6F4',
    online: true, unread: 2, kind: 'chat',
    messages: [
      { id: 'm1', from: 'other', type: 'text', content: '嗨～看到你下单的陪伴啦，今晚想玩什么呀', time: now - 50 * 60 * 1000 },
      { id: 'm2', from: 'me', type: 'text', content: '今晚心情不太好，想找人聊聊天', time: now - 48 * 60 * 1000 },
      { id: 'm3', from: 'other', type: 'text', content: '那我们来开一把娱乐局吧，输了算我的，开心算你的～', time: now - 46 * 60 * 1000 },
      { id: 'm4', from: 'other', type: 'text', content: '对了，今天发生什么不开心的事了吗？', time: now - 5 * 60 * 1000 }
    ]
  },
  {
    id: 'cv2', userId: 'c6', name: '云端漫步', avatar: '☁️', avatarBg: '#F7E4EC',
    online: true, unread: 0, kind: 'chat',
    messages: [
      { id: 'm1', from: 'me', type: 'text', content: '在吗，睡不着想听你讲故事', time: now - 26 * H },
      { id: 'm2', from: 'other', type: 'text', content: '在呢，躺好了吗？给你读一段晚安故事', time: now - 25 * H }
    ]
  },
  {
    id: 'cv3', userId: 'c4', name: '柠檬不酸', avatar: '🍋', avatarBg: '#E4EBF7',
    online: true, unread: 1, kind: 'chat',
    messages: [
      { id: 'm1', from: 'other', type: 'text', content: '今天过得怎么样？有心事可以跟我说哦', time: now - 3 * H },
      { id: 'm2', from: 'me', type: 'text', content: '工作有点烦，想找人说说', time: now - 3 * H + 60000 },
      { id: 'm3', from: 'other', type: 'text', content: '来，我泡好茶了，慢慢讲给我听', time: now - 2 * H }
    ]
  },
  {
    // 订单专属会话：围绕某笔订单建立，顶部固定展示订单卡片
    id: 'cv4', userId: 'c7', name: '白夜', avatar: '🌙', avatarBg: '#F1E6F4',
    online: true, unread: 1, kind: 'order',
    orderId: 'o3', orderNo: 'PW20260831003',
    serviceName: '第五人格 · 一起排位', game: '第五人格',
    messages: [
      { id: 'm1', from: 'other', type: 'system', content: '已为你和白夜建立订单专属会话，陪玩过程与交付都在这里完成', time: now - 11 * H },
      { id: 'm2', from: 'other', type: 'text', content: '嗨，我看到你的订单啦～想约今晚还是明天？', time: now - 11 * H + 120000 },
      { id: 'm3', from: 'me', type: 'text', content: '今晚吧，八点可以吗', time: now - 10 * H },
      { id: 'm4', from: 'other', type: 'text', content: '可以的，那我八点上线等你。输了也没关系，我们把心情放第一', time: now - 2 * H }
    ]
  }
]

export const ORDERS = [
  {
    id: 'o1', orderNo: 'PW20260901001', companionId: 'c6', companionName: '云端漫步',
    avatar: '☁️', avatarBg: '#F7E4EC',
    game: '光·遇', serviceName: '哄睡电台', hours: 1, price: 32, total: 32,
    status: 'serving', createdAt: now - 2 * H, remark: '今晚想听睡前故事',
    paidBy: 'coin'
  },
  {
    id: 'o2', orderNo: 'PW20260901002', companionId: 'c4', companionName: '柠檬不酸',
    avatar: '🍋', avatarBg: '#E4EBF7',
    game: '原神', serviceName: '陪你锄大地', hours: 2, price: 28, total: 56,
    status: 'done', createdAt: now - 2 * D, remark: '顺便聊聊最近烦心事',
    paidBy: 'coin'
  },
  {
    id: 'o3', orderNo: 'PW20260831003', companionId: 'c7', companionName: '白夜',
    avatar: '🌙', avatarBg: '#F1E6F4',
    game: '第五人格', serviceName: '一起排位', hours: 2, price: 38, total: 76,
    status: 'pending', createdAt: now - 10 * H, remark: '想上四阶，输了也请别凶我',
    paidBy: 'coin'
  },
  {
    id: 'o4', orderNo: 'PW20260825004', companionId: 'c1', companionName: '星野酱',
    avatar: '🐱', avatarBg: '#F1E6F4',
    game: '王者荣耀', serviceName: '娱乐连麦', hours: 2, price: 26, total: 52,
    status: 'canceled', createdAt: now - 6 * D, remark: '临时有事改天约',
    paidBy: 'coin'
  }
]

/* ============ 货币与充值 ============ */

/**
 * 汇率：1 元 = 10 金币
 * 服务标价以「元 / 小时」计，点单时按此折算成金币，
 * 保证「点单页看到的 ¥20」和「确认页扣的 200 金币」是同一件事
 */
export const COIN_RATE = 10

/** 两种货币的定义 + 图标（页面 logo 用同一套，不出现裸露的数字） */
export const CURRENCY_META = {
  coin: {
    key: 'coin', name: '金币', icon: '🪙',
    bg: 'linear-gradient(135deg,#F7D08A,#EFB267)',
    desc: '用来约一段陪伴，1 元 = 10 金币',
    unit: '金币'
  },
  diamond: {
    key: 'diamond', name: '星贝', icon: '🐚',
    bg: 'linear-gradient(135deg,#C8D9FF,#A9B8F5)',
    desc: '充值赠送的心意贝，1 星贝 = 1 金币，余额不足时自动帮你补上',
    unit: '星贝'
  }
}

/** 充值档位：coin 基础金币 / bonus 赠送金币 / diamond 赠送星贝 / price 人民币 */
export const RECHARGE_PACKS = [
  { id: 'p1', coin: 60, price: 6, bonus: 0, diamond: 0, hot: false, tag: '先试试' },
  { id: 'p2', coin: 300, price: 30, bonus: 30, diamond: 3, hot: false, tag: '' },
  { id: 'p3', coin: 980, price: 98, bonus: 120, diamond: 12, hot: true, tag: '最常选' },
  { id: 'p4', coin: 1980, price: 198, bonus: 320, diamond: 30, hot: false, tag: '' },
  { id: 'p5', coin: 6480, price: 648, bonus: 1280, diamond: 120, hot: false, tag: '' }
]

/** 支付方式（演示用，不接真实支付） */
export const PAY_METHODS = [
  { key: 'wechat', name: '微信支付', icon: '💚', desc: '常用' },
  { key: 'alipay', name: '支付宝', icon: '💙', desc: '' },
  { key: 'friend', name: '找朋友代付', icon: '🧸', desc: '让她帮你付' }
]

/** 元 → 金币 */
export function yuanToCoin(yuan) {
  return Math.round(yuan * COIN_RATE)
}

/** 金币 → 元（展示用） */
export function coinToYuan(coin) {
  return Math.round(coin / COIN_RATE * 100) / 100
}

export const TOPICS = ['找陪伴', '深夜倾诉', '二游日常', '手记分享', '治愈瞬间', '萌新求带', '暖心时刻', '求游戏搭子', '谷圈日常', '睡前故事', '日常分享', '同频瞬间', '小众游戏', '慢慢来就好']

/* ============ 人格 / 兴趣 ============ */
/** 16 型 MBTI */
export const MBTI = [
  { code: 'ISTJ', name: '严谨守护者', vibe: '可靠稳重' }, { code: 'ISFJ', name: '温暖照顾者', vibe: '默默付出' },
  { code: 'INFJ', name: '治愈咨询师', vibe: '深度共情' }, { code: 'INTJ', name: '冷静引路人', vibe: '外冷内暖' },
  { code: 'ISTP', name: '沉稳实干家', vibe: '少话多暖' }, { code: 'ISFP', name: '温柔艺术家', vibe: '细腻浪漫' },
  { code: 'INFP', name: '理想诗人', vibe: '温柔治愈' }, { code: 'INTP', name: '安静思想家', vibe: '呆萌有理' },
  { code: 'ESTP', name: '行动派玩伴', vibe: '直接热情' }, { code: 'ESFP', name: '快乐表演家', vibe: '热情似火' },
  { code: 'ENFP', name: '元气小太阳', vibe: '感染力强' }, { code: 'ENTP', name: '鬼点子发明家', vibe: '脑洞清奇' },
  { code: 'ESTJ', name: '可靠领航员', vibe: '说到做到' }, { code: 'ESFJ', name: '热心主人', vibe: '照顾周到' },
  { code: 'ENFJ', name: '暖心导师', vibe: '灯塔一样' }, { code: 'ENTJ', name: '温柔统帅', vibe: '有力量感' }
]

/** 自选性格标签 */
export const VIBE_TAGS = [
  '温柔治愈', '阳光元气', '安静倾听', '幽默沙雕', '沉稳可靠', '敏感共情', '活泼话痨', '慢热但暖',
  '高敏感体质', '深夜易 emo', '社恐但想被陪', '佛系不卷', '细节控', '爱撒娇', '独立但想被接住', '慢节奏玩家'
]

/** 兴趣标签（二次元 / 生活方式 / 小众爱好） */
export const INTEREST_TAGS = [
  '二次元', '追番', '乙女游戏', '抽卡收集', '同人创作', '声优控', '唱歌', '画画',
  '读书', '萌宠', '摄影', '手账', '剧本杀', '听歌', '追剧', '手工', '美食', '宅家',
  '小众单机', '像素游戏', '模拟经营', '塔罗', '香薰', '手冲咖啡', '徒步', '瑜伽',
  '猫咪', '修勾', '多肉植物', '古风', 'Lo裙', 'JK制服', '钢琴', '写字', '拼图', '陶艺', '露营'
]

/** 疗愈人格：更细分的自我描述标签（个人主页「疗愈人格」模块） */
export const HEALING_TAGS = [
  '需要被夸夸', '容易想太多', '睡前要听声音', '不想被催进度', '喜欢被安排', '讨厌被说教',
  '慢热但长情', '嘴笨但真诚', '爱分享日常', '深夜才放松', '独处充电型', '被骂会哭',
  '需要稳定回应', '喜欢仪式感', '容易共情到累', '想被记得小事'
]

/** 二次元/游戏圈额外喜好 */
export const EXTRA_FAVS = ['乙女游戏', 'V家', '手办', 'Cosplay', '逛漫展', '同人周边', '轻小说', '主机掌机']

/** 性格测试 8 题：每题对应一个 MBTI 维度倾向 */
export const PERSONA_QUESTIONS = [
  { q: '周末突然空出来了，你更想？', a: { t: '约朋友出去玩 / 开黑', w: 'E' }, b: { t: '自己宅家补番 / 休息', w: 'I' } },
  { q: '看新游戏/新番时，你更在意？', a: { t: '剧情和角色塑造', w: 'N' }, b: { t: '画面、玩法、手感', w: 'S' } },
  { q: '朋友向你倾诉烦恼时，你通常？', a: { t: '先安慰情绪，抱抱TA', w: 'F' }, b: { t: '帮TA分析怎么解决', w: 'T' } },
  { q: '玩游戏的你，更像哪种？', a: { t: '随缘玩，看心情选模式', w: 'P' }, b: { t: '喜欢有计划，先定目标', w: 'J' } },
  { q: '打游戏连跪之后，你会？', a: { t: '立刻拉人聊天/开把娱乐转移注意', w: 'E' }, b: { t: '默默下线，自己缓一缓', w: 'I' } },
  { q: '被安利一部作品，你先看什么？', a: { t: '深度长评/剧情分析（先懂再体验）', w: 'N' }, b: { t: '先自己直接上手体验', w: 'S' } },
  { q: '队友和你想法冲突时，你更希望？', a: { t: '和气沟通，大家都舒服最重要', w: 'F' }, b: { t: '就事论事，把道理讲清楚', w: 'T' } },
  { q: '出门旅行前，你会？', a: { t: '只订个大概，走到哪算哪', w: 'P' }, b: { t: '做详细攻略，排好每天行程', w: 'J' } }
]

/* ============ 陪伴需求类型（AI 匹配 + 点单页陪伴类型筛选） ============ */
export const COMPANION_NEEDS = [
  { key: 'stroll', name: '纯逛风景', icon: '🌿', desc: '不赶进度，只想有人一起看风景' },
  { key: 'story', name: '剧情唠嗑', icon: '💬', desc: '一起嗑剧情聊角色，当追番搭子' },
  { key: 'sleep', name: '深夜哄睡', icon: '🌙', desc: '睡不着的时候，有人轻声陪着' },
  { key: 'chill', name: '休闲摸鱼', icon: '🍿', desc: '挂着麦随便聊聊，怎么舒服怎么来' },
  { key: 'tree', name: '情绪树洞', icon: '🍵', desc: '想被听见，想把心事好好说完' },
  { key: 'rank', name: '轻松排位', icon: '🍀', desc: '想玩排位，但不想被指挥，输了也有人兜着' },
  { key: 'party', name: '派对整活', icon: '🎉', desc: '人多热闹，一起哈哈大笑' }
]

/* ============ 女性友好分级体系（她岛核心信任标识） ============
 * 与「技术高低 / 消费多少」完全无关，只衡量三件事：
 *   1) 是否完成女玩家身份认证（她岛仅开放女玩家与女陪玩）
 *   2) 是否长期遵守女性友好公约（不评判 / 不催促 / 不性缘打扰）
 *   3) 是否被姐妹们持续地「被接住、被尊重」
 */
export const FRIENDLY_LEVELS = [
  {
    id: 'fr1', name: '温柔友好', icon: '🌸', color: '#F9A8D4',
    grad: 'linear-gradient(135deg,#FBCFE8,#FCE7F3)', minScore: 0,
    desc: '已同意她岛女性友好公约，不评判、不催促',
    checks: ['已同意女性友好公约', '资料公开透明']
  },
  {
    id: 'fr2', name: '女生认证', icon: '🎀', color: '#A78BFA',
    grad: 'linear-gradient(135deg,#DDD6FE,#EDE9FE)', minScore: 62,
    desc: '已完成女玩家身份认证，只在女生之间同频',
    checks: ['女玩家身份认证', '女性友好公约', '无性缘向私信记录']
  },
  {
    id: 'fr3', name: '情绪安全守护', icon: '🛡️', color: '#8B5CF6',
    grad: 'linear-gradient(135deg,#C4B5FD,#E9D5FF)', minScore: 80,
    desc: '很会接住情绪，从不用输赢与说教给你压力',
    checks: ['好评高频出现「被接住」', '零投诉', '情绪安全承诺']
  },
  {
    id: 'fr4', name: '深度同频', icon: '🌙', color: '#FBBF24',
    grad: 'linear-gradient(135deg,#FDE68A,#FEF3C7)', minScore: 92,
    desc: '她岛深度友好伙伴，被很多姐妹长期信赖',
    checks: ['长期陪伴记录', '深度友好认证', '她岛官方推荐']
  }
]

/** 计算女性友好分级：分数只来自认证、公约与真实好评，不看技术/消费 */
export function friendlyOf(c) {
  const p = c || {}
  let s = 26
  if ((p.gender || '女') === '女') s += 24            // 女玩家认证（她岛唯一准入性别）
  if (p.girlVerified) s += 12                          // 已完成身份认证
  if (p.certified !== false) s += 6                    // 已通过陪玩认证
  if (p.pledge !== false) s += 8                       // 已签署女性友好公约
  if ((p.rating || 0) >= 4.8) s += 10
  if ((p.credit === undefined ? 100 : p.credit) >= 95) s += 8
  if ((p.orderCount || 0) >= 500) s += 6               // 长期陪伴，而非「厉害」
  s = Math.max(40, Math.min(99, Math.round(s)))
  let lv = FRIENDLY_LEVELS[0]
  FRIENDLY_LEVELS.forEach(function (l) { if (s >= l.minScore) lv = l })
  return { score: s, level: lv }
}

/* ============ 陪伴等级体系（温柔称号，替代竞技段位；衡量「被陪伴的时长」而非「多厉害」） ============ */
export const COMPANION_LEVELS = [
  {
    id: 'lv1', name: '初岛之光', icon: '🕊️', color: '#7FCDBB', grad: 'linear-gradient(135deg,#7FCDBB,#C7EFE5)',
    minHours: 0, minRating: 0, minCredit: 60,
    desc: '刚刚来到她岛的新朋友，愿意认真陪你',
    right: '可发布 1 个陪伴服务'
  },
  {
    id: 'lv2', name: '暖风同行', icon: '🌿', color: '#A5B4FC', grad: 'linear-gradient(135deg,#A5B4FC,#E0E7FF)',
    minHours: 20, minRating: 4.6, minCredit: 75,
    desc: '把每一次陪伴，都当成一段温柔的同路',
    right: '可发布 3 个陪伴服务'
  },
  {
    id: 'lv3', name: '玫瑰骑士', icon: '🌹', color: '#F9A8D4', grad: 'linear-gradient(135deg,#F9A8D4,#FCE7F3)',
    minHours: 60, minRating: 4.75, minCredit: 85,
    desc: '会护住你的情绪，也护住你的边界',
    right: '可发布 5 个陪伴服务 · 专属玫瑰标识'
  },
  {
    id: 'lv4', name: '月光守护', icon: '🛡️', color: '#A78BFA', grad: 'linear-gradient(135deg,#A78BFA,#EDE9FE)',
    minHours: 150, minRating: 4.85, minCredit: 92,
    desc: '深夜也亮着灯，让你知道有人醒着',
    right: '可发布 8 个陪伴服务 · 优先推荐'
  },
  {
    id: 'lv5', name: '她岛陪伴者', icon: '👑', color: '#FBBF24', grad: 'linear-gradient(135deg,#FBBF24,#FDE68A)',
    minHours: 300, minRating: 4.9, minCredit: 96,
    desc: '她岛最温柔的那一束光，被很多人记得',
    right: '全部权限 · 首页推荐位'
  }
]

/** 陪玩师擅长的陪伴需求（AI 匹配 / 广场筛选用） */
export const COMPANION_NEED_MAP = {
  c1: ['party', 'chill', 'rank'],
  c2: ['rank', 'tree'],
  c3: ['rank', 'chill'],
  c4: ['stroll', 'tree', 'sleep'],
  c5: ['story', 'stroll'],
  c6: ['sleep', 'stroll', 'party'],
  c7: ['rank', 'tree'],
  c8: ['party', 'stroll'],
  c9: ['stroll', 'chill'],
  c10: ['story', 'tree', 'sleep'],
  c11: ['stroll', 'party', 'chill']
}

/* ============ 虚拟形象：配饰挂件 ============ */
export const ACCESSORIES = [
  { id: 'a0', name: '无挂件', emoji: '', cost: 0 },
  { id: 'a1', name: '蝴蝶结', emoji: '🎀', cost: 0 },
  { id: 'a2', name: '小星星', emoji: '⭐', cost: 60 },
  { id: 'a3', name: '樱花', emoji: '🌸', cost: 120 },
  { id: 'a4', name: '月亮', emoji: '🌛', cost: 180 },
  { id: 'a5', name: '小皇冠', emoji: '👑', cost: 300 }
]

/* ============ 虚拟形象：简易捏脸素材 ============ */
export const FIGURE_PARTS = {
  faces: [
    { id: 'fc1', name: '软圆脸', emoji: '🐱' },
    { id: 'fc2', name: '小兔脸', emoji: '🐰' },
    { id: 'fc3', name: '小熊脸', emoji: '🐻' },
    { id: 'fc4', name: '小狐狸', emoji: '🦊' },
    { id: 'fc5', name: '小企鹅', emoji: '🐧' },
    { id: 'fc6', name: '小猫咪', emoji: '🐈' }
  ],
  hairs: [
    { id: 'hr0', name: '不戴', emoji: '' },
    { id: 'hr1', name: '蝴蝶结', emoji: '🎀' },
    { id: 'hr2', name: '小帽子', emoji: '🧢' },
    { id: 'hr3', name: '花朵', emoji: '🌼' },
    { id: 'hr4', name: '星星发夹', emoji: '🌟' },
    { id: 'hr5', name: '兔耳', emoji: '🐇' }
  ],
  exps: [
    { id: 'ep0', name: '不显示', emoji: '' },
    { id: 'ep1', name: '微笑', emoji: '😊' },
    { id: 'ep2', name: '害羞', emoji: '🥺' },
    { id: 'ep3', name: '开心', emoji: '✨' },
    { id: 'ep4', name: '困困', emoji: '💤' },
    { id: 'ep5', name: '心动', emoji: '💗' }
  ],
  clothes: [
    { id: 'cl1', name: '奶油白', bg: 'linear-gradient(135deg,#FFFFFF,#F1EAFE)' },
    { id: 'cl2', name: '香芋紫', bg: 'linear-gradient(135deg,#C4B5FD,#EDE9FE)' },
    { id: 'cl3', name: '蜜桃粉', bg: 'linear-gradient(135deg,#F9A8D4,#FCE7F3)' },
    { id: 'cl4', name: '天空蓝', bg: 'linear-gradient(135deg,#93C5FD,#E0F2FE)' },
    { id: 'cl5', name: '薄荷绿', bg: 'linear-gradient(135deg,#6EE7B7,#D1FAE5)' },
    { id: 'cl6', name: '月光黄', bg: 'linear-gradient(135deg,#FCD34D,#FEF9C3)' }
  ]
}

export const AVATAR_EMOJIS = ['🐱', '🦊', '🐼', '🐯', '🐰', '🐺', '🍋', '🍮', '⚔️', '☁️', '🌙', '🌟', '🔥', '🎮', '👾', '🦄', '🐧', '🐙']

export const AVATAR_FRAMES = [
  { id: 'f0', name: '无框', css: 'none', cost: 0 },
  { id: 'f1', name: '月辉', css: '0 0 0 4rpx #C4B5FD, 0 0 24rpx rgba(167,139,250,.55)', cost: 0 },
  { id: 'f2', name: '星雾', css: '0 0 0 4rpx #F9A8D4, 0 0 24rpx rgba(249,168,212,.55)', cost: 100 },
  { id: 'f3', name: '蜜桃', css: '0 0 0 4rpx #F472B6, 0 0 24rpx rgba(244,114,182,.55)', cost: 200 },
  { id: 'f4', name: '鎏金', css: '0 0 0 4rpx #FBBF24, 0 0 24rpx rgba(251,191,36,.55)', cost: 500 }
]

export const THEME_COLORS = [
  { id: 'purple', name: '梦幻紫', primary: '#8B5CF6', primary2: '#C4B5FD' },
  { id: 'lilac', name: '香芋白', primary: '#A78BFA', primary2: '#E9E4FF' },
  { id: 'pink', name: '蜜桃粉', primary: '#F472B6', primary2: '#FBCFE8' },
  { id: 'gold', name: '暖阳金', primary: '#FBBF24', primary2: '#FDE68A' }
]

export const TITLES = [
  { id: 't1', name: '初来乍到', desc: '欢迎来到她岛' },
  { id: 't2', name: '温柔倾听者', desc: '陪伴 10 小时' },
  { id: 't3', name: '深夜电台', desc: '凌晨 0 点后在线' },
  { id: 't4', name: '治愈星使', desc: '评分 4.9+' },
  { id: 't5', name: '岛屿元老', desc: '内测用户' }
]

export const AUTO_REPLIES = [
  '收到～今晚几点方便，我这边都 OK 哦 🙌',
  '哈哈哈哈你太可爱了',
  '好呀，那我们说定了！',
  '我先看一眼今晚的档期，马上回你～',
  '放心啦，陪你的时候我一定会专心陪你的',
  '要不要现在开一把放松一下？',
  '这个我懂，我慢慢跟你讲 👀',
  '嗯嗯，今天辛苦了，想聊聊就来'
]

/** 计算陪玩等级：累计服务时长 + 好评率 + 信誉分 */
export function levelOf(profile) {
  const p = profile || {}
  const hours = p.hours || 0
  const rating = p.rating || 5
  const credit = p.credit === undefined ? 100 : p.credit
  let lv = COMPANION_LEVELS[0]
  for (let i = 0; i < COMPANION_LEVELS.length; i++) {
    const l = COMPANION_LEVELS[i]
    if (hours >= l.minHours && rating >= l.minRating && credit >= l.minCredit) lv = l
  }
  return lv
}

/** 距离下一等级的进度（0-100） */
export function levelProgress(profile) {
  const p = profile || {}
  const cur = levelOf(p)
  const idx = COMPANION_LEVELS.indexOf(cur)
  const next = COMPANION_LEVELS[idx + 1]
  if (!next) return { percent: 100, next: null, cur: cur, tip: '你已经是她岛最温柔的那一束光 ✨' }
  const hours = p.hours || 0
  const span = Math.max(1, next.minHours - cur.minHours)
  const percent = Math.max(0, Math.min(100, Math.round(((hours - cur.minHours) / span) * 100)))
  const needHours = Math.max(0, next.minHours - hours)
  return {
    percent: percent,
    cur: cur,
    next: next,
    needHours: needHours,
    tip: '再陪伴 ' + needHours + ' 小时，就能成为「' + next.name + '」'
  }
}

/** 给陪玩师挂上等级信息、女性友好分级、陪伴需求与 V2 六维标签 */
export function decorateCompanion(c) {
  const hours = c.hours || Math.round((c.orderCount || 0) * 0.6)
  const credit = c.credit || 96
  const profile = { hours: hours, rating: c.rating, credit: credit }
  const lv = levelOf(profile)
  const v2 = COMPANION_V2[c.id] || {}
  const base = Object.assign({}, c, {
    // 她岛仅开放女玩家 / 女陪玩认证
    gender: '女',
    girlVerified: c.girlVerified !== false,
    pledge: c.pledge !== false,
    hours: hours,
    credit: credit,
    needs: c.needs || COMPANION_NEED_MAP[c.id] || [],
    levelId: lv.id,
    levelInfo: lv,
    certified: !c.casual,
    // ---- V2 六维档案 ----
    ageGroup: v2.ageGroup || '大学生',
    identity: v2.identity || '大学生',
    attr: v2.attr || '不分属性',
    schedule: v2.schedule || ['随缘上线'],
    expect: v2.expect || [],
    socialRhythm: v2.socialRhythm || [],
    commStyle: v2.commStyle || [],
    emotionNeeds: v2.emotionNeeds || [],
    interests: (v2.interests || []).concat(c.interests || []),
    playStyles: v2.playStyles || [],
    gameLevel: v2.gameLevel || '佛系玩家',
    mines: v2.mines || [],
    risk: v2.risk || [],
    lifeTags: v2.lifeTags || []
  })
  const fr = friendlyOf(base)
  return Object.assign(base, {
    friendlyScore: fr.score,
    friendlyLevel: fr.level,
    friendlyId: fr.level.id,
    friendlyName: fr.level.name,
    friendlyIcon: fr.level.icon,
    friendlyGrad: fr.level.grad
  })
}

export function createState() {
  return {
    version: 5,
    me: Object.assign({ id: 'me' }, {
      nickname: '她岛旅人',
      avatar: '🎮',
      avatarUrl: '',
      avatarBg: '#E7E0F7',
      // 她岛仅开放女玩家：gender 只有「女」与「待认证」
      gender: '女',
      girlVerified: false,
      girlVerifyName: '',
      birthday: '2001-06-18',
      bio: '想找人一起玩游戏、一起说说话。',
      city: '深圳',
      frame: 'f1',
      ownedFrames: ['f0', 'f1'],
      theme: 'purple',
      titleId: 't1',
      games: [],
      mbti: 'INFP',
      mbtiName: '理想诗人',
      vibe: '温柔治愈',
      tags: [],
      interests: [],
      healingTags: [],
      needs: [],
      figure: { face: 'fc1', hair: 'hr1', exp: 'ep1', cloth: 'cl2' },
      useFigure: true,
      accessory: 'a1',
      ownedAccessories: ['a0', 'a1'],
      personaText: '你是一个温柔的人，来她岛寻找一段治愈的陪伴。',
      testTaken: false,
      onlineTime: '20:00 - 01:00',
      pledgeAgreed: false
    }, DEFAULT_ME_V2),
    /** 我的陪玩身份（全民陪玩：所有女生都可申请发布陪伴服务） */
    myCompanion: {
      applied: false,
      status: 'none', // none | casual | certified
      girlVerified: false,
      pledge: true,
      intro: '',
      needs: [],
      games: [],
      timeSlot: '',
      price: 20,
      hours: 0,
      rating: 5,
      credit: 100,
      proofImages: [],
      services: [],
      appliedAt: 0
    },
    stats: { following: 128, followers: 3421, likes: 12800 },
    /** 弱化数据焦虑：默认只看温柔概括，不展示攀比性数字 */
    statsVisible: false,
    currency: { coin: 1280, diamond: 68, firstRecharged: false },
    notes: JSON.parse(JSON.stringify(NOTES)),
    companions: JSON.parse(JSON.stringify(COMPANIONS)).map(decorateCompanion),
    conversations: JSON.parse(JSON.stringify(CONVERSATIONS)),
    orders: JSON.parse(JSON.stringify(ORDERS)),
    journals: JSON.parse(JSON.stringify(JOURNALS)),
    bills: [
      { id: 'b1', title: '哄睡电台 · 云端漫步', amount: '-320', coin: true, time: now - 2 * H },
      { id: 'b2', title: '陪你锄大地 · 柠檬不酸', amount: '-560', coin: true, time: now - 2 * D },
      { id: 'b3', title: '新人上岛礼', amount: '+68', coin: false, time: now - 7 * D }
    ],
    likes: [],
    collects: [],
    follows: ['u1', 'u2', 'u5', 'c1', 'c6'],
    settings: {
      notify: true,
      sound: true,
      hidden: false,
      autoReply: true,
      // 点单页默认只看已完成女性认证的陪玩
      girlOnly: true,
      friendlyOnly: false,
      // V2：慢热匹配模式 —— 优先推荐同样慢热 / 社恐的人，并提供低压力开局
      slowWarm: false
    }
  }
}


