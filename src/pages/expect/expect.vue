<template>
  <view class="page">
    <view class="aurora"></view>

    <tala-nav title="我想找什么样的搭子" subtitle="提前对齐期待，相处就轻松了" back></tala-nav>

    <view class="pad">
      <view class="hero">
        <text class="hero-title">先说清期待，再开始认识</text>
        <text class="hero-sub">你选的每一项，都会进入「关系期待」匹配权重（占比 20%）</text>
      </view>

      <view class="card item-box">
        <view
          v-for="o in options"
          :key="o.key"
          class="item"
          :class="{ 'item-on': picked.indexOf(o.key) > -1 }"
          @click="pick(o)"
        >
          <text class="item-ico">{{ o.icon }}</text>
          <view class="grow">
            <text class="item-name">{{ o.name }}</text>
            <text class="f22 t3">{{ o.desc }}</text>
            <text v-if="countOf(o.key)" class="item-count">36 位真实自述里，{{ countOf(o.key) }} 人想找这种关系</text>
          </view>
          <text class="item-tick">{{ picked.indexOf(o.key) > -1 ? '✓' : '' }}</text>
        </view>
      </view>

      <view class="tip">
        <text class="tip-title">🫧 为什么先选这个？</text>
        <text class="f24 t2">一方想找长期固定、一方只想随缘玩，兴趣再像也容易尴尬。关系期待一致，后面的交流才会顺。</text>
        <text class="f24 t2 link" @click="goResearch">看看 36 份真实自述里，大家都在找什么 ›</text>
      </view>
    </view>

    <view class="pad foot">
      <view class="btn btn-primary" @click="save">保存，按这个期待匹配</view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import TalaNav from '../../components/TalaNav.vue'
import { EXPECT_OPTIONS } from '../../mock/taxonomy.js'
import { RESEARCH_STATS } from '../../mock/userResearch.js'
import * as store from '../../store/index.js'

const options = EXPECT_OPTIONS
const picked = ref((store.state.me.expect || []).slice())
const count = computed(function () { return picked.value.length })

/** 真实自述里的选择人数（让用户看到「大部分人怎么选」） */
const realCount = {}
RESEARCH_STATS.expect.forEach(function (r) { realCount[r.tag] = r.count })

function countOf(key) {
  return realCount[key] || 0
}

function goResearch() {
  uni.navigateTo({ url: '/pages/research/research' })
}

function pick(o) {
  const i = picked.value.indexOf(o.key)
  if (i > -1) picked.value.splice(i, 1)
  else picked.value.push(o.key)
}

function save() {
  store.state.me.expect = picked.value.slice()
  store.commit()
  uni.showToast({ title: count.value ? '已记录你的期待' : '可以先选一个', icon: 'none' })
  setTimeout(function () { uni.navigateBack() }, 600)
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
}

.item-box {
  padding: 8rpx 8rpx;
}

.item {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 22rpx 20rpx;
  border-radius: 22rpx;
  margin: 8rpx 0;
  background: var(--fill);
  border: 1rpx solid var(--line);
}

.item-on {
  background: var(--taro-soft);
  border: 1rpx solid rgba(124, 58, 237, 0.3);
}

.item-ico {
  font-size: 36rpx;
  margin-right: 18rpx;
}

.item-name {
  font-size: 26rpx;
  font-weight: 600;
  color: var(--t1);
}

.item-tick {
  color: var(--primary);
  font-size: 30rpx;
  font-weight: 700;
  margin-left: 12rpx;
}

.tip {
  margin-top: 28rpx;
}

.item-count {
  display: block;
  margin-top: 6rpx;
  font-size: 22rpx;
  color: var(--taro-deep);
}

.tip-title {
  font-size: 26rpx;
  font-weight: 700;
  color: #c9739a;
  margin-bottom: 10rpx;
}

.link {
  display: block;
  margin-top: 14rpx;
  color: var(--taro-deep);
}

.foot {
  margin-top: 40rpx;
}
</style>
