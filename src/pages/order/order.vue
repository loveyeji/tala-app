<template>
  <view class="page">
    <view class="aurora"></view>
    <tala-nav title="点单" subtitle="选一个合拍的人，一起慢慢玩" large></tala-nav>

    <scroll-view class="chip-scroll" scroll-x :show-scrollbar="false">
      <view class="chip-row">
        <view
          v-for="(g, i) in games"
          :key="i"
          class="chip"
          :class="{ on: g === game }"
          @click="game = g"
        >{{ g }}</view>
      </view>
    </scroll-view>

    <scroll-view class="chip-scroll" scroll-x :show-scrollbar="false">
      <view class="chip-row">
        <view class="chip" :class="{ on: need === '' }" @click="need = ''">全部陪伴</view>
        <view
          v-for="n in needs"
          :key="n.key"
          class="chip"
          :class="{ on: need === n.key }"
          @click="need = n.key"
        >{{ n.name }}</view>
      </view>
    </scroll-view>

    <view class="pad filters">
      <view class="chip small" :class="{ on: girlOnly }" @click="girlOnly = !girlOnly">只看女生认证</view>
      <view class="chip small" :class="{ on: friendlyOnly }" @click="friendlyOnly = !friendlyOnly">只看情绪安全</view>
      <text class="cap grow sort-lab">排序</text>
      <view
        v-for="s in sorts"
        :key="s.key"
        class="chip small"
        :class="{ on: sort === s.key }"
        @click="sort = s.key"
      >{{ s.name }}</view>
    </view>

    <view class="pad">
      <view v-for="s in services" :key="s.key" class="svc card">
        <view class="row">
          <view class="avatar-wrap" @click="openCompanion(s.companionId)">
            <view class="avatar">{{ s.avatar }}</view>
            <view v-if="s.online" class="online-dot"></view>
          </view>
          <view class="grow ccol" @click="openCompanion(s.companionId)">
            <view class="row">
              <text class="cname ellipsis">{{ s.companionName }}</text>
              <text class="tag tag-line">{{ s.mbti }}</text>
            </view>
            <text class="cap">{{ s.levelIcon }} {{ s.levelName }}</text>
          </view>
          <view class="price-col">
            <text class="price">¥{{ s.price }}</text>
            <text class="cap">/ {{ s.unit }}</text>
          </view>
        </view>

        <view class="svc-body" @click="openCompanion(s.companionId)">
          <text class="h3 svc-name">{{ s.name }}</text>
          <text class="body clamp2 svc-desc">{{ s.desc }}</text>
          <view class="row badges">
            <text class="tag tag-purple">{{ s.friendlyName }}</text>
            <text class="tag tag-mint">{{ s.game }}</text>
            <text v-if="rankMap[s.companionId]" class="tag tag-apricot">同频 {{ rankMap[s.companionId].match }}%</text>
          </view>
        </view>

        <view class="row between svc-foot">
          <text class="cap grow">{{ s.online ? '现在在线，可以慢慢聊' : '当前离线，给她留句话就好' }}</text>
          <view class="btn btn-primary btn-sm" @click="order(s)">找她搭伴</view>
        </view>
      </view>

      <view v-if="!services.length" class="empty">
        <text class="empty-ico">🫧</text>
        <text>暂时没找到同频的人，换个筛选再看看呀</text>
      </view>
    </view>

    <tala-tabbar current="order"></tala-tabbar>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onLoad, onShow } from '@dcloudio/uni-app'
import TalaNav from '../../components/TalaNav.vue'
import TalaTabbar from '../../components/TalaTabbar.vue'
import * as mock from '../../mock/index.js'
import * as store from '../../store/index.js'

const games = mock.GAME_CHIPS
const needs = mock.COMPANION_NEEDS
const sorts = [
  { key: 'sync', name: '同频优先' },
  { key: 'online', name: '在线优先' },
  { key: 'price', name: '价格低到高' }
]
const game = ref('全部')
const need = ref('')
const sort = ref('sync')
const girlOnly = ref(true)
const friendlyOnly = ref(false)
const all = ref([])

/** 同频度索引：默认按「和你合不合」排序，而不是按价格 / 销量 */
const rankMap = computed(function () {
  const map = {}
  store.rankedCompanions().forEach(function (c) {
    map[c.id] = { match: c.match, order: map[c.id] ? map[c.id].order : 0, idx: Object.keys(map).length }
  })
  return map
})

const services = computed(function () {
  const list = all.value.filter(function (s) {
    if (game.value !== '全部' && s.game !== game.value) return false
    if (need.value && s.type !== need.value) return false
    if (girlOnly.value && !s.girlVerified) return false
    if (friendlyOnly.value && s.friendlyScore < 80) return false
    return true
  })
  const map = rankMap.value
  return list.sort(function (a, b) {
    const ra = map[a.companionId], rb = map[b.companionId]
    if (sort.value === 'price') return a.price - b.price
    if (sort.value === 'online') {
      if (a.online !== b.online) return a.online ? -1 : 1
      return (rb ? rb.match : 0) - (ra ? ra.match : 0)
    }
    return (rb ? rb.match : 0) - (ra ? ra.match : 0)
  })
})

function openCompanion(id) {
  uni.navigateTo({ url: '/pages/companion/companion?id=' + id })
}

function order(s) {
  uni.navigateTo({
    url:
      '/pages/confirm/confirm?id=' + s.companionId + '&sid=' + s.sid + '&price=' + s.price +
      '&name=' + encodeURIComponent(s.name) + '&game=' + encodeURIComponent(s.game)
  })
}

onLoad(function (options) {
  if (options && options.need) need.value = options.need
  if (options && options.game) game.value = options.game
})

onShow(function () {
  all.value = store.allServices()
})
</script>

<style scoped>
.chip-scroll {
  width: 100%;
  white-space: nowrap;
  padding: 8rpx 28rpx;
}

.chip-row {
  display: inline-flex;
  flex-direction: row;
}

.filters {
  display: flex;
  flex-direction: row;
  align-items: center;
  flex-wrap: wrap;
  margin-top: 16rpx;
}

.chip.small {
  height: 56rpx;
  padding: 0 22rpx;
  border-radius: 18rpx;
  font-size: 24rpx;
  margin: 0 12rpx 12rpx 0;
}

.sort-lab {
  margin-right: 12rpx;
}

.svc {
  padding: 24rpx;
  margin-bottom: 24rpx;
}

.avatar-wrap {
  position: relative;
  margin-right: 20rpx;
}

.avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36rpx;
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

.svc-body {
  margin-top: 20rpx;
}

.svc-name {
  display: block;
}

.svc-desc {
  display: block;
  margin-top: 8rpx;
}

.badges {
  margin-top: 14rpx;
}

.svc-foot {
  margin-top: 20rpx;
  padding-top: 18rpx;
  border-top: 2rpx solid var(--line);
}
</style>
