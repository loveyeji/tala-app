<template>
  <view class="ncard" @click="open">
    <view class="cover" :style="{ background: cover, height: height + 'rpx' }">
      <text class="cover-game">{{ note.game }}</text>
    </view>
    <view class="nbody">
      <text class="ntitle clamp2">{{ note.title }}</text>
      <view class="row nfoot">
        <view class="avatar avatar-sm">{{ note.author.avatar }}</view>
        <text class="cap ellipsis grow">{{ note.author.name }}</text>
        <text class="cap">❤ {{ likeText }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  note: { type: Object, required: true }
})

/* 封面统一为低饱和纸感底色，避免每张卡片不同高饱和渐变 */
const PALETTE = [
  '#EDE7F9', '#F7E9EF', '#FAEEE1', '#E6F2EC', '#E9EEF8', '#F3EBF6'
]

const cover = computed(function () {
  const seed = String(props.note.id || props.note.title || 'x')
  let n = 0
  for (let i = 0; i < seed.length; i++) n += seed.charCodeAt(i)
  return PALETTE[n % PALETTE.length]
})

const height = computed(function () {
  return Math.round(280 * (props.note.ratio || 1))
})

const likeText = computed(function () {
  const n = props.note.likes || 0
  return n > 999 ? (n / 1000).toFixed(1) + 'k' : n
})

function open() {
  uni.navigateTo({ url: '/pages/note/note?id=' + props.note.id })
}
</script>

<style scoped>
.ncard {
  background: var(--card);
  border: 1rpx solid var(--card-border);
  border-radius: var(--r-card);
  overflow: hidden;
  box-shadow: var(--shadow);
  margin-bottom: 24rpx;
}

.cover {
  width: 100%;
  display: flex;
  align-items: flex-start;
  justify-content: flex-end;
  padding: 14rpx;
}

.cover-game {
  font-size: 20rpx;
  color: #6f5cae;
  background: rgba(255, 255, 255, 0.82);
  padding: 5rpx 14rpx;
  border-radius: 12rpx;
}

.nbody {
  padding: 18rpx 20rpx 20rpx;
}

.ntitle {
  font-size: 28rpx;
  font-weight: 600;
  color: var(--t1);
  line-height: 1.5;
}

.nfoot {
  margin-top: 16rpx;
}
</style>
