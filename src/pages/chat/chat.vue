<template>
  <view class="chat">
    <tala-nav :back="true" :title="conv.name || '聊天'" :subtitle="conv.online ? '在线 · 慢慢聊就好' : '离线 · 留言她会看到'"></tala-nav>

    <view v-if="conv.kind === 'order'" class="order-card">
      <text class="f22 t3">本次陪伴订单 · {{ conv.orderNo }}</text>
      <text class="f26 bold">{{ conv.serviceName }} · {{ conv.game }}</text>
    </view>

    <scroll-view class="msg-list" scroll-y :scroll-top="scrollTop" :scroll-with-animation="true">
      <view v-for="m in conv.messages" :key="m.id" class="msg-row" :class="{ me: m.from === 'me' }">
        <view v-if="m.type === 'system'" class="sys">
          <text class="f22 sys-text">{{ m.content }}</text>
        </view>
        <block v-else>
          <view class="avatar avatar-sm" :style="{ background: conv.avatarBg }">{{ conv.avatar }}</view>
          <view class="bubble">
            <text class="f26">{{ m.content }}</text>
          </view>
        </block>
      </view>
      <view style="height: 40rpx"></view>
    </scroll-view>

    <view class="inputbar safe-bottom">
      <input
        v-model="text"
        class="msg-input"
        placeholder="说点什么吧，也可以什么都不说"
        placeholder-style="color:#A69DBF"
        confirm-type="send"
        @confirm="send"
      />
      <view class="send-btn" @click="send">发送</view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import TalaNav from '../../components/TalaNav.vue'
import * as store from '../../store/index.js'

const conv = ref({ messages: [] })
const text = ref('')
const scrollTop = ref(0)

function toBottom() {
  nextTick(function () {
    scrollTop.value = 999999
  })
}

function send() {
  const content = text.value.trim()
  if (!content) return
  store.sendMessage(conv.value.id, content, 'me')
  text.value = ''
  toBottom()
  setTimeout(function () {
    store.autoReply(conv.value.id)
    conv.value = store.getConversation(conv.value.id) || conv.value
    toBottom()
  }, 900)
}

onLoad(function (options) {
  const id = (options && options.id) || ''
  conv.value = store.getConversation(id) || { messages: [] }
  store.markRead(id)
  toBottom()
})

onMounted(function () {
  toBottom()
})
</script>

<style scoped>
.chat {
  min-height: 100vh;
  background: var(--bg);
  padding-bottom: calc(140rpx + env(safe-area-inset-bottom));
}

.order-card {
  margin: 12rpx 28rpx;
  padding: 20rpx 24rpx;
  border-radius: 24rpx;
  background: var(--card);
  border: 1rpx solid var(--card-border);
}

.msg-list {
  height: calc(100vh - 400rpx);
  padding: 8rpx 28rpx;
}

.msg-row {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  margin-bottom: 28rpx;
}

.msg-row.me {
  flex-direction: row-reverse;
}

.bubble {
  max-width: 520rpx;
  background: var(--bubble);
  border: 1rpx solid var(--card-border);
  border-radius: 26rpx;
  padding: 20rpx 24rpx;
  margin: 0 16rpx;
  box-shadow: var(--shadow);
}

.sys {
  width: 100%;
  display: flex;
  justify-content: center;
}

.sys-text {
  background: var(--fill);
  color: var(--t3);
  padding: 10rpx 20rpx;
  border-radius: 20rpx;
}

.inputbar {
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

.msg-input {
  flex: 1;
  height: 80rpx;
  background: var(--fill);
  border: 1rpx solid var(--line);
  border-radius: 40rpx;
  padding: 0 28rpx;
  font-size: 26rpx;
  color: var(--t1);
}

.send-btn {
  margin-left: 16rpx;
  height: 80rpx;
  padding: 0 32rpx;
  border-radius: 40rpx;
  background: var(--taro);
  color: #fff;
  font-size: 26rpx;
  font-weight: 600;
  display: flex;
  align-items: center;
}
</style>
