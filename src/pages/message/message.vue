<template>
  <view class="page">
    <tala-nav title="消息" subtitle="不催你，只是留了句话" large></tala-nav>

    <view class="pad">
      <view class="warm">
        <text class="warm-ico">🕯️</text>
        <view class="grow">
          <text class="h3 warm-text">{{ summary }}</text>
          <text class="cap">回不回都由你，她岛不会催</text>
        </view>
        <view v-if="unread > 0" class="btn btn-ghost btn-sm" @click="markSeen">我看到了</view>
      </view>

      <view v-if="orderConvs.length" class="section">
        <text class="sec-title">进行中的陪伴</text>
        <view v-for="c in orderConvs" :key="c.id" class="conv card" @click="open(c)">
          <view class="avatar-wrap">
            <view class="avatar">{{ c.avatar }}</view>
            <view v-if="c.hasNew" class="dot"></view>
          </view>
          <view class="grow ccol">
            <view class="row between">
              <text class="cname ellipsis">{{ c.name }}</text>
              <text class="cap">{{ timeText(c.lastTime) }}</text>
            </view>
            <text class="cap svc-line">{{ c.serviceName }} · {{ c.game }}</text>
            <text class="body ellipsis">{{ c.lastMsg }}</text>
            <text v-if="c.warmLine" class="cap warm-line">{{ c.warmLine }}</text>
          </view>
        </view>
      </view>

      <view class="section">
        <text class="sec-title">陪你说话的人</text>
        <view v-for="c in chatConvs" :key="c.id" class="conv card" @click="open(c)">
          <view class="avatar-wrap">
            <view class="avatar">{{ c.avatar }}</view>
            <view v-if="c.hasNew" class="dot"></view>
          </view>
          <view class="grow ccol">
            <view class="row between">
              <text class="cname ellipsis">{{ c.name }}</text>
              <text class="cap">{{ timeText(c.lastTime) }}</text>
            </view>
            <text class="body ellipsis">{{ c.lastMsg }}</text>
            <text v-if="c.warmLine" class="cap warm-line">{{ c.warmLine }}</text>
          </view>
        </view>

        <view v-if="!chatConvs.length && !orderConvs.length" class="empty">
          <text class="empty-ico">🫧</text>
          <text>还没有会话，去找个人陪你慢慢玩吧</text>
        </view>
      </view>
    </view>

    <tala-tabbar current="message"></tala-tabbar>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import TalaNav from '../../components/TalaNav.vue'
import TalaTabbar from '../../components/TalaTabbar.vue'
import * as store from '../../store/index.js'
import { timeAgo } from '../../utils/format.js'

const convs = ref([])

const summary = computed(function () {
  return store.warmSummary()
})

const unread = computed(function () {
  return store.unreadConvCount()
})

const orderConvs = computed(function () {
  return convs.value.filter(function (c) { return c.kind === 'order' })
})

const chatConvs = computed(function () {
  return convs.value.filter(function (c) { return c.kind !== 'order' })
})

function timeText(t) {
  return timeAgo(t)
}

function open(c) {
  uni.navigateTo({ url: '/pages/chat/chat?id=' + c.id })
}

function markSeen() {
  store.markAllSeen()
  convs.value = store.getConversations()
  uni.showToast({ title: '好，先放着也没关系', icon: 'none' })
}

onShow(function () {
  convs.value = store.getConversations()
})
</script>

<style scoped>
.warm {
  margin-top: 12rpx;
  background: var(--taro-soft);
  border-radius: var(--r-card);
  padding: 24rpx 26rpx;
  display: flex;
  flex-direction: row;
  align-items: center;
}

.warm-ico {
  font-size: 40rpx;
  margin-right: 18rpx;
}

.warm-text {
  display: block;
}

.section {
  margin-top: 36rpx;
}

.sec-title {
  font-size: 24rpx;
  color: var(--t3);
  margin-bottom: 16rpx;
  display: block;
}

.conv {
  padding: 22rpx;
  margin-bottom: 18rpx;
  display: flex;
  flex-direction: row;
}

.avatar-wrap {
  position: relative;
  margin-right: 20rpx;
}

.avatar {
  width: 84rpx;
  height: 84rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 38rpx;
  background: var(--taro-soft);
  color: var(--taro-deep);
}

/* 弱化提醒：浅紫小圆点，不用刺眼红点 */
.dot {
  position: absolute;
  top: 0;
  right: 0;
  width: 14rpx;
  height: 14rpx;
  border-radius: 50%;
  background: var(--taro);
  border: 3rpx solid #fff;
}

.ccol {
  display: flex;
  flex-direction: column;
}

.cname {
  font-size: 30rpx;
  font-weight: 700;
  color: var(--t1);
}

.svc-line {
  margin: 4rpx 0 6rpx;
}

.warm-line {
  margin-top: 8rpx;
  color: var(--taro-deep);
}
</style>
