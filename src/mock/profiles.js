/**
 * 她岛 Tala · V2 陪玩档案补充数据
 * key = 陪玩 id；在 decorateCompanion 时合并进 mock 数据，不改动原有字段
 *
 * expect      关系期待（陪伴定位）
 * socialRhythm 社交节奏
 * commStyle   沟通风格
 * emotionNeeds 情绪需求
 * interests   兴趣圈层
 * playStyles  玩法偏好
 * mines       她的避雷清单（别人不要对她做的事）
 * risk        她可能不小心踩到别人的点（用于双向雷点过滤）
 */

export const COMPANION_V2 = {
  c1: {
    ageGroup: '大学生', identity: '大学生', attr: '不分属性',
    schedule: ['熬夜党（2 点后）', '假期全天在线', '周末才有空'],
    expect: ['talk', 'long', 'life'],
    socialRhythm: ['熟悉后很活跃', '偏好低强度开局', '粘人'],
    commStyle: ['喜欢分享日常', '可以开玩笑', '事事有回应', '喜欢吐槽', '喜欢报备'],
    emotionNeeds: ['希望有回应', '不喜欢冷暴力'],
    interests: ['追番', '同人', '乙女游戏', '看番', '美食', '音乐'],
    playStyles: ['talk', 'chill', 'rank'],
    gameLevel: '不坑不 carry',
    mines: ['冷暴力', '已读不回', '拉踩别人'],
    risk: ['一上来就很热情'],
    lifeTags: ['美食', '喜欢音乐']
  },
  c2: {
    ageGroup: '大学生', identity: '研究生', attr: '不分属性',
    schedule: ['随缘上线', '工作日晚间在线'],
    expect: ['long', 'chill', 'pure'],
    socialRhythm: ['慢热型', '被动型', '不要求秒回', '需要磨合期'],
    commStyle: ['情绪稳定', '偏理性沟通', '有事说事', '边界感强'],
    emotionNeeds: ['希望情绪稳定', '不喜欢被要求改变', '希望被尊重'],
    interests: ['读书', '听歌', '追剧', '日漫', '写字'],
    playStyles: ['rank', 'story'],
    gameLevel: '技术一般',
    mines: ['暧昧越界', '无边界感', '查户口式提问', '高浓度 BL/二次元'],
    risk: [],
    lifeTags: ['喜欢音乐']
  },
  c3: {
    ageGroup: '已工作', identity: '已工作', attr: '不分属性',
    schedule: ['早睡党（23 点前）', '周末才有空'],
    expect: ['hang', 'pure', 'casual'],
    socialRhythm: ['慢热型', '被动型', '接受间歇性消失', '偏好低强度开局', '前期话少'],
    commStyle: ['有事说事', '偏理性沟通', '边界感强', '偏好文字沟通', '不擅长找话题'],
    emotionNeeds: ['希望不被嫌弃', '不喜欢被要求改变', '希望被尊重'],
    interests: ['像素游戏', '小众单机', '露营', '猫咪'],
    playStyles: ['hang', 'chill'],
    gameLevel: '只想躺着玩',
    mines: ['已读不回', '催进度', '强迫上分'],
    risk: ['单字回复'],
    lifeTags: ['有猫', '喜欢音乐']
  },
  c4: {
    ageGroup: '高中生', identity: '大学生', attr: '不分属性',
    schedule: ['熬夜党（2 点后）', '昼夜颠倒', '假期全天在线'],
    expect: ['talk', 'story', 'long'],
    socialRhythm: ['慢热型', '社恐型', '需要主动引导', '不要求秒回', '需要磨合期'],
    commStyle: ['偏情绪表达', '敏感细腻', '不喜欢说教', '不喜欢被评判', '有事说事'],
    emotionNeeds: ['希望被包容', '希望情绪稳定', '不喜欢忽冷忽热'],
    interests: ['同人', 'BL/GL', '小说', 'OC/自设', '画画', '手账'],
    playStyles: ['stroll', 'story', 'hang'],
    gameLevel: '佛系玩家',
    mines: ['冷暴力', '忽冷忽热', '讲技术说教', '负能量过重'],
    risk: ['单字回复'],
    lifeTags: ['手作/画画', '喜欢音乐']
  },
  c5: {
    ageGroup: '大学生', identity: '大学生', attr: '不分属性',
    schedule: ['假期全天在线', '工作日晚间在线'],
    expect: ['story', 'long', 'pure'],
    socialRhythm: ['慢热型', '熟悉后很活跃', '前期话少'],
    commStyle: ['喜欢分享日常', '可以开玩笑', '事事有回应', '喜欢报备'],
    emotionNeeds: ['希望有回应', '不喜欢冷暴力'],
    interests: ['Cosplay', '手办', '逛漫展', 'V家', '乙女游戏', '追番'],
    playStyles: ['story', 'stroll', 'talk'],
    gameLevel: '佛系玩家',
    mines: ['暧昧越界', '评价外貌/声音/技术', '乙游梦女/CP 脑过强'],
    risk: ['高浓度追星'],
    lifeTags: ['Cosplay', '拍照']
  },
  c6: {
    ageGroup: '大学生', identity: '大学生', attr: '不分属性',
    schedule: ['熬夜党（2 点后）', '昼夜颠倒'],
    expect: ['talk', 'hang', 'long'],
    socialRhythm: ['被动型', '接受间歇性消失', '偏好低强度开局', '前期话少'],
    commStyle: ['情绪稳定', '偏好连麦陪伴', '事事有回应', '边界感强', '有话直说不憋着'],
    emotionNeeds: ['希望有回应', '希望情绪稳定'],
    interests: ['电台', '听歌', '有声书', '塔罗', '追剧'],
    playStyles: ['hang', 'chill', 'stroll'],
    gameLevel: '只想躺着玩',
    mines: ['冷暴力', '已读不回', '油腻'],
    risk: [],
    lifeTags: ['喜欢音乐']
  },
  c7: {
    ageGroup: '已工作', identity: '已工作', attr: '不分属性',
    schedule: ['早睡党（23 点前）', '工作日晚间在线', '周末才有空'],
    expect: ['long', 'talk', 'pure'],
    socialRhythm: ['慢热型', '被动型', '不要求秒回', '需要磨合期'],
    commStyle: ['情绪稳定', '偏理性沟通', '不喜欢说教', '有事说事'],
    emotionNeeds: ['希望情绪稳定', '不喜欢忽冷忽热', '希望被包容'],
    interests: ['读书', '瑜伽', '塔罗', '看番'],
    playStyles: ['rank', 'talk', 'story'],
    gameLevel: '技术一般',
    mines: ['忽冷忽热', '打游戏发脾气', '暧昧越界'],
    risk: [],
    lifeTags: ['喜欢音乐']
  },
  c8: {
    ageGroup: '高中生', identity: '高中生', attr: '不分属性',
    schedule: ['假期全天在线', '早睡党（23 点前）'],
    expect: ['casual', 'pure', 'talk'],
    socialRhythm: ['熟悉后很活跃', '偏好低强度开局'],
    commStyle: ['喜欢吐槽', '可以开玩笑', '喜欢分享日常'],
    emotionNeeds: ['希望有回应', '希望被包容'],
    interests: ['kpop', '拍照', '美食', '追剧', '修图'],
    playStyles: ['chill', 'talk', 'hang'],
    gameLevel: '新手也没关系',
    mines: ['冷暴力', '单字回复', '嫌我菜'],
    risk: ['一上来就很热情', '低浓度追星'],
    lifeTags: ['拍照', '美食']
  },
  c9: {
    ageGroup: '大学生', identity: '大学生', attr: '不分属性',
    schedule: ['随缘上线', '周末才有空'],
    expect: ['hang', 'casual', 'chill'],
    socialRhythm: ['慢热型', '社恐型', '接受间歇性消失', '偏好低强度开局', '前期话少'],
    commStyle: ['敏感细腻', '边界感强', '偏好文字沟通', '不擅长找话题'],
    emotionNeeds: ['希望被包容', '希望不被嫌弃', '不喜欢被比较'],
    interests: ['画画', '手作', '植物', '猫咪', '旅行'],
    playStyles: ['stroll', 'chill', 'hang'],
    gameLevel: '只想躺着玩',
    mines: ['催进度', '一上来就很热情', '负能量过重'],
    risk: ['已读不回'],
    lifeTags: ['有猫', '手作/画画']
  },
  c10: {
    ageGroup: '高中生', identity: '大学生', attr: '不分属性',
    schedule: ['熬夜党（2 点后）', '昼夜颠倒'],
    expect: ['story', 'long', 'talk'],
    socialRhythm: ['慢热型', '社恐型', '需要主动引导', '高需求'],
    commStyle: ['偏情绪表达', '敏感细腻', '不喜欢被评判', '有话直说不憋着'],
    emotionNeeds: ['希望被包容', '不喜欢冷暴力', '不喜欢被比较'],
    interests: ['乙女游戏', '同人', 'BL/GL', '小说', '手账'],
    playStyles: ['story', 'hang', 'chill'],
    gameLevel: '佛系玩家',
    mines: ['已读不回', '评价外貌/声音/技术', '乙游梦女/CP 脑过强'],
    risk: ['高浓度追星'],
    lifeTags: ['手作/画画']
  },
  c11: {
    ageGroup: '高中生', identity: '高中生', attr: '不分属性',
    schedule: ['假期全天在线', '随缘上线'],
    expect: ['casual', 'hang', 'pure'],
    socialRhythm: ['熟悉后很活跃', '偏好低强度开局', '被动型'],
    commStyle: ['可以开玩笑', '喜欢分享日常', '事事有回应', '有话直说不憋着'],
    emotionNeeds: ['希望有回应', '希望被包容'],
    interests: ['美食', '探店', '拍照', 'Jk 制服', '萌宠'],
    playStyles: ['stroll', 'chill', 'hang'],
    gameLevel: '新手也没关系',
    mines: ['怪队友', '催进度', '油腻'],
    risk: ['一上来就很热情'],
    lifeTags: ['美食', '有狗']
  }
}

/** 默认 V2 档案（用于「我」的初始状态） */
export const DEFAULT_ME_V2 = {
  ageGroup: '大学生',
  identity: '大学生',
  attr: '不想填',
  schedule: ['熬夜党（2 点后）', '工作日晚间在线'],
  // 依据 36 份真实自述的高频期待（连麦唠嗑 / 佛系陪伴 / 长期固定 均高频）取默认值
  expect: ['talk', 'chill', 'long', 'nocp'],
  socialRhythm: ['慢热型', '社恐型', '不要求秒回', '需要磨合期'],
  commStyle: ['偏情绪表达', '有事说事', '边界感强', '喜欢分享日常'],
  emotionNeeds: ['希望被包容', '希望有回应', '不喜欢冷暴力'],
  interests: ['追番', '乙女游戏', '小说', '猫咪'],
  games: ['原神', '光·遇', '星露谷物语'],
  playStyles: ['stroll', 'chill', 'hang'],
  gameLevel: '佛系玩家',
  mines: ['冷暴力', '已读不回', '边界感差', '评价外貌/声音/技术', '嫌我菜', '催进度'],
  risk: [],
  lifeTags: ['养宠物', '刷短视频'],
  commQuizTaken: false
}
