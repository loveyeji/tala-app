<template>
  <view class="page">
    <view class="aurora"></view>

    <tala-nav title="真实用户洞察" subtitle="来自 36 份真实自述" back></tala-nav>

    <view class="pad">
      <view class="hero">
        <text class="hero-title">标签不是我们编的</text>
        <text class="hero-sub">这 36 份自述来自真实的女生玩家。我们把里面反复出现的话，变成了匹配用的标签。</text>
        <view class="row stats">
          <view class="stat">
            <text class="stat-num">{{ total }}</text>
            <text class="cap">份自述</text>
          </view>
          <view class="stat">
            <text class="stat-num">{{ mineRows.length }}</text>
            <text class="cap">个雷点</text>
          </view>
          <view class="stat">
            <text class="stat-num">{{ topNeed }}</text>
            <text class="cap">最高频的情绪需求</text>
          </view>
        </view>
      </view>

      <!-- 高频雷点 -->
      <view class="card sec-card">
        <view class="row between">
          <text class="sec">🚧 她们最介意的（真实频次）</text>
          <text class="cap">{{ collectedAt }}</text>
        </view>
        <view v-for="row in mineRows" :key="row.tag" class="rank">
          <text class="rank-name ellipsis">{{ row.tag }}</text>
          <view class="track grow rank-track">
            <view class="track-fill" :style="{ width: row.heat + '%' }"></view>
          </view>
          <text class="cap rank-num">{{ row.count }} 人</text>
        </view>
        <text class="cap hint">冷暴力 14 人、已读不回 10 人、边界感差 12 人提过</text>
        <view class="btn btn-soft btn-sm go" @click="goBlock">把我在意的加进避雷清单</view>
      </view>

      <!-- 社交节奏 -->
      <view class="card sec-card">
        <text class="sec">🫧 她们的社交节奏</text>
        <view class="row wrap">
          <text v-for="row in rhythmRows" :key="row.tag" class="tag tag-purple">
            {{ row.tag }} · {{ row.count }}
          </text>
        </view>
        <text class="cap hint">「慢热型」和「直球型」几乎一样多：先对齐节奏，比对齐兴趣更重要</text>
      </view>

      <!-- 沟通风格 -->
      <view class="card sec-card">
        <text class="sec">💬 她们怎么聊天</text>
        <view class="row wrap">
          <text v-for="row in commRows" :key="row.tag" class="tag tag-mint">
            {{ row.tag }} · {{ row.count }}
          </text>
        </view>
      </view>

      <!-- 情绪需求 -->
      <view class="card sec-card">
        <text class="sec">🌿 她们想要的情绪</text>
        <view class="row wrap">
          <text v-for="row in needRows" :key="row.tag" class="tag tag-pink">
            {{ row.tag }} · {{ row.count }}
          </text>
        </view>
        <text class="cap hint">最高频的两句：「希望有回应」「希望被包容」，各 23 人提到</text>
      </view>

      <!-- 陪伴定位 -->
      <view class="card sec-card">
        <text class="sec">🤝 她们想找什么样的关系</text>
        <view v-for="row in expectRows" :key="row.key" class="rank">
          <text class="rank-name">{{ row.icon }} {{ row.name }}</text>
          <view class="track grow rank-track">
            <view class="track-fill" :style="{ width: row.heat + '%' }"></view>
          </view>
          <text class="cap rank-num">{{ row.count }} 人</text>
        </view>
      </view>

      <!-- 热门游戏与生活 -->
      <view class="card sec-card">
        <text class="sec">🎮 她们在玩的游戏</text>
        <view class="row wrap">
          <text v-for="row in gameRows" :key="row.tag" class="tag tag-apricot">
            {{ row.tag }} · {{ row.count }}
          </text>
        </view>
        <text class="sec mt">🍰 生活里的她们</text>
        <view class="row wrap">
          <text v-for="row in lifeRows" :key="row.tag" class="tag">{{ row.tag }} · {{ row.count }}</text>
        </view>
      </view>

      <!-- 自述档案 -->
      <view class="card sec-card">
        <text class="sec">📖 36 份自述档案（点开看标签提取）</text>
        <view
          v-for="u in users"
          :key="u.id"
          class="urow"
          @click="openUser(u)"
        >
          <view class="uhead">
            <text class="uname ellipsis">{{ u.nick }}</text>
            <text class="cap">{{ baseLine(u) }}</text>
          </view>
          <text class="cap clamp2">{{ u.quote }}</text>
        </view>
      </view>

      <text class="cap foot-note">
        说明：原始自述里有很多「找对象 / 奔现」的表达，我们只保留了与「一起舒服地玩游戏」相关的部分，
        恋爱取向不进匹配权重。她岛只找搭子，不引导任何恋爱关系。
      </text>
    </view>

    <!-- 单条档案弹层 -->
    <view v-if="current" class="mask" @click="current = null">
      <view class="sheet" @click.stop>
        <view class="row between">
          <text class="h3">{{ current.nick }}</text>
          <text class="cap" @click="current = null">关闭</text>
        </view>
        <text class="cap sheet-base">{{ baseLine(current) }}</text>

        <text class="cap sheet-quote">「{{ current.quote }}」</text>

        <view class="sheet-block">
          <text class="sheet-lab">陪伴定位</text>
          <view class="row wrap">
            <text v-for="k in current.expect" :key="k" class="tag tag-purple">{{ expectName(k) }}</text>
          </view>
        </view>
        <view class="sheet-block">
          <text class="sheet-lab">社交节奏</text>
          <view class="row wrap">
            <text v-for="t in current.rhythm" :key="t" class="tag">{{ t }}</text>
          </view>
        </view>
        <view class="sheet-block">
          <text class="sheet-lab">沟通风格</text>
          <view class="row wrap">
            <text v-for="t in current.comm" :key="t" class="tag tag-mint">{{ t }}</text>
          </view>
        </view>
        <view class="sheet-block">
          <text class="sheet-lab">情绪需求</text>
          <view class="row wrap">
            <text v-for="t in current.needs" :key="t" class="tag">{{ t }}</text>
          </view>
        </view>
        <view class="sheet-block">
          <text class="sheet-lab">在玩的游戏</text>
          <view class="row wrap">
            <text v-for="t in current.games" :key="t" class="tag tag-apricot">{{ t }}</text>
          </view>
        </view>
        <view class="sheet-block">
          <text class="sheet-lab">她明确不接受的</text>
          <view class="row wrap">
            <text v-for="t in current.mines" :key="t" class="tag tag-pink">{{ t }}</text>
          </view>
        </view>
        <view v-if="current.risk && current.risk.length" class="sheet-block">
          <text class="sheet-lab">需要留意</text>
          <view class="row wrap">
            <text v-for="t in current.risk" :key="t" class="tag">{{ t }}</text>
          </view>
        </view>
        <view class="btn btn-soft btn-sm sheet-btn" @click="applyMines">把她的雷点加进我的避雷清单</view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import TalaNav from '../../components/TalaNav.vue'
import * as research from '../../mock/userResearch.js'
import { EXPECT_MAP } from '../../mock/taxonomy.js'
import * as store from '../../store/index.js'

const users = research.USER_PROFILES
const stat = research.RESEARCH_STATS
const total = stat.total
const collectedAt = research.RESEARCH_META.collectedAt
const current = ref(null)
const topNeed = (stat.needs[0] && stat.needs[0].tag) || '希望有回应'

const MAX_MINE = (stat.mines[0] && stat.mines[0].count) || 1
const mineRows = stat.mines.slice(0, 12).map(function (r) {
  return { tag: r.tag, count: r.count, heat: Math.max(8, Math.round(r.count / MAX_MINE * 100)) }
})
const rhythmRows = research.topOf('rhythm', 10)
const commRows = research.topOf('comm', 10)
const needRows = research.topOf('needs', 8)
const gameRows = research.topOf('games', 10)
const lifeRows = research.topOf('interests', 10)

/** 陪伴定位：把 key 频次换成中文名 + 热度条 */
const MAX_EXPECT = (stat.expect[0] && stat.expect[0].count) || 1
const expectRows = stat.expect.map(function (r) {
  const o = EXPECT_MAP[r.tag] || { name: r.tag, icon: '🌿' }
  return {
    key: r.tag, name: o.name, icon: o.icon, count: r.count,
    heat: Math.max(8, Math.round(r.count / MAX_EXPECT * 100))
  }
})

function baseLine(u) {
  const parts = []
  if (u.birth || u.age) parts.push(u.birth || (u.age + ' 岁'))
  if (u.identity) parts.push(u.identity)
  if (u.mbti) parts.push(u.mbti)
  if (u.attr) parts.push(u.attr)
  if (u.ip) parts.push('IP ' + u.ip)
  return parts.join(' · ') || '未填写基础信息'
}

function expectName(key) {
  return EXPECT_MAP[key] ? EXPECT_MAP[key].name : key
}

function openUser(u) {
  current.value = u
}

function applyMines() {
  const list = (store.state.me.mines || []).slice()
  ;(current.value.mines || []).forEach(function (t) {
    if (list.indexOf(t) === -1) list.push(t)
  })
  store.state.me.mines = list
  store.commit()
  uni.showToast({ title: '已加入避雷清单', icon: 'none' })
}

function goBlock() {
  uni.navigateTo({ url: '/pages/block/block' })
}
</script>

<style scoped>
.hero {
  margin: 12rpx 0 24rpx;
  padding: 30rpx 28rpx;
  border-radius: var(--r-card);
  background: var(--taro-soft);
}

.hero-title {
  font-size: 34rpx;
  font-weight: 700;
  color: var(--t1);
}

.hero-sub {
  display: block;
  margin-top: 10rpx;
  font-size: 26rpx;
  color: var(--t2);
  line-height: 1.6;
}

.stats {
  margin-top: 22rpx;
}

.stat {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.stat-num {
  font-size: 36rpx;
  font-weight: 700;
  color: var(--taro-deep);
}

.sec-card {
  padding: 26rpx;
  margin-bottom: 24rpx;
}

.sec {
  font-size: 28rpx;
  font-weight: 700;
  color: var(--t1);
  margin-bottom: 18rpx;
}

.rank {
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-bottom: 14rpx;
}

.rank-name {
  width: 230rpx;
  font-size: 26rpx;
  color: var(--t2);
}

.rank-track {
  height: 4rpx;
}

.rank-num {
  width: 110rpx;
  text-align: right;
}

.hint {
  display: block;
  margin-top: 12rpx;
}

.go {
  margin-top: 20rpx;
  width: 100%;
}

.mt {
  margin-top: 26rpx;
}

.urow {
  padding: 18rpx 0;
  border-bottom: 2rpx solid var(--line);
}

.urow:last-child {
  border-bottom: none;
}

.uhead {
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-bottom: 6rpx;
}

.uname {
  font-size: 28rpx;
  font-weight: 600;
  color: var(--t1);
  margin-right: 14rpx;
}

.foot-note {
  display: block;
  margin: 8rpx 0 40rpx;
  line-height: 1.7;
}

.mask {
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  background: rgba(51, 48, 56, 0.34);
  z-index: 200;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

.sheet {
  background: var(--card);
  border-radius: 28rpx 28rpx 0 0;
  padding: 30rpx 28rpx calc(40rpx + env(safe-area-inset-bottom));
  max-height: 82vh;
  overflow-y: auto;
}

.sheet-base {
  display: block;
  margin-top: 8rpx;
}

.sheet-quote {
  display: block;
  margin: 16rpx 0 6rpx;
  color: var(--taro-deep);
  line-height: 1.6;
}

.sheet-block {
  margin-top: 20rpx;
}

.sheet-lab {
  display: block;
  font-size: 26rpx;
  font-weight: 600;
  color: var(--t1);
  margin-bottom: 10rpx;
}

.sheet-btn {
  margin-top: 30rpx;
  width: 100%;
}
</style>
