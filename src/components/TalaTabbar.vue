<template>
  <view class="tabbar safe-bottom">
    <view
      v-for="item in items"
      :key="item.key"
      class="tab"
      :class="{ on: item.key === current }"
      @click="go(item)"
    >
      <text class="tab-ico">{{ item.icon }}</text>
      <text class="tab-text">{{ item.text }}</text>
      <view v-if="item.key === 'message' && unread > 0" class="tab-dot"></view>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { unreadConvCount } from '../store/index.js'

const props = defineProps({
  current: { type: String, default: 'index' }
})

/** 图标语义：推荐 - 小岛 / 社区 - 对话框 / 点单 - 蝴蝶结 / 消息 - 圆泡泡 / 我的 - 小月亮 */
const items = [
  { key: 'index', text: '推荐', icon: '🏝️', url: '/pages/index/index' },
  { key: 'community', text: '社区', icon: '💬', url: '/pages/community/community' },
  { key: 'order', text: '点单', icon: '🎀', url: '/pages/order/order' },
  { key: 'message', text: '消息', icon: '🫧', url: '/pages/message/message' },
  { key: 'profile', text: '我的', icon: '🌙', url: '/pages/profile/profile' }
]

const unread = computed(function () {
  return unreadConvCount()
})

function go(item) {
  if (item.key === props.current) return
  uni.redirectTo({ url: item.url })
}
</script>

<style scoped>
.tabbar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  height: calc(96rpx + env(safe-area-inset-bottom));
  padding-bottom: env(safe-area-inset-bottom);
  background: var(--bar);
  border-top: 2rpx solid var(--line);
  display: flex;
  flex-direction: row;
  align-items: center;
  z-index: 99;
}

.tab {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
}

.tab-ico {
  font-size: 32rpx;
  opacity: 0.45;
}

.tab-text {
  font-size: 20rpx;
  color: var(--t3);
  margin-top: 4rpx;
}

.tab.on .tab-ico {
  opacity: 1;
}

.tab.on .tab-text {
  color: var(--taro-deep);
  font-weight: 600;
}

/* 弱化提醒：浅紫小圆点，不用红点制造焦虑 */
.tab-dot {
  position: absolute;
  top: 6rpx;
  right: 50%;
  margin-right: -32rpx;
  width: 12rpx;
  height: 12rpx;
  border-radius: 50%;
  background: var(--taro);
}
</style>
