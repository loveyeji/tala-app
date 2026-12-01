<template>
  <view class="page">
    <view class="aurora"></view>

    <tala-nav title="我的避雷清单" subtitle="不想遇到的事，先说清楚" back></tala-nav>

    <view class="pad">
      <view class="hero">
        <text class="hero-title">你介意的事，我们替你先过滤</text>
        <text class="hero-sub">雷点会前置硬过滤：有这些行为的人不会出现在你的推荐里</text>
      </view>

      <view class="card quick">
        <text class="sec">高频雷点 · 一键勾选</text>
        <view class="row wrap">
          <text
            v-for="t in quick"
            :key="t"
            class="chip"
            :class="{ on: mines.indexOf(t) > -1 }"
            @click="toggle(t)"
          >{{ t }}</text>
        </view>
      </view>

      <!-- 真实用户高频雷点：来自 36 份自述，点一下直接加入清单 -->
      <view class="card quick">
        <view class="row between">
          <text class="sec">🫧 36 位真实女生最介意的</text>
          <text class="cap" @click="goResearch">看完整洞察 ›</text>
        </view>
        <view v-for="row in realRows" :key="row.tag" class="real" @click="toggle(row.tag)">
          <text class="real-name ellipsis">{{ row.tag }}</text>
          <view class="track grow real-track">
            <view class="track-fill" :style="{ width: row.heat + '%' }"></view>
          </view>
          <text class="cap real-num">{{ row.count }} 人</text>
          <text class="real-add">{{ mines.indexOf(row.tag) > -1 ? '✓' : '＋' }}</text>
        </view>
        <text class="cap real-hint">点一下就能加进你的清单，匹配时会自动避开这些人</text>
      </view>

      <view v-for="g in groups" :key="g.key" class="card grp">
        <text class="sec">{{ g.icon }} {{ g.name }}</text>
        <view class="row wrap">
          <text
            v-for="t in g.tags"
            :key="t"
            class="chip"
            :class="{ on: mines.indexOf(t) > -1 }"
            @click="toggle(t)"
          >{{ t }}</text>
        </view>
      </view>

      <view class="card custom">
        <text class="sec">✍️ 自定义雷点</text>
        <input
          v-model="customText"
          class="input"
          placeholder="还有什么你介意的事？写下来"
          confirm-type="done"
          @confirm="addCustom"
        />
        <view class="btn btn-ghost btn-sm add" @click="addCustom">添加</view>
        <view v-for="t in customList" :key="t" class="row custom-line">
          <text class="tag tag-pink grow">{{ t }}</text>
          <text class="f22 t3" @click="toggle(t)">移除</text>
        </view>
      </view>

      <view class="card rules">
        <text class="sec">🛡️ 你的专属相处约定（会展示给搭子看）</text>
        <view v-for="r in myRules" :key="r.tag" class="rule-line">
          <text class="f24 t2">· {{ r.rule }}</text>
        </view>
        <text v-if="!myRules.length" class="f22 t3">还没有选择雷点，勾几个让匹配更准确吧</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import TalaNav from '../../components/TalaNav.vue'
import { MINE_GROUPS, MINE_QUICK, MINE_TAGS, MINE_TO_RULE } from '../../mock/taxonomy.js'
import { RESEARCH_STATS } from '../../mock/userResearch.js'
import * as store from '../../store/index.js'

const groups = MINE_GROUPS
const quick = MINE_QUICK
const mines = ref((store.state.me.mines || []).slice())
const customText = ref('')

/** 真实高频雷点榜（频次来自 36 份用户自述） */
const MAX_REAL = (RESEARCH_STATS.mines[0] && RESEARCH_STATS.mines[0].count) || 1
const realRows = RESEARCH_STATS.mines.slice(0, 8).map(function (r) {
  return { tag: r.tag, count: r.count, heat: Math.max(8, Math.round(r.count / MAX_REAL * 100)) }
})

function goResearch() {
  uni.navigateTo({ url: '/pages/research/research' })
}

const customList = computed(function () {
  return mines.value.filter(function (t) { return MINE_TAGS.indexOf(t) === -1 })
})

const myRules = computed(function () {
  return mines.value.map(function (t) {
    return { tag: t, rule: MINE_TO_RULE[t] || ('请避开：' + t) }
  })
})

function persist() {
  store.state.me.mines = mines.value.slice()
  store.commit()
}

function toggle(t) {
  const i = mines.value.indexOf(t)
  if (i > -1) mines.value.splice(i, 1)
  else mines.value.push(t)
  persist()
}

function addCustom() {
  const t = (customText.value || '').trim()
  if (!t) return
  if (mines.value.indexOf(t) === -1) mines.value.push(t)
  customText.value = ''
  persist()
  uni.showToast({ title: '已加入避雷清单', icon: 'none' })
}
</script>

<style scoped>
.hero {
  margin: 12rpx 0 24rpx;
  padding: 30rpx 28rpx;
  border-radius: var(--r-card);
  background: var(--pink-soft);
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
}

.quick,
.grp,
.custom,
.rules {
  padding: 26rpx;
  margin-bottom: 24rpx;
}

.sec {
  font-size: 26rpx;
  font-weight: 700;
  color: var(--t1);
  margin-bottom: 18rpx;
}

.add {
  margin-top: 16rpx;
  width: 180rpx;
}

.custom-line {
  margin-top: 14rpx;
}

.rule-line {
  margin-bottom: 10rpx;
}

.real {
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-bottom: 16rpx;
}

.real-name {
  width: 230rpx;
  font-size: 26rpx;
  color: var(--t2);
}

.real-track {
  height: 4rpx;
}

.real-num {
  width: 100rpx;
  text-align: right;
}

.real-add {
  width: 46rpx;
  text-align: right;
  color: var(--taro-deep);
  font-size: 28rpx;
}

.real-hint {
  display: block;
  margin-top: 6rpx;
}
</style>
