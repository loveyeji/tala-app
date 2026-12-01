/**
 * 她岛 Tala · V2 游戏库
 * 四大分类 + 玩法标签：游戏只是入口，真正决定留存的是「玩在一起舒不舒服」
 */
import { GAME_CATEGORIES } from './taxonomy.js'

/** 已有游戏归属分类（原 GAME_LIST 保留字段，不破坏旧页面） */
export const EXISTING_CATEGORY = {
  '原神': 'heal',
  '崩坏：星穹铁道': 'heal',
  '光·遇': 'heal',
  '蛋仔派对': 'heal',
  '王者荣耀': 'compete',
  '第五人格': 'compete',
  '星露谷物语': 'niche',
  '动物森友会': 'niche',
  '我的世界': 'niche',
  '明日方舟': 'heal',
  '恋与深空': 'heal',
  '桃源深处有人家': 'niche'
}

/** 已有游戏的玩法标签 */
export const EXISTING_PLAY = {
  '原神': ['stroll', 'story', 'talk'],
  '崩坏：星穹铁道': ['story', 'chill', 'talk'],
  '光·遇': ['stroll', 'hang', 'chill'],
  '蛋仔派对': ['chill', 'talk', 'hang'],
  '王者荣耀': ['talk', 'rank', 'chill'],
  '第五人格': ['rank', 'talk', 'chill'],
  '星露谷物语': ['stroll', 'chill', 'hang'],
  '动物森友会': ['stroll', 'hang', 'chill'],
  '我的世界': ['stroll', 'hang', 'talk'],
  '明日方舟': ['story', 'chill', 'hang'],
  '恋与深空': ['story', 'chill', 'talk'],
  '桃源深处有人家': ['stroll', 'chill', 'hang']
}

/** 新增游戏（覆盖第二批用户高频提及的全品类） */
export const NEW_GAMES = [
  {
    id: 'jcc', name: '金铲铲之战', icon: '♟️', kind: '自走棋 · 休闲', tag: '休闲', color: '#8B5CF6',
    grad: 'linear-gradient(135deg,#8B5CF6,#C4B5FD)', desc: '摆棋子的时候顺手聊聊天，输赢随缘',
    category: 'compete', playStyles: ['chill', 'talk', 'hang'],
    zones: [
      { key: 'fun', name: '下棋唠嗑', icon: '♟️', desc: '边摆棋子边聊天，不着急' },
      { key: 'chill', name: '佛系上分', icon: '🍿', desc: '能赢最好，输了也不影响心情' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的棋盘手记' }
    ]
  },
  {
    id: 'pubg', name: '和平精英', icon: '🪂', kind: '射击 · 大逃杀', tag: '竞技', color: '#6E8BFF',
    grad: 'linear-gradient(135deg,#6E8BFF,#A5B4FC)', desc: '落地就有伴，苟着也很快乐',
    category: 'compete', playStyles: ['talk', 'hang', 'chill'],
    zones: [
      { key: 'fun', name: '一起苟分', icon: '🪂', desc: '跑毒捡装备，边走边聊' },
      { key: 'chill', name: '休闲模式', icon: '🍃', desc: '不打排位，随便玩玩' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的航线日记' }
    ]
  },
  {
    id: 'delta', name: '三角洲行动', icon: '🎯', kind: '战术射击', tag: '竞技', color: '#4F7FA8',
    grad: 'linear-gradient(135deg,#4F7FA8,#9FC6E0)', desc: '有人打掩护，心里就踏实',
    category: 'compete', playStyles: ['talk', 'rank', 'hang'],
    zones: [
      { key: 'fun', name: '一起摸线', icon: '🎯', desc: '跟着走，不用你carry' },
      { key: 'chill', name: '低压力练枪', icon: '☁️', desc: '慢慢熟悉枪感' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的行动手记' }
    ]
  },
  {
    id: 'naraka', name: '永劫无间', icon: '⚔️', kind: '动作竞技', tag: '竞技', color: '#9B6CE0',
    grad: 'linear-gradient(135deg,#9B6CE0,#DDD6FE)', desc: '打不过也没关系，有人陪你练',
    category: 'compete', playStyles: ['talk', 'rank', 'chill'],
    zones: [
      { key: 'fun', name: '一起练刀', icon: '⚔️', desc: '慢慢学，不着急上手' },
      { key: 'chill', name: '娱乐模式', icon: '🍿', desc: '玩得开心比赢重要' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的江湖手记' }
    ]
  },
  {
    id: 'valorant', name: '瓦罗兰特', icon: '🔫', kind: '战术射击', tag: '电竞', color: '#F472B6',
    grad: 'linear-gradient(135deg,#F472B6,#FBCFE8)', desc: '被照顾的那种感觉，比赢一局好',
    category: 'steam', playStyles: ['talk', 'rank', 'hang'],
    zones: [
      { key: 'fun', name: '开黑连麦', icon: '🎧', desc: '报点聊天，气氛轻松' },
      { key: 'chill', name: '不压力打', icon: '☁️', desc: '输了也不甩锅' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的战术手记' }
    ]
  },
  {
    id: 'zelda', name: '塞尔达传说', icon: '🗡️', kind: '开放世界 · 单机', tag: '主机', color: '#7BC96F',
    grad: 'linear-gradient(135deg,#7BC96F,#D9F2C4)', desc: '你爬山，我在旁边看海',
    category: 'steam', playStyles: ['stroll', 'story', 'hang'],
    zones: [
      { key: 'fun', name: '一起开图', icon: '🗺️', desc: '找呀哈哈、开神庙' },
      { key: 'chill', name: '看你玩', icon: '🌿', desc: '陪着就行，也很好' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的海拉鲁手记' }
    ]
  },
  {
    id: 'splatoon', name: '喷射战士', icon: '🦑', kind: '休闲射击', tag: '主机', color: '#57B6E6',
    grad: 'linear-gradient(135deg,#57B6E6,#C7F0FF)', desc: '涂地最快乐的时刻是两个人一起乱涂',
    category: 'steam', playStyles: ['chill', 'talk', 'hang'],
    zones: [
      { key: 'fun', name: '一起涂地', icon: '🎨', desc: '涂满才是正经事' },
      { key: 'chill', name: '随便玩玩', icon: '🍿', desc: '不强求胜率' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的涂鸦日记' }
    ]
  },
  {
    id: 'overcooked', name: '胡闹厨房', icon: '🍳', kind: '合作 · 派对', tag: '主机', color: '#F58FC0',
    grad: 'linear-gradient(135deg,#F58FC0,#FFD9E8)', desc: '一起手忙脚乱，笑到说不出话',
    category: 'steam', playStyles: ['chill', 'talk', 'hang'],
    zones: [
      { key: 'fun', name: '一起炸厨房', icon: '🔥', desc: '乱也没关系' },
      { key: 'chill', name: '笑声连麦', icon: '🎧', desc: '重点是一起笑' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的厨房日记' }
    ]
  },
  {
    id: 'itt', name: '双人成行', icon: '🧸', kind: '双人合作', tag: '主机', color: '#FBBF24',
    grad: 'linear-gradient(135deg,#FBBF24,#FDE68A)', desc: '两个人刚好，缺一不可',
    category: 'steam', playStyles: ['story', 'talk', 'hang'],
    zones: [
      { key: 'fun', name: '一起通关', icon: '🧩', desc: '慢慢解谜，不用赶' },
      { key: 'chill', name: '剧情搭子', icon: '💬', desc: '边玩边聊剧情' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的冒险日记' }
    ]
  },
  {
    id: 'steamco', name: 'Steam 单机联机', icon: '🖥️', kind: 'Steam 联机', tag: 'Steam', color: '#8D9DB6',
    grad: 'linear-gradient(135deg,#8D9DB6,#D8E0EA)', desc: '想玩什么由你定，我陪你一起看结局',
    category: 'steam', playStyles: ['stroll', 'story', 'hang'],
    zones: [
      { key: 'fun', name: '同屏共玩', icon: '🎮', desc: '一起挑游戏，一起玩' },
      { key: 'chill', name: '陪你通关', icon: '🌙', desc: '看结局也有人陪' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的 Steam 日记' }
    ]
  },
  {
    id: 'ppt', name: 'PPT 游戏', icon: '📊', kind: '整活 · 小游戏', tag: '小众', color: '#A78BFA',
    grad: 'linear-gradient(135deg,#A78BFA,#EDE9FE)', desc: '离谱玩法，笑点比输赢重要',
    category: 'niche', playStyles: ['chill', 'talk', 'hang'],
    zones: [
      { key: 'fun', name: '一起整活', icon: '🤪', desc: '怎么离谱怎么来' },
      { key: 'chill', name: '哈哈大笑', icon: '😆', desc: '笑声是重点' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的离谱记录' }
    ]
  },
  {
    id: 'sim', name: '模拟经营', icon: '🏪', kind: '经营 · 建造', tag: '小众', color: '#5FC9A8',
    grad: 'linear-gradient(135deg,#5FC9A8,#D6F5E8)', desc: '慢慢攒钱慢慢盖，日子过得很慢但很暖',
    category: 'niche', playStyles: ['stroll', 'chill', 'hang'],
    zones: [
      { key: 'fun', name: '一起经营', icon: '🏗️', desc: '分工合作' },
      { key: 'chill', name: '挂机陪伴', icon: '☁️', desc: '各忙各的也舒服' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的经营日记' }
    ]
  },
  {
    id: 'vn', name: '文字游戏', icon: '✍️', kind: '剧情 · 文字冒险', tag: '小众', color: '#F290B5',
    grad: 'linear-gradient(135deg,#F290B5,#FFE1EC)', desc: '一人一段读故事，读完有人一起讨论',
    category: 'niche', playStyles: ['story', 'chill', 'hang'],
    zones: [
      { key: 'fun', name: '一起追剧情', icon: '📚', desc: '轮流读，结局一起看' },
      { key: 'chill', name: '剧情同好', icon: '💬', desc: '嗑设定、聊角色' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的阅读手帐' }
    ]
  },
  {
    id: 'consolemini', name: '主机小游戏', icon: '🎲', kind: '主机 · 派对', tag: '主机', color: '#B08CFF',
    grad: 'linear-gradient(135deg,#B08CFF,#E9D5FF)', desc: '随手打开就有伴，这感觉很好',
    category: 'niche', playStyles: ['chill', 'talk', 'hang'],
    zones: [
      { key: 'fun', name: '随手开一局', icon: '🎲', desc: '不挑游戏' },
      { key: 'chill', name: '躺平陪伴', icon: '☁️', desc: '一起消磨时间' },
      { key: 'journal', name: '手记', icon: '📖', desc: '陪玩师的休闲记录' }
    ]
  }
]

/** 给原 GAME_LIST 补分类与玩法标签，并追加新游戏 */
export function decorateGames(base) {
  const list = base.map(function (g) {
    return Object.assign({}, g, {
      category: g.category || EXISTING_CATEGORY[g.name] || 'niche',
      playStyles: g.playStyles || EXISTING_PLAY[g.name] || ['chill']
    })
  })
  return list.concat(NEW_GAMES)
}

export function gamesByCategory(list) {
  return GAME_CATEGORIES.map(function (cat) {
    return Object.assign({}, cat, {
      games: list.filter(function (g) { return g.category === cat.key })
    })
  })
}
