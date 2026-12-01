<template>
  <view class="page">
    <tala-nav :back="true" :title="c.name || '陪玩主页'"></tala-nav>

    <block v-if="c.id">
      <view class="hero">
        <view class="row hero-top">
          <view class="avatar avatar-lg">{{ c.avatar }}</view>
          <view class="grow ccol">
            <view class="row">
              <text class="hname">{{ c.name }}</text>
              <text class="htag">{{ c.mbti }}</text>
            </view>
            <text class="f24 hsub">{{ c.vibe }} · {{ c.city }} · {{ c.age }} 岁</text>
            <view class="row hfr">
              <text class="htag2">{{ c.friendlyIcon }} {{ c.friendlyName }}</text>
              <text class="htag2">{{ c.levelInfo ? c.levelInfo.icon : '🕊️' }} {{ c.levelInfo ? c.levelInfo.name : '初岛之光' }}</text>
            </view>
          </view>
        </view>
        <text class="f22 hsub2">🎙️ {{ c.voice }} · ⭐ {{ c.rating }} · 陪伴 {{ c.orderCount }} 次</text>
      </view>

      <view class="pad">
        <text class="intro">{{ c.intro }}</text>
        <view class="wrap tag-wrap">
          <text v-for="(t, i) in c.tags" :key="i" class="tag tag-pink">{{ t }}</text>
        </view>

        <!-- V2：同频度分析报告 -->
        <view v-if="report" class="sec sync">
          <view class="row between">
            <text class="sec-title">你们的同频度</text>
            <text class="sync-num">{{ report.total }}%</text>
          </view>
          <text class="f24 t2 reason">{{ report.reason }}</text>

          <view v-for="p in report.parts" :key="p.key" class="dim">
            <text class="f22 dim-name">{{ p.icon }} {{ p.name }} · {{ p.weight }}%</text>
            <view class="dim-track">
              <view class="dim-fill" :style="{ width: p.score + '%' }"></view>
            </view>
            <text class="f22 dim-score">{{ Math.round(p.score) }}</text>
          </view>

          <view class="sync-block">
            <text class="f24 bold">契合点</text>
            <view v-for="(t, i) in report.highlight" :key="'h' + i" class="sync-line">
              <text class="f24 t2">· {{ t }}</text>
            </view>
          </view>

          <view v-if="report.risks.length" class="sync-block">
            <text class="f24 bold">需要注意的差异</text>
            <view v-for="(t, i) in report.risks" :key="'r' + i" class="sync-line">
              <text class="f24 t2">· {{ t }}</text>
            </view>
          </view>

          <view class="sync-block">
            <text class="f24 bold">建议的开局方式</text>
            <view class="row wrap">
              <text v-for="(o, i) in report.opening" :key="i" class="chip on">{{ o.icon }} {{ o.name }}</text>
            </view>
            <text class="f22 t2 open-desc">{{ report.opening.length ? report.opening[0].desc : '' }}</text>
          </view>

          <view class="sync-block guard">
            <text class="f24 bold">🛡️ 避雷提醒</text>
            <view v-for="(g, i) in report.guards" :key="i" class="sync-line">
              <text class="f24 t2">· {{ g }}</text>
            </view>
          </view>

          <view v-if="report.blockHits.length" class="sync-block blocked">
            <text class="f24 bold">⛔ 雷点冲突</text>
            <view v-for="(b, i) in report.blockHits" :key="i" class="sync-line">
              <text class="f24 t2">· {{ b.text }}</text>
            </view>
          </view>
        </view>

        <!-- 她的标签档案 -->
        <view v-if="c.expect && c.expect.length" class="sec">
          <text class="sec-title">她的陪伴定位与雷点</text>
          <view class="row wrap">
            <text v-for="k in c.expect" :key="k" class="tag tag-purple">{{ typeName(k) }}</text>
          </view>
          <view class="row wrap">
            <text v-for="(t, i) in c.commStyle" :key="'cs' + i" class="tag">{{ t }}</text>
          </view>
          <view class="row wrap">
            <text v-for="(t, i) in c.mines" :key="'m' + i" class="tag tag-pink">介意：{{ t }}</text>
          </view>
        </view>

        <!-- 服务 -->
        <view class="sec">
          <text class="sec-title">她的陪伴服务</text>
          <view v-for="s in c.services" :key="s.id" class="svc" @click="goOrder(s)">
            <view class="row between">
              <text class="svc-name">{{ s.name }}</text>
              <text class="price">¥{{ s.price }}/{{ s.unit }}</text>
            </view>
            <text class="f24 t2">{{ s.desc }}</text>
          </view>
        </view>

        <!-- 评价 -->
        <view class="sec">
          <text class="sec-title">姐妹们怎么说</text>
          <view v-for="r in c.reviews" :key="r.id" class="review">
            <view class="row">
              <view class="avatar avatar-sm" :style="{ background: r.avatarBg }">{{ r.avatar }}</view>
              <text class="f26 bold grow">{{ r.user }}</text>
              <text class="f22 t3">{{ r.game }}</text>
            </view>
            <text class="f24 t2 rcontent">{{ r.content }}</text>
          </view>
          <view v-if="!c.reviews.length" class="f24 t3">还没有评价，等第一个被她接住的你。</view>
        </view>

        <!-- 手记 -->
        <view class="sec">
          <text class="sec-title">她的陪伴手记</text>
          <view v-for="j in journals" :key="j.id" class="journal">
            <text class="f26 bold">{{ j.title }}</text>
            <text class="f24 t2 jcontent clamp2">{{ j.content }}</text>
            <text class="f22 t3">❤ {{ j.likes }} · {{ timeText(j.time) }}</text>
          </view>
          <view v-if="!journals.length" class="f24 t3">她还没写手记。</view>
        </view>
      </view>

      <view class="footbar safe-bottom">
        <view class="btn btn-ghost foot-btn" @click="chat">先聊聊</view>
        <view class="btn btn-primary foot-btn" @click="goOrder(c.services[0])">找她搭伴</view>
      </view>
    </block>

    <view v-else class="empty">
      <text class="empty-ico">🫧</text>
      <text>没有找到这位陪玩</text>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import TalaNav from '../../components/TalaNav.vue'
import * as store from '../../store/index.js'
import { timeAgo } from '../../utils/format.js'

const c = ref({})
const journals = ref([])
const report = ref(null)

const cId = ref('')

function typeName(key) {
  const map = {
    pure: '纯游戏搭子', chill: '佛系陪伴', talk: '连麦唠嗑型', hang: '挂机陪伴型',
    story: '剧情同好', long: '长期固定搭子', casual: '随缘玩伴', life: '什么都聊', nocp: '不找 CP / 不奔现'
  }
  return map[key] || key
}

function timeText(t) {
  return timeAgo(t)
}

function chat() {
  const conv = store.ensureConversation(c.value.id, c.value.name, c.value.avatar, c.value.avatarBg)
  uni.navigateTo({ url: '/pages/chat/chat?id=' + conv.id })
}

function goOrder(s) {
  if (!s) {
    uni.showToast({ title: '她还没有上架服务', icon: 'none' })
    return
  }
  uni.navigateTo({
    url:
      '/pages/confirm/confirm?id=' + c.value.id + '&sid=' + s.id + '&price=' + s.price +
      '&name=' + encodeURIComponent(s.name) + '&game=' + encodeURIComponent(s.game || c.value.games[0] || '')
  })
}

onLoad(function (options) {
  const id = (options && options.id) || ''
  cId.value = id
  const item = store.getCompanion(id)
  c.value = item || {}
  if (item) {
    journals.value = store.allJournals().filter(function (j) { return j.companionId === id })
    report.value = store.syncReport(id)
  }
})
</script>

<style scoped>
.hero {
  margin: 12rpx 28rpx 0;
  padding: 32rpx;
  border-radius: var(--r-card);
  background: var(--taro-soft);
}

.hero-top {
  align-items: center;
}

.ccol {
  display: flex;
  flex-direction: column;
}

.hname {
  font-size: 40rpx;
  font-weight: 700;
  color: var(--t1);
  margin-right: 14rpx;
}

.htag {
  font-size: 22rpx;
  color: var(--taro-deep);
  background: #fff;
  padding: 4rpx 16rpx;
  border-radius: 12rpx;
  margin-bottom: 0;
}

.hsub {
  color: var(--t2);
  margin-top: 8rpx;
}

.hfr {
  margin-top: 10rpx;
}

.htag2 {
  font-size: 22rpx;
  color: var(--taro-deep);
  background: #fff;
  padding: 6rpx 16rpx;
  border-radius: 12rpx;
  margin-right: 12rpx;
  margin-bottom: 0;
}

.hsub2 {
  display: block;
  margin-top: 20rpx;
  color: var(--t2);
}

.intro {
  display: block;
  margin-top: 28rpx;
  font-size: 26rpx;
  color: var(--t2);
  line-height: 1.7;
}

.tag-wrap {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  margin-top: 16rpx;
}

.sec {
  margin-top: 40rpx;
}

.sec-title {
  font-size: 30rpx;
  font-weight: 700;
  color: var(--t1);
  display: block;
  margin-bottom: 18rpx;
}

/* ---------- 同频度报告 ---------- */
.sync {
  background: var(--card);
  border: 1rpx solid var(--card-border);
  border-radius: 30rpx;
  padding: 26rpx;
  box-shadow: var(--shadow);
}

.sync-num {
  font-size: 44rpx;
  font-weight: 700;
  color: var(--primary);
}

.reason {
  display: block;
  margin: 8rpx 0 20rpx;
  line-height: 1.6;
}

.dim {
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-bottom: 14rpx;
}

.dim-name {
  width: 210rpx;
  color: var(--t2);
}

.dim-track {
  flex: 1;
  height: 10rpx;
  border-radius: 10rpx;
  background: var(--fill);
  overflow: hidden;
}

.dim-fill {
  height: 10rpx;
  border-radius: 10rpx;
  background: var(--taro);
}

.dim-score {
  width: 56rpx;
  text-align: right;
  color: var(--primary);
  font-weight: 600;
}

.sync-block {
  margin-top: 24rpx;
  padding-top: 18rpx;
  border-top: 1rpx solid var(--line);
}

.sync-line {
  margin-top: 8rpx;
}

.open-desc {
  display: block;
  margin-top: 12rpx;
}

.guard,
.blocked {
  background: var(--pink-soft);
  border-radius: 20rpx;
  padding: 20rpx;
  border-top: none;
}

.svc {
  background: var(--card);
  border: 1rpx solid var(--card-border);
  border-radius: 26rpx;
  padding: 24rpx;
  margin-bottom: 18rpx;
  box-shadow: var(--shadow);
}

.svc-name {
  font-size: 28rpx;
  font-weight: 700;
  color: var(--t1);
}

.price {
  font-size: 30rpx;
  font-weight: 700;
  color: var(--primary);
}

.review {
  background: var(--card);
  border: 1rpx solid var(--card-border);
  border-radius: 26rpx;
  padding: 22rpx;
  margin-bottom: 18rpx;
}

.rcontent {
  display: block;
  margin-top: 12rpx;
  line-height: 1.6;
}

.journal {
  background: var(--card);
  border: 1rpx solid var(--card-border);
  border-radius: 26rpx;
  padding: 22rpx;
  margin-bottom: 18rpx;
}

.jcontent {
  display: block;
  margin: 10rpx 0;
  line-height: 1.6;
}

.footbar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 20rpx 28rpx calc(20rpx + env(safe-area-inset-bottom));
  background: var(--bar);
  border-top: 1rpx solid var(--line);
  display: flex;
  flex-direction: row;
}

.foot-btn {
  flex: 1;
  margin: 0 10rpx;
}
</style>
