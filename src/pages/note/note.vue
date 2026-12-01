<template>
  <view class="page">
    <tala-nav :back="true" title="笔记"></tala-nav>

    <view v-if="note.id" class="pad">
      <view class="row">
        <view class="avatar avatar-sm" :style="{ background: note.author.avatarBg }">{{ note.author.avatar }}</view>
        <view class="grow ccol">
          <text class="f26 bold">{{ note.author.name }}</text>
          <text class="f22 t3">{{ note.game }} · {{ timeText(note.createdAt) }}</text>
        </view>
        <view class="btn btn-ghost btn-sm" @click="follow">{{ followed ? '已关注' : '关注' }}</view>
      </view>

      <text class="ntitle">{{ note.title }}</text>
      <view
        v-for="(c, i) in note.covers"
        :key="i"
        class="cover"
        :style="{ background: c }"
      ></view>
      <text class="content">{{ note.content }}</text>

      <view class="wrap tag-wrap">
        <text v-for="(t, i) in note.tags" :key="i" class="tag tag-pink">#{{ t }}</text>
      </view>

      <view class="row stats">
        <text class="f24 t3">👀 {{ num(note.views) }} · ❤ {{ note.likes }} · ⭐ {{ note.collects }}</text>
      </view>

      <view class="divider mg"></view>
      <text class="sec-title">评论 {{ (note.commentList || []).length }}</text>
      <view v-for="cm in note.commentList || []" :key="cm.id" class="cmt">
        <view class="row">
          <view class="avatar avatar-sm" :style="{ background: cm.avatarBg }">{{ cm.avatar }}</view>
          <text class="f26 bold grow">{{ cm.user }}</text>
          <text class="f22 t3">{{ timeText(cm.time) }}</text>
        </view>
        <text class="f24 t2 cmt-content">{{ cm.content }}</text>
      </view>
      <view v-if="!(note.commentList || []).length" class="f24 t3">还没有评论，来当第一个温柔的人。</view>
    </view>

    <view v-else class="empty">
      <text class="empty-ico">🫧</text>
      <text>笔记不见了</text>
    </view>

    <view v-if="note.id" class="actionbar safe-bottom">
      <view class="act" @click="like">
        <text class="act-ico">{{ liked ? '💗' : '🤍' }}</text>
        <text class="f22">{{ note.likes }}</text>
      </view>
      <view class="act" @click="collect">
        <text class="act-ico">{{ collected ? '⭐' : '☆' }}</text>
        <text class="f22">{{ collected ? '已收藏' : '收藏' }}</text>
      </view>
      <view class="act grow">
        <input
          v-model="text"
          class="cmt-input"
          placeholder="留一句温柔的话"
          placeholder-style="color:#A69DBF"
          confirm-type="send"
          @confirm="comment"
        />
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import TalaNav from '../../components/TalaNav.vue'
import * as store from '../../store/index.js'
import { timeAgo, num } from '../../utils/format.js'

const note = ref({})
const liked = ref(false)
const collected = ref(false)
const followed = ref(false)
const text = ref('')

function timeText(t) {
  return timeAgo(t)
}

function like() {
  liked.value = store.toggleLike(note.value.id)
  note.value = JSON.parse(JSON.stringify(store.getNote(note.value.id) || note.value))
}

function collect() {
  collected.value = store.toggleCollect(note.value.id)
  note.value = JSON.parse(JSON.stringify(store.getNote(note.value.id) || note.value))
}

function follow() {
  followed.value = store.toggleFollow(note.value.author.id)
}

function comment() {
  const content = text.value.trim()
  if (!content) return
  store.addComment(note.value.id, content)
  text.value = ''
  note.value = JSON.parse(JSON.stringify(store.getNote(note.value.id) || note.value))
  uni.showToast({ title: '已送出温柔', icon: 'none' })
}

onLoad(function (options) {
  const id = (options && options.id) || ''
  const n = store.getNote(id)
  note.value = n ? JSON.parse(JSON.stringify(n)) : {}
  if (n) {
    liked.value = store.isLiked(id)
    collected.value = store.isCollected(id)
    followed.value = store.isFollowed(n.author.id)
  }
})
</script>

<style scoped>
.ccol {
  display: flex;
  flex-direction: column;
}

.ntitle {
  display: block;
  margin-top: 26rpx;
  font-size: 38rpx;
  font-weight: 700;
  color: var(--t1);
  line-height: 1.45;
}

.cover {
  margin-top: 24rpx;
  height: 420rpx;
  border-radius: 30rpx;
}

.content {
  display: block;
  margin-top: 24rpx;
  font-size: 28rpx;
  color: var(--t1);
  line-height: 1.8;
  white-space: pre-wrap;
}

.tag-wrap {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  margin-top: 20rpx;
}

.stats {
  margin-top: 20rpx;
}

.mg {
  margin: 32rpx 0;
}

.sec-title {
  font-size: 28rpx;
  font-weight: 700;
  color: var(--t1);
  display: block;
  margin-bottom: 18rpx;
}

.cmt {
  margin-bottom: 24rpx;
}

.cmt-content {
  display: block;
  margin-top: 10rpx;
  line-height: 1.6;
}

.actionbar {
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 18rpx 24rpx calc(18rpx + env(safe-area-inset-bottom));
  background: var(--bar);
  border-top: 1rpx solid var(--line);
  display: flex;
  flex-direction: row;
  align-items: center;
}

.act {
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-right: 24rpx;
}

.act-ico {
  font-size: 34rpx;
  margin-right: 8rpx;
}

.cmt-input {
  height: 80rpx;
  background: var(--fill);
  border: 1rpx solid var(--line);
  border-radius: 40rpx;
  padding: 0 28rpx;
  font-size: 26rpx;
  color: var(--t1);
}
</style>
