<template>
  <view class="nav">
    <view :style="{ height: statusBar + 'px' }"></view>
    <view class="nav-bar">
      <view v-if="back" class="nav-back" @click="goBack">
        <text class="nav-back-ico">‹</text>
      </view>
      <view class="grow nav-title" :class="{ 'nav-title-lg': large }">
        <text class="nav-title-text">{{ title }}</text>
        <text v-if="subtitle" class="nav-sub">{{ subtitle }}</text>
      </view>
      <slot name="right"></slot>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  title: { type: String, default: '' },
  subtitle: { type: String, default: '' },
  back: { type: Boolean, default: false },
  large: { type: Boolean, default: false }
})

const statusBar = ref(20)
try {
  const info = uni.getSystemInfoSync()
  statusBar.value = info.statusBarHeight || 20
} catch (e) {}

function goBack() {
  const pages = getCurrentPages()
  if (pages.length > 1) uni.navigateBack()
  else uni.redirectTo({ url: '/pages/index/index' })
}
</script>

<style scoped>
.nav {
  position: sticky;
  top: 0;
  z-index: 20;
  background: var(--bg);
}

.nav-bar {
  height: 88rpx;
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0 28rpx;
}

.nav-back {
  width: 56rpx;
  height: 56rpx;
  border-radius: 20rpx;
  background: var(--fill);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 14rpx;
}

.nav-back-ico {
  font-size: 40rpx;
  color: var(--taro-deep);
  margin-top: -6rpx;
}

.nav-title {
  display: flex;
  flex-direction: column;
}

.nav-title-text {
  font-size: 40rpx;
  font-weight: 700;
  color: var(--t1);
  line-height: 1.3;
}

.nav-title-lg .nav-title-text {
  font-size: 44rpx;
}

.nav-sub {
  font-size: 24rpx;
  color: var(--t3);
  margin-top: 2rpx;
}
</style>
