<template>
  <view class="page">
    <view class="aurora"></view>

    <tala-nav :title="greeting" subtitle="慢慢来，这里都是同频的人" large>
      <template #right>
        <view class="pub-btn" @click="goPublish">
          <text class="pub-text">＋ 发布</text>
        </view>
      </template>
    </tala-nav>

    <!-- 首屏：浅紫底色块 + 左对齐文字 -->
    <view class="pad">
      <view class="hero">
        <text class="h1 hero-title">找一个舒服的游戏搭子</text>
        <text class="hero-sub">慢慢熟悉也没关系</text>
        <text class="cap hero-tip">不被说菜，不被催进度，不被要求秒回</text>
      </view>
    </view>

    <!-- 陪伴类型：4 个并排小卡片 -->
    <view class="pad">
      <view class="need-row">
        <view
          v-for="(n, i) in needs"
          :key="n.key"
          class="need"
          :class="'need-' + (i % 4)"
          @click="pickNeed(n)"
        >
          <text class="need-ico">{{ n.icon }}</text>
          <text class="need-name">{{ n.name }}</text>
        </view>
      </view>
    </view>

    <!-- 慢热匹配模式：浅紫横条 -->
    <view class="pad">
      <view class="slow-bar" @click="toggleSlowWarm">
        <text class="slow-ico">🐌</text>
        <view class="grow">
          <text class="h3 slow-name">慢热匹配模式</text>
          <text class="cap">优先推荐同样慢热的人，开局不催你说话</text>
        </view>
        <view class="switch" :class="{ 'switch-on': slowWarm }">
          <view class="knob" :class="{ 'knob-on': slowWarm }"></view>
        </view>
      </view>
    </view>

    <!-- 三个功能入口 -->
    <view class="pad">
      <view class="entry-row">
        <view class="entry" @click="go('expect')">
          <text class="entry-ico">🤝</text>
          <text class="entry-name">关系期待</text>
        </view>
        <view class="entry" @click="go('block')">
          <text class="entry-ico">⚠️</text>
          <text class="entry-name">避雷清单</text>
        </view>
        <view class="entry" @click="go('commquiz')">
          <text class="entry-ico">💬</text>
          <text class="entry-name">风格测试</text>
        </view>
      </view>
    </view>

    <!-- 真实用户洞察入口 -->
    <view class="pad">
      <view class="insight" @click="go('research')">
        <text class="insight-ico">📖</text>
        <view class="grow">
          <text class="h3">36 位真实女生的自述里</text>
          <text class="cap">最介意「冷暴力」和「已读不回」，最想要「有回应」和「被包容」</text>
        </view>
        <text class="cap">看看 ›</text>
      </view>
    </view>

    <!-- 同频推荐 -->
    <view class="pad section">
      <view class="row between sec-head">
        <text class="h2">和你同频的人</text>
        <text class="cap">按相处感匹配，不按技术排序</text>
      </view>
      <scroll-view class="rec-scroll" scroll-x :show-scrollbar="false">
        <view class="rec-row">
          <view v-for="c in recommends" :key="c.id" class="rec-item">
            <companion-card :c="c"></companion-card>
          </view>
        </view>
      </scroll-view>
    </view>

    <!-- 陪伴手记 -->
    <view class="pad section">
      <view class="row between sec-head">
        <text class="h2">今晚的陪伴手记</text>
        <text class="cap">来自陪玩师的日常</text>
      </view>
      <view
        v-for="j in journals"
        :key="j.id"
        class="journal card"
        @click="openCompanion(j.companionId)"
      >
        <view class="row jhead">
          <text class="tag tag-apricot jtag">{{ j.tags[0] }}</text>
          <text class="cap grow">{{ timeText(j.time) }}</text>
        </view>
        <text class="h3 jtitle">{{ j.title }}</text>
        <text class="body clamp2 jcontent">{{ j.content }}</text>
        <view class="row jfoot">
          <view class="avatar avatar-sm">{{ j.author.avatar }}</view>
          <text class="cap grow">{{ j.author.name }} · {{ j.game }}</text>
          <text class="cap">❤ {{ j.likes }}</text>
        </view>
      </view>
    </view>

    <!-- 她岛公约 -->
    <view class="pad section">
      <view class="pledge card">
        <text class="h3">🌿 我们都默认这样做，会更舒服哦</text>
        <view v-for="(p, i) in pledge" :key="i" class="prow">
          <text class="dot">·</text>
          <text class="body grow">{{ p }}</text>
        </view>
      </view>
    </view>

    <tala-tabbar current="index"></tala-tabbar>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onMounted } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import TalaNav from '../../components/TalaNav.vue'
import TalaTabbar from '../../components/TalaTabbar.vue'
import CompanionCard from '../../components/CompanionCard.vue'
import * as mock from '../../mock/index.js'
import * as store from '../../store/index.js'
import { timeAgo } from '../../utils/format.js'

/** 陪伴类型：纯逛风景 - 小树苗 / 剧情唠嗑 - 对话气泡 / 深夜哄睡 - 弯月亮 / 休闲摸鱼 - 爆米花 */
const needs = mock.COMPANION_NEEDS.slice(0, 4).map(function (n, i) {
  const icons = ['🌱', '💬', '🌙', '🍿']
  return Object.assign({}, n, { icon: icons[i] })
})
const recommends = ref([])
const journals = ref([])
const slowWarm = ref(false)
const pledge = mock.GIRL_PLEDGE

const greeting = computed(function () {
  const h = new Date().getHours()
  if (h < 6) return '夜深了'
  if (h < 11) return '早安'
  if (h < 18) return '午后好'
  return '晚上好'
})

function refresh() {
  slowWarm.value = store.matchOptions().slowWarm
  recommends.value = store.recommendCompanions(6)
  journals.value = store.allJournals().slice(0, 2)
}

function timeText(t) {
  return timeAgo(t)
}

function pickNeed(n) {
  uni.navigateTo({ url: '/pages/order/order?need=' + n.key })
}

function toggleSlowWarm() {
  slowWarm.value = store.setSlowWarm(!slowWarm.value)
  recommends.value = store.recommendCompanions(6)
  uni.showToast({
    title: slowWarm.value ? '已开启，先挂机再慢慢说话' : '已关闭慢热模式',
    icon: 'none'
  })
}

function go(page) {
  uni.navigateTo({ url: '/pages/' + page + '/' + page })
}

function openCompanion(id) {
  if (!id) return
  uni.navigateTo({ url: '/pages/companion/companion?id=' + id })
}

function goPublish() {
  uni.navigateTo({ url: '/pages/publish/publish' })
}

onMounted(function () {
  if (!store.hasOnboarded()) uni.redirectTo({ url: '/pages/onboard/onboard' })
  refresh()
})

onShow(function () {
  refresh()
})
</script>

<style scoped>
.pub-btn {
  height: 64rpx;
  padding: 0 26rpx;
  border-radius: 20rpx;
  background: var(--taro-soft);
  color: var(--taro-deep);
  display: flex;
  align-items: center;
  justify-content: center;
}

.pub-text {
  color: var(--taro-deep);
  font-size: 26rpx;
  font-weight: 600;
}

.hero {
  margin-top: 12rpx;
  padding: 32rpx 28rpx;
  border-radius: var(--r-card);
  background: var(--taro-soft);
}

.hero-title {
  display: block;
}

.hero-sub {
  display: block;
  margin-top: 8rpx;
  font-size: 32rpx;
  font-weight: 600;
  color: var(--taro-deep);
}

.hero-tip {
  display: block;
  margin-top: 14rpx;
}

.need-row {
  margin-top: 28rpx;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
}

.need {
  width: 160rpx;
  padding: 24rpx 0 20rpx;
  border-radius: 20rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.need-0 {
  background: var(--taro-soft);
}
.need-1 {
  background: var(--mint-soft);
}
.need-2 {
  background: var(--apricot-soft);
}
.need-3 {
  background: var(--pink-soft);
}

.need-ico {
  font-size: 40rpx;
}

.need-name {
  margin-top: 10rpx;
  font-size: 25rpx;
  color: var(--t2);
}

.slow-bar {
  margin-top: 28rpx;
  padding: 24rpx 26rpx;
  border-radius: var(--r-card);
  background: var(--taro-soft);
  display: flex;
  flex-direction: row;
  align-items: center;
}

.slow-ico {
  font-size: 34rpx;
  margin-right: 18rpx;
}

.slow-name {
  display: block;
}

.switch {
  width: 80rpx;
  height: 44rpx;
  border-radius: 44rpx;
  background: #ded7f0;
  padding: 4rpx;
  display: flex;
  flex-direction: row;
}

.switch-on {
  background: var(--taro);
}

.knob {
  width: 36rpx;
  height: 36rpx;
  border-radius: 50%;
  background: #fff;
}

.knob-on {
  margin-left: 36rpx;
}

.entry-row {
  margin-top: 24rpx;
  display: flex;
  flex-direction: row;
  border: 2rpx solid var(--line);
  border-radius: var(--r-card);
  background: var(--card);
}

.entry {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 28rpx 0;
}

.entry + .entry {
  border-left: 2rpx solid var(--line);
}

.entry-ico {
  font-size: 34rpx;
  opacity: 0.9;
}

.entry-name {
  margin-top: 10rpx;
  font-size: 26rpx;
  color: var(--t2);
}

.section {
  margin-top: 44rpx;
}

.sec-head {
  margin-bottom: 20rpx;
}

.rec-scroll {
  width: 100%;
  white-space: nowrap;
}

.rec-row {
  display: inline-flex;
  flex-direction: row;
}

.rec-item {
  width: 560rpx;
  margin-right: 8rpx;
}

.journal {
  padding: 24rpx;
  margin-bottom: 20rpx;
}

.jhead {
  margin-bottom: 14rpx;
}

.jtag {
  margin-bottom: 0;
}

.jtitle {
  display: block;
}

.jcontent {
  display: block;
  margin-top: 10rpx;
}

.jfoot {
  margin-top: 18rpx;
}

.insight {
  margin-top: 24rpx;
  padding: 22rpx 26rpx;
  border-radius: var(--r-card);
  background: var(--pink-soft);
  display: flex;
  flex-direction: row;
  align-items: center;
}

.insight-ico {
  font-size: 32rpx;
  margin-right: 18rpx;
}

.pledge {
  padding: 26rpx 28rpx;
}

.prow {
  display: flex;
  flex-direction: row;
  margin-top: 8rpx;
}

.dot {
  color: var(--t3);
  margin-right: 10rpx;
  font-size: 28rpx;
}
</style>
