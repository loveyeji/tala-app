/**
 * 她岛 Tala · 真实用户自述数据档案（36 份）
 *
 * 数据来源：用户提供的微博 / 备忘录自我介绍截图与文字（2026-09-29 收集）
 * 处理原则：
 *   1. 只提取与「找搭子一起玩」相关的维度：基础属性 / 性格节奏 / 沟通风格 /
 *      情绪需求 / 关系期待 / 兴趣圈层 / 游戏偏好 / 雷点
 *   2. 原始自述中大量「找对象 / CP / 奔现」类表述，统一转为去性缘化的
 *      「陪伴定位」表达（如 长期固定搭子 / 只找搭子不奔现），不进入匹配权重
 *   3. 原始表达尽量保留圈层语言习惯，不做官方化改写
 *   4. 昵称取截图可见的账号名；未显示昵称的以 id 记录
 *
 * 字段说明：
 *   expect  陪伴定位（对应 taxonomy 的 COMPANION_TYPE key）
 *   rhythm  社交节奏（socialRhythm）
 *   comm    沟通风格（commStyle）
 *   needs   情绪需求（emotionNeeds）
 *   mines   她明确不接受的（雷点）
 *   risk    她自述里可能让别人不适 / 需要留意的地方（用于软风险提示）
 *   quote   自述原文片段（保留真实语感）
 */
'use strict'

export const RESEARCH_META = {
  source: '36 份真实用户自述（微博 / 备忘录截图）',
  collectedAt: '2026-09-29',
  note: '仅用于标签体系与匹配权重的真实校准，所有恋爱取向表述已做去性缘化处理'
}

export const USER_PROFILES = [
  {
    id: 'u01', nick: '卖萌到世界末日', birth: '08 后', identity: '大学生', mbti: 'ESFP',
    zodiac: '摩羯', attr: 'h', ip: '北京', schedule: ['假期全天在线', '随缘上线'],
    games: ['宝可梦', '喷射战士', '逆转裁判'],
    interests: ['OC/自设', '企划', '商业 BL', '术力口', 'jpop', '国漫', '同人'],
    expect: ['pure', 'life', 'long'],
    rhythm: ['直球型', '熟悉后很活跃'],
    comm: ['喜欢分享日常', '可以开玩笑', '有事说事'],
    needs: ['希望有回应', '希望被包容'],
    mines: ['低龄', '大众雷点', '评价外貌/声音/技术'],
    risk: ['不玩手游'],
    quote: '人很好说话，小窗都可以冲，欢迎来找我玩'
  },
  {
    id: 'u02', nick: '（未显示昵称）', birth: '06 后', identity: '已工作', mbti: 'ENFP',
    zodiac: '天秤', attr: 't', ip: '湖北', schedule: ['昼夜颠倒', '随缘上线'],
    games: ['王者荣耀', '第五人格', '金铲铲之战', '和平精英', '光遇', '三角洲行动', '我的世界'],
    interests: ['宠物', '异宠', '旅行', '拍照', '探店'],
    expect: ['long', 'talk', 'life'],
    rhythm: ['直球型', '粘人', '熟悉后很活跃'],
    comm: ['喜欢分享日常', '有事说事', '偏情绪表达'],
    needs: ['希望有回应', '不喜欢忽冷忽热'],
    mines: ['已读不回', '冷暴力', '无边界感', '群发', '和朋友挂情头', '乙游', '高浓度 BL'],
    risk: ['粘人', '占有欲强', '作息极不规律'],
    quote: '我是一个很犟的人，喜欢上一个人就是很执着的那种'
  },
  {
    id: 'u03', nick: '爱上一百次的夜', age: '19', identity: '大学生', mbti: 'ENTP',
    zodiac: '白羊', attr: '不分属性', schedule: ['假期全天在线'],
    games: ['王者荣耀'],
    interests: ['看番', '看电影', '听歌', '追竞/KPL'],
    expect: ['talk', 'life', 'long'],
    rhythm: ['直球型', '高需求'],
    comm: ['喜欢分享日常', '敏感细腻', '事事有回应'],
    needs: ['希望有回应', '希望被包容'],
    mines: ['低龄', '高浓度 BL', '1vn'],
    risk: ['焦虑型依恋', '占有欲强'],
    quote: '上课下课会报备，分享欲强，不上课可以陪你打电话'
  },
  {
    id: 'u04', nick: '（未显示昵称）', birth: '03 后', identity: '已工作', mbti: 'INFP',
    attr: 'p', schedule: ['熬夜党（2 点后）', '昼夜颠倒'],
    games: ['塞尔达传说', '喷射战士', '双人成行', '胡闹厨房'],
    interests: ['宠物', '二次元', '做饭'],
    expect: ['chill', 'long', 'talk'],
    rhythm: ['慢热型', '粘人', '不要求秒回'],
    comm: ['偏情绪表达', '敏感细腻', '喜欢分享日常'],
    needs: ['希望被包容', '不喜欢被比较', '希望有回应'],
    mines: ['一上来就很热情', '暧昧越界', '讲技术说教', '评价外貌/声音/技术'],
    risk: ['情绪内耗', '作息不规律', '占有欲强'],
    quote: '重度失眠患者，作息极其不规律，所以没回可能还没睡'
  },
  {
    id: 'u05', nick: '（未显示昵称）', birth: '06 后', identity: '大学生', mbti: 'INTJ',
    zodiac: '射手', attr: 'h', ip: '河南', schedule: ['熬夜党（2 点后）', '昼夜颠倒'],
    games: ['王者荣耀', '光遇', '鸣潮', '瓦罗兰特', '三角洲行动', 'Steam 联机'],
    interests: ['Cosplay', 'Steam 单机'],
    expect: ['long', 'pure', 'chill'],
    rhythm: ['慢热型', '社恐型', '被动型', '需要主动引导'],
    comm: ['偏好文字沟通', '边界感强', '有事说事', '不喜欢说教'],
    needs: ['希望被包容', '不喜欢冷暴力'],
    mines: ['高浓度追星', '情感漠视', '时间少/手机不自由', '未满 18', '纯 p（性格太软）'],
    risk: ['社恐，长时间连麦有压力', '颜控'],
    quote: '圈子非常小，社交孤儿，网上 0 个朋友，偏被动'
  },
  {
    id: 'u06', nick: '每天混吃', age: '21', identity: '已工作', mbti: 'ISTP',
    attr: 'h', schedule: ['早睡党（23 点前）', '工作日晚间在线'],
    games: ['瓦罗兰特', 'Steam 联机', '第五人格', '王者荣耀'],
    interests: ['宠物', '做饭'],
    expect: ['long', 'chill', 'talk'],
    rhythm: ['慢热型', '边界感强', '熟悉后很活跃'],
    comm: ['情绪稳定', '边界感强', '有事说事', '不喜欢说教'],
    needs: ['希望情绪稳定', '不喜欢被要求改变'],
    mines: ['一上来就很热情', '无边界感', '不真诚', '高浓度追星', '乙游梦女/CP 脑过强'],
    risk: ['磨合期很长', '占有欲强'],
    quote: '磨合期很长，圈子很小，我只有一个好朋友'
  },
  {
    id: 'u07', nick: '（未显示昵称）', birth: '06 后', identity: '已工作', mbti: 'INTJ',
    zodiac: '双鱼', attr: 't', ip: '湖北', schedule: ['随缘上线', '假期全天在线'],
    games: ['三角洲行动', '瓦罗兰特', '永劫无间', '金铲铲之战'],
    interests: ['做饭'],
    expect: ['long', 'chill', 'talk'],
    rhythm: ['直球型'],
    comm: ['情绪稳定', '偏情绪表达', '有事说事'],
    needs: ['希望情绪稳定', '不喜欢忽冷忽热'],
    mines: ['已读不回', '冷暴力', '暧昧越界'],
    risk: ['占有欲强', '容易没安全感'],
    quote: '时间充裕，消息回得快，情绪稳定，温柔有耐心会哄人'
  },
  {
    id: 'u08', nick: '昭和58年', birth: '05 后', identity: '大学生', attr: '不分属性',
    schedule: ['昼夜颠倒', '假期全天在线'],
    games: ['PPT 游戏', '掼蛋打牌'],
    interests: ['小众亚文化', 'cult 片', '看书', '烂梗'],
    expect: ['casual', 'chill', 'life'],
    rhythm: ['直球型', '熟悉后很活跃'],
    comm: ['可以开玩笑', '喜欢吐槽', '情绪稳定'],
    needs: ['希望被包容', '希望有回应'],
    mines: ['讲技术说教', '无边界感', '冷暴力'],
    risk: ['话题很跳、很抽象'],
    quote: '社交几乎为 0，特别有梗，就是玩 PPT 游戏和掼蛋打牌'
  },
  {
    id: 'u09', nick: '纸质稿z_', birth: '08 后', identity: '高中生', mbti: 'ISTJ',
    zodiac: '天秤', schedule: ['随缘上线', '假期全天在线'],
    games: ['光遇', '蛋仔派对', '王者荣耀', '第五人格'],
    interests: ['Cosplay'],
    expect: ['long', 'talk', 'pure'],
    rhythm: ['慢热型', '低精力', '被动型', '需要主动引导'],
    comm: ['偏好连麦陪伴', '边界感强', '不喜欢被评判'],
    needs: ['希望有回应', '希望情绪稳定', '不喜欢冷暴力'],
    mines: ['无边界感', '已读不回', '乱开黄腔', '不尊重人', '乱骂脏话', '情商低',
      '讲技术说教', '冷暴力', '道德绑架', '断崖式', '精神男人'],
    risk: ['低精力', '有时思路慢被说木头'],
    quote: '喜欢连麦打电话，你的态度决定我的态度'
  },
  {
    id: 'u10', nick: '（未显示昵称）', birth: '08 后', identity: '大学生', attr: 't',
    height: '170', schedule: ['作息稳定（12-7）'],
    games: ['光遇', '瓦罗兰特'],
    interests: ['看直播'],
    expect: ['long', 'talk', 'life'],
    rhythm: ['直球型', '粘人', '高需求'],
    comm: ['偏情绪表达', '喜欢分享日常', '敏感细腻'],
    needs: ['希望有回应', '希望被包容'],
    mines: ['冷暴力', '敷衍', '边界感差'],
    risk: ['分离焦虑', '半小时不回消息会不安', '高需求'],
    quote: '有分离焦虑，半个小时不回消息就会觉得度日如年'
  },
  {
    id: 'u11', nick: '卖萌到世界末日Ovo', birth: '07 后', identity: '大学生', mbti: 'INTP',
    attr: '不分属性', ip: '山西', height: '173', schedule: ['随缘上线'],
    games: ['瓦罗兰特'],
    interests: ['健身', '看番', '宅家'],
    expect: ['pure', 'chill', 'talk'],
    rhythm: ['慢热型', '熟悉后很活跃'],
    comm: ['偏理性沟通', '情绪稳定', '可以开玩笑'],
    needs: ['希望被尊重'],
    mines: ['乙游梦女/CP 脑过强', '高浓度追星', '要求爆照/奔现'],
    risk: ['前期话少'],
    quote: '偏慢热，前期话少，熟了话多很抽象'
  },
  {
    id: 'u12', nick: '来个宝宝王者固玩', identity: '大学生',
    schedule: ['工作日晚间在线'],
    games: ['王者荣耀'],
    interests: [],
    expect: ['pure', 'casual', 'chill'],
    rhythm: ['直球型'],
    comm: ['有事说事'],
    needs: ['希望不被嫌弃'],
    mines: ['嫌我菜', '评价外貌/声音/技术', '催进度'],
    risk: ['技术忽明忽暗'],
    quote: '技术忽明忽暗，不是靠山，只想找个朋友一起玩'
  },
  {
    id: 'u13', nick: '再睡最後五分鐘sleep', birth: '08 后', identity: '高中生', mbti: '',
    zodiac: '双子', attr: 'p', ip: '上海', height: '170', schedule: ['昼夜颠倒'],
    games: ['瓦罗兰特', '手游'],
    interests: ['宠物', '猫咖', '唱歌', '音乐', '异宠'],
    expect: ['chill', 'talk', 'pure'],
    rhythm: ['粘人', '高精力', '低精力'],
    comm: ['偏好连麦陪伴', '偏情绪表达', '喜欢音乐'],
    needs: ['希望被包容', '希望有回应'],
    mines: ['1vn', '乙游梦女/CP 脑过强', '冷暴力', '回避型'],
    risk: ['焦虑型依恋', '占有欲控制欲都强', '作息混乱'],
    quote: '喜欢打电话，就算挂着电话也觉得很幸福'
  },
  {
    id: 'u14', nick: '见春明-', birth: '08 后', identity: '大学生', mbti: 'ENFP',
    zodiac: '双子', attr: 'h', ip: '浙江', schedule: ['假期全天在线'],
    games: ['二次元手游', 'Steam 联机'],
    interests: ['画画', 'Cosplay', 'OC/自设', '欧美', '漫威'],
    expect: ['talk', 'life', 'chill'],
    rhythm: ['慢热型', '直球型', '高需求', '高精力'],
    comm: ['直球型', '喜欢分享日常', '偏情绪表达'],
    needs: ['希望有回应', '希望被包容'],
    mines: ['乙游梦女/CP 脑过强'],
    risk: ['高需求、高精力'],
    quote: '我是个破画画的，还养 oc，是个高需求高精力'
  },
  {
    id: 'u15', nick: '遇哈哈哈-', identity: '大学生', mbti: 'ENFP', zodiac: '处女',
    attr: 'h', height: '170', schedule: ['随缘上线'],
    games: ['光遇'],
    interests: [],
    expect: ['talk', 'chill', 'life'],
    rhythm: ['慢热型', '社恐型', '需要主动引导'],
    comm: ['情绪稳定', '喜欢分享日常', '有事说事'],
    needs: ['希望有回应', '希望被包容'],
    mines: ['频繁吐槽前任', '边界感差', '已读不回'],
    risk: ['看语音厅直播', '一开始比较被动'],
    quote: '分享欲强话题多，但一开始可能需要你稍微主动一点'
  },
  {
    id: 'u16', nick: '（未显示昵称）', birth: '08 后', identity: '大学生', mbti: 'ISFP',
    zodiac: '天秤', attr: 'h', ip: '湖南', schedule: ['随缘上线'],
    games: ['王者荣耀'],
    interests: ['音乐', '唱歌', '跳舞', '手作', '做饭', '写信'],
    expect: ['long', 'talk', 'life'],
    rhythm: ['慢热型', '社恐型', '粘人', '高需求', '熟悉后很活跃'],
    comm: ['偏情绪表达', '喜欢分享日常', '有事说事', '事事有回应'],
    needs: ['希望有回应', '不喜欢被敷衍', '希望被包容'],
    mines: ['已读不回', '单字回复', '冷暴力'],
    risk: ['高需求', '泪失禁体质'],
    quote: '我走了九十九步，你至少回我一步'
  },
  {
    id: 'u17', nick: '你你好我你坏', birth: '06 后', attr: 'h', height: '156',
    schedule: ['昼夜颠倒', '随缘上线'],
    games: [],
    interests: ['cult 片', '恐怖游戏', '美漫', '欧美同人'],
    expect: ['talk', 'hang', 'chill'],
    rhythm: ['粘人', '高需求', '需要主动引导'],
    comm: ['偏情绪表达', '不擅长找话题'],
    needs: ['希望被包容', '希望有回应'],
    mines: ['长发铁 t', '过度三次元抱怨', '高浓度追星', '没时间', '边界感差', '冷暴力'],
    risk: ['容易依赖别人', '偶尔玻璃心'],
    quote: '能正常沟通，基本什么都能聊，非常需要陪伴'
  },
  {
    id: 'u18', nick: '用户4040669251', age: '20', identity: '已工作', zodiac: '金牛',
    attr: 't', ip: '山东', schedule: ['工作日晚间在线'],
    games: [],
    interests: ['刷短视频', '宠物'],
    expect: ['pure', 'chill', 'long'],
    rhythm: ['直球型'],
    comm: ['有事说事', '偏理性沟通'],
    needs: ['希望被尊重'],
    mines: ['消费观不一致', '评价外貌/声音/技术', '高浓度追星', '未满 18'],
    risk: ['工作时间长（早 8 晚 12）'],
    quote: '已经上班早 8 晚 12，经济独立，有 1 只猫'
  },
  {
    id: 'u19', nick: 'SSSSSoi', birth: '99 后', identity: '已工作', mbti: 'ISFP',
    attr: 'h', ip: '东三省', height: '160', schedule: ['假期全天在线', '随缘上线'],
    games: ['宝可梦', 'Steam 单机'],
    interests: ['画画', '宝可梦', '画稿'],
    expect: ['chill', 'talk', 'long'],
    rhythm: ['直球型', '粘人'],
    comm: ['偏情绪表达', '有事说事'],
    needs: ['希望被包容', '希望有回应'],
    mines: ['高浓度追星', '强迫上分'],
    risk: ['不玩竞技类游戏', '爱撒娇粘人'],
    quote: '虽然年纪大但特别特别爱撒娇粘着人'
  },
  {
    id: 'u20', nick: '不要冷落我好不好', birth: '09 后', ip: '山西', height: '165',
    schedule: ['随缘上线'],
    games: ['第五人格'],
    interests: ['萌系周边'],
    expect: ['chill', 'talk', 'pure'],
    rhythm: ['直球型'],
    comm: ['情绪稳定', '有事说事'],
    needs: ['希望情绪稳定', '希望被包容'],
    mines: ['高浓度追星', '乙游梦女/CP 脑过强', '1vn', '边界感差'],
    risk: ['沉迷第五人格'],
    quote: '性格好，无关底线问题无条件包容你'
  },
  {
    id: 'u21', nick: 'Aneka_nta', birth: '05 后', identity: '大学生', mbti: 'INTJ',
    zodiac: '双子', height: '160', schedule: ['工作日晚间在线'],
    games: [],
    interests: ['宠物', '植物', '看电影', '看书', '音乐', '健身', '骑行', '旅行', '咖啡', '美剧'],
    expect: ['talk', 'life', 'chill'],
    rhythm: ['慢热型', '边界感强'],
    comm: ['偏理性沟通', '有事说事', '边界感强'],
    needs: ['希望被尊重', '不喜欢被比较'],
    mines: ['高浓度二次元', '忽冷忽热', '评价外貌/声音/技术'],
    risk: ['二次元浓度低', '需要深度交流'],
    quote: '微博能看到最近在上头一对 cp，切到其他 app 我就是一个普通现充'
  },
  {
    id: 'u22', nick: '凛倪', birth: '01 后', identity: '已工作', attr: 'h',
    schedule: ['早睡党（23 点前）', '工作日晚间在线'],
    games: ['光遇', '王者荣耀', '蛋仔派对'],
    interests: ['光遇', '换装'],
    expect: ['long', 'chill', 'talk'],
    rhythm: ['直球型', '熟悉后很活跃'],
    comm: ['事事有回应', '边界感强', '有事说事'],
    needs: ['希望有回应', '希望情绪稳定'],
    mines: ['乙游梦女/CP 脑过强', '冷暴力', '已读不回', '逃避问题'],
    risk: ['占有欲控制欲强'],
    quote: '喜欢逐条回复对方消息，熟悉了话会很多，基本上不会冷场'
  },
  {
    id: 'u23', nick: '（未显示昵称）', age: '18', mbti: 'ENFP', zodiac: '巨蟹',
    ip: '海外（福建人）', height: '168', schedule: ['时差党（时差 7H）', '假期全天在线'],
    games: ['第五人格', '光遇', '王者荣耀', '和平精英', '蛋仔派对', '无畏契约', '三角洲行动'],
    interests: ['小说', '吐槽', '翻译'],
    expect: ['talk', 'long', 'life'],
    rhythm: ['直球型', '熟悉后很活跃'],
    comm: ['情绪稳定', '喜欢吐槽', '可以开玩笑', '偏理性沟通'],
    needs: ['希望有回应', '希望被包容'],
    mines: ['回避型', '高浓度追星', '高浓度二次元', '1vn', '住宿'],
    risk: ['时差 7 小时', '游戏技术一般'],
    quote: '我的时间很多，除开睡觉可以一直陪你'
  },
  {
    id: 'u24', nick: '一只狐狸…', birth: '05 后', identity: '已工作', mbti: 'INFP',
    zodiac: '水瓶', attr: 'p', ip: '广东', height: '160', schedule: ['假期全天在线'],
    games: ['（不怎么玩，愿意尝试）'],
    interests: ['钩织', '烘焙', '玩偶', '动画片'],
    expect: ['talk', 'life', 'long'],
    rhythm: ['直球型', '粘人'],
    comm: ['偏情绪表达', '喜欢分享日常', '有事说事'],
    needs: ['希望有回应', '不喜欢被敷衍'],
    mines: ['已读不回', '冷暴力', '要求爆照/奔现'],
    risk: ['爱撒娇黏人', '内耗敏感'],
    quote: '希望我们都可以一条条认真对待彼此的消息'
  },
  {
    id: 'u25', nick: '（未显示昵称）', birth: '04 后', identity: '已工作', attr: 'h',
    ip: '重庆', height: '165', schedule: ['随缘上线'],
    games: ['原神'],
    interests: ['手作', '拍照', '低浓度追星'],
    expect: ['long', 'talk', 'life'],
    rhythm: ['直球型', '高需求'],
    comm: ['偏情绪表达', '有事说事'],
    needs: ['希望被包容', '希望有回应'],
    mines: ['已读不回', '冷暴力'],
    risk: ['情绪起伏大', '占有欲强'],
    quote: '我性格不是很好，如果真的很喜欢你会付出最大的可能'
  },
  {
    id: 'u26', nick: '桃乐丝', birth: '04 后', identity: '已工作', ip: '安徽',
    schedule: ['随缘上线'],
    games: ['光遇', '三角洲行动', '第五人格', '星露谷物语', '饥荒', '泰拉瑞亚', '我的世界',
      '双人成行', '喷射战士', '塞尔达传说', '博德之门'],
    interests: ['恐怖游戏', '像素游戏', '健身', '宠物', '听歌', '旅行', '小说', '逛游戏展'],
    expect: ['pure', 'talk', 'casual', 'life'],
    rhythm: ['直球型', '边界感强'],
    comm: ['有事说事', '可以开玩笑', '偏理性沟通'],
    needs: ['希望被尊重', '边界感强'],
    mines: ['高浓度 BL', '边界感差'],
    risk: ['恐怖游戏口味重'],
    quote: '想蹲蹲一起玩游戏、聊聊天的女孩，1v1 还是很多女孩一块玩都可以'
  },
  {
    id: 'u27', nick: '你的眼泪快要烫死我了', age: '19', identity: '大学生', mbti: 'INTP',
    attr: 't', height: '173', schedule: ['假期全天在线'],
    games: [],
    interests: ['挂麦'],
    expect: ['long', 'pure', 'talk'],
    rhythm: ['直球型', '高需求'],
    comm: ['偏理性沟通', '有事说事', '情绪稳定'],
    needs: ['希望情绪稳定', '希望被包容'],
    mines: ['已读不回', '冷暴力', '无边界感'],
    risk: ['精力只放一个人身上', '占有欲较强'],
    quote: '我的精力可以只放在你身上，你 = 我的全部社交'
  },
  {
    id: 'u28', nick: '悲郁化言', birth: '07 后', mbti: 'ISFP', zodiac: '摩羯', attr: 't',
    schedule: ['假期全天在线'],
    games: [],
    interests: ['玩原创', '写小作文'],
    expect: ['long', 'talk', 'pure'],
    rhythm: ['直球型', '粘人'],
    comm: ['喜欢分享日常', '有事说事'],
    needs: ['希望有回应', '不喜欢忽冷忽热'],
    mines: ['回避型', '已读不回', '冷暴力', '边界感差'],
    risk: ['占有欲很强', '焦虑型依恋'],
    quote: '你的态度 = 我的态度，有问题就说，我会改'
  },
  {
    id: 'u29', nick: 'saaaaaiiiiiii', birth: '08 后', ip: '重庆', zodiac: '巨蟹',
    schedule: ['随缘上线'],
    games: ['手游', 'Steam 联机', 'Switch'],
    interests: ['看电影', '看剧', '看番', '做手工'],
    expect: ['pure', 'casual', 'talk'],
    rhythm: ['慢热型'],
    comm: ['情绪稳定', '边界感强'],
    needs: ['希望被包容'],
    mines: ['高浓度 BL', '大众雷点'],
    risk: ['性子比较慢'],
    quote: '性子比较慢，平时喜欢看电影看剧看番，打游戏，做点手工'
  },
  {
    id: 'u30', nick: '玉枝传信2', birth: '09 后', identity: '高中生', mbti: 'INFP',
    zodiac: '天秤', attr: 't', ip: '陕西', height: '162', schedule: ['随缘上线'],
    games: ['（不打游戏，但愿意学）'],
    interests: ['拼豆', '小动物'],
    expect: ['pure', 'chill', 'life'],
    rhythm: ['慢热型', '被动型', '高需求'],
    comm: ['事事有回应', '有事说事', '情绪稳定'],
    needs: ['希望被包容', '希望有回应'],
    mines: ['负能量过重', '一上来就很热情'],
    risk: ['不打游戏，需要人带', '照片与真人差别较大'],
    quote: '消息会一条一条回复，有问题会及时解决，不会逃避问题'
  },
  {
    id: 'u31', nick: '（未显示昵称）', birth: '08 后', identity: '高中生', mbti: 'INTJ',
    attr: 't', ip: '上海', height: '165', schedule: ['昼夜颠倒'],
    games: ['（游戏随缘，都会玩）'],
    interests: ['玩原创', '换头像'],
    expect: ['pure', 'chill', 'talk'],
    rhythm: ['粘人', '高需求'],
    comm: ['偏情绪表达', '有事说事'],
    needs: ['希望有回应', '希望被包容'],
    mines: ['高浓度追星', '边界感差', '要求爆照/奔现'],
    risk: ['焦虑型依恋', '情绪波动大'],
    quote: '不喜欢没有边界感的，和朋友换情头还是算了'
  },
  {
    id: 'u32', nick: '睡觉拯救全世界', age: '23', identity: '已工作', mbti: 'INFP',
    zodiac: '天秤', ip: '深圳', schedule: ['工作日晚间在线'],
    games: ['王者荣耀', 'Steam 联机'],
    interests: ['做饭', '甜点'],
    expect: ['chill', 'talk', 'long'],
    rhythm: ['慢热型', '粘人'],
    comm: ['情绪稳定', '有事说事'],
    needs: ['希望有回应', '希望被包容'],
    mines: ['偏远的距离', '低龄'],
    risk: ['包容度极高，容易答应'],
    quote: '包容性极强，基本上没什么我不能接受的'
  },
  {
    id: 'u33', nick: '用户1698…', birth: '00 后', identity: '已工作', mbti: 'ISFP',
    zodiac: '双子', attr: 't', height: '168', schedule: ['随缘上线'],
    games: ['（不怎么玩，愿意尝试）'],
    interests: ['做饭', '调酒', '甜点'],
    expect: ['talk', 'chill', 'long'],
    rhythm: ['慢热型', '被动型', '需要主动引导'],
    comm: ['情绪稳定', '有事说事', '偏好文字沟通'],
    needs: ['希望情绪稳定', '希望被包容'],
    mines: ['暧昧越界', '冷暴力'],
    risk: ['淡人，对不熟的人偏冷'],
    quote: '情绪稳定，是个淡人，只会对自己喜欢的很热情'
  },
  {
    id: 'u34', nick: '圈什么圈圈圈圈圈', birth: '07 后', identity: '大学生', zodiac: '射手',
    height: '162', schedule: ['随缘上线'],
    games: ['瓦罗兰特', '第五人格'],
    interests: ['Cosplay'],
    expect: ['pure', 'talk', 'chill'],
    rhythm: ['直球型', '粘人'],
    comm: ['偏情绪表达', '喜欢分享日常', '直球型'],
    needs: ['希望有回应', '希望被在意'],
    mines: ['乙游梦女/CP 脑过强', '评价外貌/声音/技术'],
    risk: ['爱吃醋', '焦虑型依恋'],
    quote: '我很爱撒娇，很爱吃醋，很爱时间'
  },
  {
    id: 'u35', nick: '淡盐面包', birth: '06 后', identity: '大学生', mbti: 'INTP',
    zodiac: '巨蟹', attr: 'h', height: '170', schedule: ['随缘上线'],
    games: ['和平精英', '我的世界', '星露谷物语'],
    interests: ['小说', '虚拟男团', '旅行', '刷短视频'],
    expect: ['talk', 'long', 'chill'],
    rhythm: ['慢热型', '被动型'],
    comm: ['情绪稳定', '边界感强', '有事说事'],
    needs: ['希望有回应', '希望被包容'],
    mines: ['高浓度追星', '乙游梦女/CP 脑过强', '没礼貌', '乱开黄腔'],
    risk: ['追星中等浓度', '偏被动'],
    quote: '你的态度 = 我的态度，有一些占有欲，没有控制欲'
  },
  {
    id: 'u36', nick: 'kauegb', age: '22', mbti: 'INTJ', height: '163',
    schedule: ['随缘上线'],
    games: ['光遇'],
    interests: [],
    expect: ['pure', 'chill', 'casual'],
    rhythm: ['慢热型'],
    comm: ['偏好文字沟通', '情绪稳定'],
    needs: ['希望被包容'],
    mines: ['圈子太大'],
    risk: ['只玩光遇，基本单机'],
    quote: '本人超级之普通，现实目前没朋友一起玩，圈子非常之小'
  }
]

/* ============ 聚合统计 ============ */

function tally(list, field) {
  const map = {}
  list.forEach(function (u) {
    const v = u[field]
    if (!v) return
    ;(Array.isArray(v) ? v : [v]).forEach(function (t) {
      if (!t) return
      map[t] = (map[t] || 0) + 1
    })
  })
  return map
}

function sorted(map, limit) {
  const rows = Object.keys(map).map(function (k) { return { tag: k, count: map[k] } })
  rows.sort(function (a, b) { return b.count - a.count || (a.tag < b.tag ? -1 : 1) })
  return typeof limit === 'number' ? rows.slice(0, limit) : rows
}

/** 从 36 份自述里数出来的真实高频（用于标签体系校准与页面展示） */
export const RESEARCH_STATS = {
  total: USER_PROFILES.length,
  mines: sorted(tally(USER_PROFILES, 'mines')),
  rhythm: sorted(tally(USER_PROFILES, 'rhythm')),
  comm: sorted(tally(USER_PROFILES, 'comm')),
  needs: sorted(tally(USER_PROFILES, 'needs')),
  expect: sorted(tally(USER_PROFILES, 'expect')),
  schedule: sorted(tally(USER_PROFILES, 'schedule')),
  interests: sorted(tally(USER_PROFILES, 'interests')),
  games: sorted(tally(USER_PROFILES, 'games')),
  identity: sorted(tally(USER_PROFILES, 'identity')),
  mbti: sorted(tally(USER_PROFILES, 'mbti'))
}

export function topMines(n) {
  return RESEARCH_STATS.mines.slice(0, n || 10)
}

export function topOf(field, n) {
  const rows = RESEARCH_STATS[field] || []
  return rows.slice(0, n || 8)
}

/** 把真实频次折算成 0~100 的热度，用于进度条展示 */
export function heatOf(count) {
  const max = (RESEARCH_STATS.mines[0] && RESEARCH_STATS.mines[0].count) || 1
  return Math.max(8, Math.round(count / max * 100))
}

export function getResearchUser(id) {
  return USER_PROFILES.filter(function (u) { return u.id === id })[0] || null
}
