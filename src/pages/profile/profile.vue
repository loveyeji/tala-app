<template>
  <view class="page">
    <view class="aurora"></view>
    <tala-nav title="我的" subtitle="你的她岛名片" large></tala-nav>

    <view class="pad">
      <!-- 名片 -->
      <view class="idcard">
        <view class="row">
          <view class="avatar avatar-lg">{{ me.avatar }}</view>
          <view class="grow ccol">
            <view class="row">
              <text class="nick ellipsis">{{ me.nickname }}</text>
              <text v-if="me.girlVerified" class="tag tag-pink">🎀 女生认证</text>
            </view>
            <text class="body">{{ me.mbti }} · {{ me.mbtiName }} · {{ me.city }}</text>
            <view class="row fr">
              <text class="tag tag-purple">{{ fr.level.icon }} {{ fr.level.name }}</text>
              <text class="cap">友好分 {{ fr.score }}</text>
            </view>
          </view>
        </view>
        <text class="bio">{{ me.bio }}</text>
        <view class="tagrows">
          <view class="mytags">
            <text v-for="(t, i) in myExpect" :key="'e' + i" class="tag tag-purple">{{ t }}</text>
          </view>
          <view class="mytags">
            <text v-for="(t, i) in myComm" :key="'c' + i" class="tag tag-mint">{{ t }}</text>
            <text v-for="(t, i) in myMines" :key="'m' + i" class="tag tag-pink">介意 {{ t }}</text>
          </view>
        </view>
        <view class="row edit-row">
          <text class="cap grow">{{ me.interests.slice(0, 4).join(' · ') || '还没有填兴趣，去测评里挑几个吧' }}</text>
          <text class="edit" @click="editing = !editing">{{ editing ? '收起' : '编辑资料' }}</text>
        </view>

        <view v-if="editing" class="form">
          <input v-model="form.nickname" class="input" placeholder="昵称" placeholder-style="color:#A69DBF" />
          <input v-model="form.bio" class="input" placeholder="一句话介绍自己" placeholder-style="color:#A69DBF" />
          <view class="btn btn-primary btn-sm save" @click="saveProfile">保存</view>
        </view>
      </view>

      <!-- 我的陪伴 -->
      <view class="card-sec">
        <view class="row between">
          <text class="sec-title">我的陪伴</text>
          <text class="cap">{{ mc.applied ? '已开通' : '未开通' }}</text>
        </view>
        <view class="row prog-head">
          <text class="lv-ico">{{ progress.cur.icon }}</text>
          <text class="body bold">{{ progress.cur.name }}</text>
          <text class="cap grow">{{ myServices.length }} 个陪伴服务</text>
        </view>
        <view class="track prog">
          <view class="track-fill" :style="{ width: progress.percent + '%' }"></view>
        </view>
        <text class="cap prog-tip">{{ progress.tip }}</text>
        <view class="btn btn-primary btn-sm mt" @click="goPublishService">
          {{ mc.applied ? '再发布一个陪伴服务' : '发布陪伴服务' }}
        </view>
      </view>

      <!-- 货币：弱化，不做放大突出；可点击进充值页 -->
      <view class="row wallet" @click="goRecharge">
        <view class="wallet-item">
          <view class="w-logo"><text class="w-ico">{{ meta.coin.icon }}</text></view>
          <view class="w-col">
            <text class="w-num">{{ currency.coin }}</text>
            <text class="cap">金币 · 充值 ›</text>
          </view>
        </view>
        <view class="divider-v"></view>
        <view class="wallet-item">
          <view class="w-logo w-logo-diamond"><text class="w-ico">{{ meta.diamond.icon }}</text></view>
          <view class="w-col">
            <text class="w-num">{{ currency.diamond }}</text>
            <text class="cap">星贝</text>
          </view>
        </view>
        <view class="divider-v"></view>
        <view class="wallet-item" @click.stop="toggleStats">
          <text class="w-num">{{ statsVisible ? stats.likes : '—' }}</text>
          <text class="cap">{{ statsVisible ? '收到过的喜欢' : '点击显示数据' }}</text>
        </view>
      </view>

      <!-- 菜单 -->
      <view class="menu">
        <view class="menu-item" @click="goRecharge">
          <text class="mi-ico">{{ meta.coin.icon }}</text>
          <text class="grow body">金币与星贝</text>
          <text class="cap">{{ currency.coin }} 金币 · 充值 ›</text>
        </view>
        <view class="menu-item" @click="go('/pages/research/research')">
          <text class="mi-ico">📖</text>
          <text class="grow body">真实用户洞察</text>
          <text class="cap">36 份自述 ›</text>
        </view>
        <view class="menu-item" @click="go('/pages/expect/expect')">
          <text class="mi-ico">🤝</text>
          <text class="grow body">关系期待</text>
          <text class="cap">{{ me.expect.length }} 项 ›</text>
        </view>
        <view class="menu-item" @click="go('/pages/block/block')">
          <text class="mi-ico">⚠️</text>
          <text class="grow body">我的避雷清单</text>
          <text class="cap">{{ me.mines.length }} 条 ›</text>
        </view>
        <view class="menu-item" @click="go('/pages/commquiz/commquiz')">
          <text class="mi-ico">💬</text>
          <text class="grow body">沟通风格测试</text>
          <text class="cap">{{ me.commQuizTaken ? '已测过' : '还没测过' }} ›</text>
        </view>
        <view class="menu-item" @click="toggleSlowWarm">
          <text class="mi-ico">🐌</text>
          <text class="grow body">慢热匹配模式</text>
          <text class="cap">{{ settings.slowWarm ? '已开启' : '已关闭' }}</text>
        </view>
        <view class="menu-item" @click="go('/pages/persona/persona')">
          <text class="mi-ico">🌱</text>
          <text class="grow body">疗愈人格测评</text>
          <text class="cap">{{ me.testTaken ? '重新测一次' : '还没测过' }} ›</text>
        </view>
        <view v-if="!me.girlVerified" class="menu-item" @click="verify">
          <text class="mi-ico">🎀</text>
          <text class="grow body">女生认证</text>
          <text class="cap">认证后更安心 ›</text>
        </view>
        <view class="menu-item" @click="toggleGirlOnly">
          <text class="mi-ico">✅</text>
          <text class="grow body">点单只看女生认证</text>
          <text class="cap">{{ settings.girlOnly ? '已开启' : '已关闭' }}</text>
        </view>
        <view class="menu-item" @click="toggleNotify">
          <text class="mi-ico">🔔</text>
          <text class="grow body">消息提醒</text>
          <text class="cap">{{ settings.notify ? '已开启' : '已关闭' }}</text>
        </view>
        <view class="menu-item" @click="reOnboard">
          <text class="mi-ico">🏝️</text>
          <text class="grow body">重新看看她岛的欢迎语</text>
          <text class="cap">›</text>
        </view>
        <view class="menu-item" @click="resetData">
          <text class="mi-ico">🧹</text>
          <text class="grow body">重置演示数据</text>
          <text class="cap">›</text>
        </view>
      </view>

      <text class="cap tip">她岛只属于女生：不评判、不催促、不打扰。深色模式会跟随你的系统。</text>
    </view>

    <tala-tabbar current="profile"></tala-tabbar>
  </view>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import TalaNav from '../../components/TalaNav.vue'
import TalaTabbar from '../../components/TalaTabbar.vue'
import * as store from '../../store/index.js'
import { EXPECT_MAP } from '../../mock/taxonomy.js'
import { CURRENCY_META } from '../../mock/index.js'

const meta = CURRENCY_META

const me = computed(function () { return store.state.me })
const mc = computed(function () { return store.state.myCompanion })
const settings = computed(function () { return store.state.settings })
const currency = computed(function () { return store.state.currency })
const stats = computed(function () { return store.state.stats })
const statsVisible = ref(store.state.statsVisible)
const progress = computed(function () { return store.myLevelProgress() })
const fr = computed(function () { return store.myFriendly() })
const myServices = ref([])
const editing = ref(false)
const form = reactive({ nickname: '', bio: '' })

const myExpect = computed(function () {
  const me = store.state.me
  return (me.expect || []).map(function (k) {
    const o = EXPECT_MAP[k]
    return o ? o.icon + ' ' + o.name : k
  })
})

const myComm = computed(function () {
  const me = store.state.me
  return (me.commStyle || []).concat(me.socialRhythm || []).slice(0, 4)
})

const myMines = computed(function () {
  return (store.state.me.mines || []).slice(0, 3)
})

function toggleSlowWarm() {
  const v = store.setSlowWarm(!store.state.settings.slowWarm)
  uni.showToast({ title: v ? '已开启慢热匹配模式' : '已关闭慢热匹配模式', icon: 'none' })
}

function saveProfile() {
  store.updateProfile({ nickname: form.nickname || me.value.nickname, bio: form.bio || me.value.bio })
  editing.value = false
  uni.showToast({ title: '已更新', icon: 'none' })
}

function goPublishService() {
  uni.navigateTo({ url: '/pages/publish/publish?tab=service' })
}

function toggleStats() {
  statsVisible.value = !statsVisible.value
  store.state.statsVisible = statsVisible.value
  store.commit()
}

function verify() {
  uni.showModal({
    title: '女生认证',
    content: '她岛仅开放女玩家与女陪玩认证。确认后即可点亮「🎀 女生认证」标识。',
    success(res) {
      if (res.confirm) {
        store.verifyGirl(me.value.nickname)
        uni.showToast({ title: '认证完成', icon: 'none' })
      }
    }
  })
}

function toggleGirlOnly() {
  store.updateSettings({ girlOnly: !settings.value.girlOnly })
}

function toggleNotify() {
  store.updateSettings({ notify: !settings.value.notify })
}

function go(url) {
  uni.navigateTo({ url })
}

function goRecharge() {
  uni.navigateTo({ url: '/pages/recharge/recharge' })
}

function reOnboard() {
  store.resetOnboarded()
  uni.redirectTo({ url: '/pages/onboard/onboard' })
}

function resetData() {
  uni.showModal({
    title: '重置演示数据',
    content: '会清空本地的资料、订单与会话，恢复到刚来到她岛的样子。',
    success(res) {
      if (res.confirm) {
        store.reset()
        uni.showToast({ title: '已重置', icon: 'none' })
      }
    }
  })
}

onShow(function () {
  form.nickname = me.value.nickname
  form.bio = me.value.bio
  myServices.value = store.myServices()
})
</script>

<style scoped>
/* 顶部用户卡：浅紫底色块，不做高饱和渐变 */
.idcard {
  margin-top: 12rpx;
  background: var(--taro-soft);
  border-radius: var(--r-card);
  padding: 28rpx;
}

.ccol {
  display: flex;
  flex-direction: column;
}

.nick {
  font-size: 40rpx;
  font-weight: 700;
  color: var(--t1);
  margin-right: 12rpx;
}

.fr {
  margin-top: 10rpx;
}

.tagrows {
  margin-top: 20rpx;
}

.mytags {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
}

.mytags + .mytags {
  margin-top: 10rpx;
}

.bio {
  display: block;
  margin-top: 18rpx;
  font-size: 28rpx;
  color: var(--t2);
  line-height: 1.65;
}

.edit-row {
  margin-top: 16rpx;
}

.edit {
  font-size: 26rpx;
  color: var(--taro-deep);
  font-weight: 600;
}

.form {
  margin-top: 20rpx;
}

.form .input {
  margin-bottom: 16rpx;
}

.save {
  width: 200rpx;
}

.card-sec {
  margin-top: 28rpx;
  background: var(--card);
  border: 1rpx solid var(--card-border);
  border-radius: var(--r-card);
  padding: 28rpx;
  box-shadow: var(--shadow);
}

.sec-title {
  font-size: 32rpx;
  font-weight: 700;
  color: var(--t1);
}

.prog-head {
  margin-top: 18rpx;
}

.lv-ico {
  font-size: 30rpx;
  margin-right: 10rpx;
}

.prog {
  margin-top: 14rpx;
}

.prog-inner {
  height: 4rpx;
  border-radius: 4rpx;
  background: var(--taro);
}

.prog-tip {
  display: block;
  margin-top: 10rpx;
}

.mt {
  margin-top: 20rpx;
}

/* 数据模块弱化：浅灰小字，不做突出 */
.wallet {
  margin-top: 28rpx;
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 8rpx 0;
}

.wallet-item {
  flex: 1;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
}

/* 货币 logo：小圆形渐变底 + emoji */
.w-logo {
  width: 52rpx;
  height: 52rpx;
  border-radius: 50%;
  margin-right: 10rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #F7D08A, #EFB267);
}

.w-logo-diamond {
  background: linear-gradient(135deg, #C8D9FF, #A9B8F5);
}

.w-ico {
  font-size: 26rpx;
}

.w-col {
  display: flex;
  flex-direction: column;
}

.w-num {
  font-size: 28rpx;
  color: var(--t2);
  margin-right: 8rpx;
}

.divider-v {
  width: 1rpx;
  height: 40rpx;
  background: var(--line);
}

.menu {
  margin-top: 28rpx;
  background: var(--card);
  border: 1rpx solid var(--card-border);
  border-radius: var(--r-card);
  padding: 4rpx 24rpx;
  box-shadow: var(--shadow);
}

.menu-item {
  height: 96rpx;
  display: flex;
  flex-direction: row;
  align-items: center;
  border-bottom: 2rpx solid var(--line);
}

.menu-item:last-child {
  border-bottom: none;
}

.mi-ico {
  font-size: 30rpx;
  margin-right: 18rpx;
  opacity: 0.85;
}

.tip {
  display: block;
  margin-top: 28rpx;
  text-align: center;
  line-height: 1.6;
  color: var(--t3);
  font-size: 24rpx;
}
</style>
