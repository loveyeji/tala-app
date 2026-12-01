<template>
  <view class="page">
    <tala-nav :title="tab === 'note' ? '发布笔记' : '发布陪伴服务'" :back="true"></tala-nav>

    <view class="pad">
      <view class="row tabs">
        <view class="tab" :class="{ on: tab === 'note' }" @click="tab = 'note'">📝 发笔记</view>
        <view class="tab" :class="{ on: tab === 'service' }" @click="tab = 'service'">🎀 发陪伴</view>
      </view>

      <!-- 笔记 -->
      <view v-if="tab === 'note'" class="form">
        <input v-model="note.title" class="input" placeholder="标题：今天想说点什么" placeholder-style="color:#A69DBF" />
        <textarea v-model="note.content" class="textarea mt16" placeholder="正文：记录你的心情、攻略或一个小瞬间…" placeholder-style="color:#A69DBF"></textarea>

        <text class="label">关联游戏</text>
        <scroll-view class="chip-scroll" scroll-x :show-scrollbar="false">
          <view class="chip-row">
            <view
              v-for="(g, i) in games"
              :key="i"
              class="chip"
              :class="{ on: note.game === g }"
              @click="note.game = g"
            >{{ g }}</view>
          </view>
        </scroll-view>

        <text class="label">话题标签（可多选）</text>
        <view class="wrap tag-wrap">
          <view
            v-for="(t, i) in topics"
            :key="i"
            class="chip mb"
            :class="{ on: note.tags.indexOf(t) > -1 }"
            @click="toggleTag(t)"
          >{{ t }}</view>
        </view>

        <text class="label">封面氛围</text>
        <view class="row wrap">
          <view
            v-for="(c, i) in covers"
            :key="i"
            class="cover-pick"
            :class="{ on: note.cover === c }"
            :style="{ background: c }"
            @click="note.cover = c"
          ></view>
        </view>

        <view class="btn btn-primary big" @click="submitNote">发布到社区</view>
      </view>

      <!-- 陪伴服务 -->
      <view v-else class="form">
        <input v-model="svc.name" class="input" placeholder="服务名：如「原神 · 陪你锄大地」" placeholder-style="color:#A69DBF" />
        <textarea v-model="svc.desc" class="textarea mt16" placeholder="描述：你会怎么陪她？慢慢来就好" placeholder-style="color:#A69DBF"></textarea>

        <text class="label">陪伴类型</text>
        <view class="wrap tag-wrap">
          <view
            v-for="n in needs"
            :key="n.key"
            class="chip mb"
            :class="{ on: svc.type === n.key }"
            @click="svc.type = n.key"
          >{{ n.icon }} {{ n.name }}</view>
        </view>

        <text class="label">价格（金币 / 小时）</text>
        <view class="row price-row">
          <view class="btn btn-ghost btn-sm" @click="svc.price = Math.max(1, svc.price - 2)">－</view>
          <text class="price-num">{{ svc.price }}</text>
          <view class="btn btn-ghost btn-sm" @click="svc.price = svc.price + 2">＋</view>
        </view>

        <text class="label">游戏</text>
        <scroll-view class="chip-scroll" scroll-x :show-scrollbar="false">
          <view class="chip-row">
            <view
              v-for="(g, i) in games"
              :key="i"
              class="chip"
              :class="{ on: svc.game === g }"
              @click="svc.game = g"
            >{{ g }}</view>
          </view>
        </scroll-view>

        <view class="pledge-box">
          <text class="f24 t2">发布即表示同意「她岛女性友好公约」：不评判、不催促、不索取私人信息。</text>
        </view>

        <view class="btn btn-pink big" @click="submitService">发布陪伴服务</view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import TalaNav from '../../components/TalaNav.vue'
import * as mock from '../../mock/index.js'
import * as store from '../../store/index.js'

const games = mock.GAME_NAMES
const topics = mock.TOPICS
const needs = mock.COMPANION_NEEDS
/** 封面：低饱和纸感底色，不用高饱和渐变 */
const covers = ['#E7E0F7', '#F7E4EC', '#FAE9DA', '#E2F1EB', '#E4EBF7']

const tab = ref('note')
const note = reactive({ title: '', content: '', game: '原神', tags: [], cover: covers[0] })
const svc = reactive({ name: '', desc: '', type: 'chill', price: 24, game: '原神' })

function toggleTag(t) {
  const i = note.tags.indexOf(t)
  if (i > -1) note.tags.splice(i, 1)
  else note.tags.push(t)
}

function submitNote() {
  if (!note.title.trim()) {
    uni.showToast({ title: '先写一个标题吧', icon: 'none' })
    return
  }
  store.addNote({
    type: 'note',
    ratio: 1,
    title: note.title,
    content: note.content,
    covers: [note.cover],
    game: note.game,
    tags: note.tags.length ? note.tags : ['日常分享'],
    likes: 0,
    collects: 0,
    views: 0,
    author: {
      id: 'me',
      name: store.state.me.nickname,
      avatar: store.state.me.avatar,
      avatarBg: store.state.me.avatarBg
    }
  })
  uni.showToast({ title: '已发布', icon: 'none' })
  setTimeout(function () { uni.navigateBack() }, 600)
}

function submitService() {
  if (!svc.name.trim()) {
    uni.showToast({ title: '给服务起个名字吧', icon: 'none' })
    return
  }
  store.applyCompanion({
    intro: svc.desc,
    games: [svc.game],
    needs: [svc.type],
    price: svc.price
  })
  store.addMyService({
    name: svc.name,
    desc: svc.desc,
    price: svc.price,
    unit: '小时',
    type: svc.type,
    game: svc.game
  })
  uni.showToast({ title: '陪伴已上线', icon: 'none' })
  setTimeout(function () { uni.navigateBack() }, 600)
}

onLoad(function (options) {
  if (options && options.tab === 'service') tab.value = 'service'
})
</script>

<style scoped>
.tabs {
  margin-top: 20rpx;
}

.tab {
  height: 72rpx;
  padding: 0 32rpx;
  margin-right: 16rpx;
  border-radius: 36rpx;
  background: var(--fill);
  border: 1rpx solid var(--line);
  color: var(--t2);
  font-size: 26rpx;
  display: flex;
  align-items: center;
}

.tab.on {
  background: var(--taro);
  color: #fff;
  font-weight: 600;
}

.form {
  margin-top: 28rpx;
}

.mt16 {
  margin-top: 16rpx;
}

.label {
  display: block;
  margin: 32rpx 0 16rpx;
  font-size: 26rpx;
  font-weight: 700;
  color: var(--t1);
}

.chip-scroll {
  width: 100%;
  white-space: nowrap;
}

.chip-row {
  display: inline-flex;
  flex-direction: row;
}

.tag-wrap {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
}

.mb {
  margin-bottom: 16rpx;
}

.cover-pick {
  width: 120rpx;
  height: 120rpx;
  border-radius: 24rpx;
  margin-right: 16rpx;
  border: 4rpx solid transparent;
}

.cover-pick.on {
  border: 4rpx solid var(--primary);
}

.price-row {
  align-items: center;
}

.price-num {
  font-size: 44rpx;
  font-weight: 700;
  color: var(--primary);
  margin: 0 32rpx;
}

.pledge-box {
  margin-top: 32rpx;
  padding: 24rpx;
  border-radius: 24rpx;
  background: var(--fill);
  line-height: 1.6;
}

.big {
  margin-top: 48rpx;
  height: 96rpx;
  border-radius: 48rpx;
}
</style>
