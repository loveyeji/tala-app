<template>
  <view class="page">
    <tala-nav title="社区" subtitle="姐妹们的同频日常">
      <template #right>
        <view class="pub-btn" @click="goPublish">
          <text class="pub-text">＋ 发布</text>
        </view>
      </template>
    </tala-nav>

    <text class="pad page-tip">分享今天被治愈的瞬间，慢慢来就好</text>

    <scroll-view class="topic-scroll" scroll-x :show-scrollbar="false">
      <view class="topic-row">
        <view
          v-for="(t, i) in topics"
          :key="i"
          class="chip"
          :class="{ on: t === topic }"
          @click="pickTopic(t)"
        >{{ t }}</view>
      </view>
    </scroll-view>

    <view class="pad">
      <view class="waterfall">
        <view class="col-item">
          <note-card v-for="n in leftNotes" :key="n.id" :note="n"></note-card>
        </view>
        <view class="col-item">
          <note-card v-for="n in rightNotes" :key="n.id" :note="n"></note-card>
        </view>
      </view>
      <view v-if="!leftNotes.length && !rightNotes.length" class="empty">
        <text class="empty-ico">🫧</text>
        <text>这个话题还没有人开口，等你来聊两句呀</text>
      </view>
    </view>

    <tala-tabbar current="community"></tala-tabbar>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import TalaNav from '../../components/TalaNav.vue'
import TalaTabbar from '../../components/TalaTabbar.vue'
import NoteCard from '../../components/NoteCard.vue'
import * as mock from '../../mock/index.js'
import * as store from '../../store/index.js'

const topics = ['全部'].concat(mock.TOPICS.slice(0, 11))
const topic = ref('全部')

const notes = computed(function () {
  const list = store.allNotes()
  if (topic.value === '全部') return list
  return list.filter(function (n) {
    return (n.tags || []).indexOf(topic.value) > -1 || n.game === topic.value
  })
})

const leftNotes = computed(function () {
  return notes.value.filter(function (_, i) { return i % 2 === 0 })
})

const rightNotes = computed(function () {
  return notes.value.filter(function (_, i) { return i % 2 === 1 })
})

function pickTopic(t) {
  topic.value = t
}

function goPublish() {
  uni.navigateTo({ url: '/pages/publish/publish?tab=note' })
}

onShow(function () {})
</script>

<style scoped>
.pub-btn {
  height: 64rpx;
  padding: 0 26rpx;
  border-radius: 20rpx;
  background: var(--taro-soft);
  display: flex;
  align-items: center;
  justify-content: center;
}

.pub-text {
  color: var(--taro-deep);
  font-size: 26rpx;
  font-weight: 600;
}

.page-tip {
  display: block;
  margin-top: 8rpx;
}

.topic-scroll {
  width: 100%;
  white-space: nowrap;
  padding: 14rpx 28rpx 4rpx;
}

.topic-row {
  display: inline-flex;
  flex-direction: row;
}

.waterfall {
  display: flex;
  flex-direction: row;
  margin-top: 12rpx;
}

.col-item {
  flex: 1;
  min-width: 0;
}

.col-item:first-child {
  margin-right: 18rpx;
}
</style>
