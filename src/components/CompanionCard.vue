<template>
  <view class="ccard" @click="open">
    <view class="cc-top">
      <view class="avatar-wrap">
        <view class="avatar">{{ c.avatar }}</view>
        <view v-if="c.online" class="online-dot"></view>
      </view>
      <view class="grow ccol">
        <view class="row">
          <text class="cname ellipsis">{{ c.name }}</text>
          <text class="tag tag-line mbti">{{ c.mbti }}</text>
        </view>
        <text class="cap">{{ c.city }} · {{ c.ageGroup || '' }} · {{ c.gameLevel || '佛系玩家' }}</text>
      </view>
      <view class="price-col">
        <text class="price">¥{{ c.price }}</text>
        <text class="cap">/ {{ c.unit || '小时' }}</text>
      </view>
    </view>

    <!-- 三个核心标签：陪伴定位 + 沟通 / 节奏共同点 -->
    <view class="chips">
      <text v-for="(t, i) in coreTags" :key="i" class="tag" :class="tagClass(i)">{{ t }}</text>
    </view>

    <!-- 一行契合理由 -->
    <text class="reason clamp2">{{ reasonText }}</text>

    <!-- 同频度：细线纯色进度条 -->
    <view class="sync">
      <view class="track grow sync-track">
        <view class="track-fill" :style="{ width: syncValue + '%' }"></view>
      </view>
      <text class="sync-num">{{ syncValue }}%</text>
      <text class="cap sync-lab">同频</text>
    </view>

    <view class="cfoot">
      <text class="cap ellipsis grow">{{ c.games.slice(0, 2).join(' · ') }}</text>
      <text class="cap">⭐ {{ c.rating }} · 一起玩过 {{ c.orderCount }} 次</text>
    </view>
  </view>
</template>

<script setup>
import { computed } from 'vue'
import { EXPECT_MAP } from '../mock/taxonomy.js'
import * as store from '../store/index.js'

const props = defineProps({
  c: { type: Object, required: true }
})

const syncValue = computed(function () {
  return props.c.match || 60
})

const coreTags = computed(function () {
  const me = store.state.me
  const types = (props.c.expect || []).slice(0, 2).map(function (k) {
    return EXPECT_MAP[k] ? EXPECT_MAP[k].name : k
  })
  const same = []
  const pick = function (field, n) {
    const mine = me[field] || []
    return (props.c[field] || []).filter(function (t) { return mine.indexOf(t) > -1 }).slice(0, n)
  }
  pick('commStyle', 2).concat(pick('socialRhythm', 2)).forEach(function (t) {
    if (same.length < 3 && same.indexOf(t) === -1) same.push(t)
  })
  const list = types.concat(same)
  if (list.length < 3) {
    const plays = (props.c.playStyles || []).slice(0, 3 - list.length).map(playName)
    plays.forEach(function (t) { if (list.length < 3) list.push(t) })
  }
  return list.slice(0, 3)
})

function playName(key) {
  const map = { stroll: '佛系逛风景', story: '剧情唠嗑', chill: '休闲摸鱼', hang: '挂机陪伴', talk: '开黑连麦', rank: '轻松排位' }
  return map[key] || key
}

function tagClass(i) {
  // 第 1 个起用不同底色：属性(紫) / 玩法(绿) / 避雷或同頻(粉)
  return ['tag-purple', 'tag-mint', 'tag-pink'][i % 3]
}

const reasonText = computed(function () {
  return (props.c.report && props.c.report.reason) || props.c.intro
})

function open() {
  uni.navigateTo({ url: '/pages/companion/companion?id=' + props.c.id })
}
</script>

<style scoped>
.ccard {
  background: var(--card);
  border: 1rpx solid var(--card-border);
  border-radius: var(--r-card);
  box-shadow: var(--shadow);
  padding: 24rpx;
  margin-bottom: 24rpx;
}

.cc-top {
  display: flex;
  flex-direction: row;
  align-items: center;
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

.online-dot {
  position: absolute;
  right: 0;
  bottom: 2rpx;
  width: 16rpx;
  height: 16rpx;
  border-radius: 50%;
  background: var(--accent);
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
  margin-right: 12rpx;
}

.mbti {
  margin-bottom: 0;
  font-size: 20rpx;
}

.price-col {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.price {
  font-size: 26rpx;
  font-weight: 600;
  color: var(--t2);
}

.chips {
  margin-top: 18rpx;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
}

.reason {
  margin-top: 12rpx;
  font-size: 26rpx;
  color: var(--t2);
  line-height: 1.6;
}

.sync {
  margin-top: 18rpx;
  display: flex;
  flex-direction: row;
  align-items: center;
}

.sync-track {
  height: 4rpx;
  border-radius: 4rpx;
}

.sync-num {
  margin-left: 14rpx;
  font-size: 24rpx;
  font-weight: 600;
  color: var(--taro-deep);
}

.sync-lab {
  margin-left: 6rpx;
}

.cfoot {
  margin-top: 16rpx;
  display: flex;
  flex-direction: row;
  align-items: center;
}
</style>
