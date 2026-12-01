<template>
  <view class="page">
    <view class="aurora"></view>
    <tala-nav :back="true" title="疗愈人格测评" subtitle="8 个小问题，看看你是怎样的人"></tala-nav>

    <view class="pad">
      <view v-if="!done">
        <text class="f24 t3">第 {{ qi + 1 }} / {{ questions.length }} 题</text>
        <text class="q">{{ questions[qi].q }}</text>
        <view class="opt" @click="answer('a')"><text class="opt-text">{{ questions[qi].a.t }}</text></view>
        <view class="opt" @click="answer('b')"><text class="opt-text">{{ questions[qi].b.t }}</text></view>
      </view>

      <view v-else>
        <view class="result">
          <text class="r-mbti">{{ form.mbti }}</text>
          <text class="f26 r-sub">{{ form.mbtiName }} · {{ vibe }}</text>
        </view>

        <text class="label">再挑几个「被陪伴时」的真实需要</text>
        <view class="wrap tag-wrap">
          <view
            v-for="(t, i) in healing"
            :key="i"
            class="chip mb"
            :class="{ on: form.healing.indexOf(t) > -1 }"
            @click="toggle(t)"
          >{{ t }}</view>
        </view>

        <text class="label">你希望被怎样陪伴</text>
        <view class="wrap tag-wrap">
          <view
            v-for="n in needs"
            :key="n.key"
            class="chip mb"
            :class="{ on: form.needs.indexOf(n.key) > -1 }"
            @click="toggleNeed(n.key)"
          >{{ n.icon }} {{ n.name }}</view>
        </view>

        <view class="btn btn-primary big" @click="save">保存我的疗愈人格</view>
        <text class="f22 t3 tip">这些只用于帮你匹配同频的人，不会公开展示</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive } from 'vue'
import TalaNav from '../../components/TalaNav.vue'
import * as mock from '../../mock/index.js'
import * as store from '../../store/index.js'

const questions = mock.PERSONA_QUESTIONS
const healing = mock.HEALING_TAGS
const needs = mock.COMPANION_NEEDS

const qi = ref(0)
const done = ref(false)
const tally = reactive({ E: 0, I: 0, N: 0, S: 0, F: 0, T: 0, P: 0, J: 0 })
const form = reactive({ mbti: '', mbtiName: '', healing: [], needs: [] })
const vibe = ref('')

function answer(k) {
  const q = questions[qi.value]
  tally[q[k].w] += 1
  if (qi.value < questions.length - 1) {
    qi.value += 1
  } else {
    const pairs = [['E', 'I'], ['N', 'S'], ['F', 'T'], ['P', 'J']]
    let code = ''
    pairs.forEach(function (p) {
      code += tally[p[0]] >= tally[p[1]] ? p[0] : p[1]
    })
    form.mbti = code
    const item = mock.MBTI.filter(function (m) { return m.code === code })[0]
    form.mbtiName = item ? item.name : '理想诗人'
    vibe.value = item ? item.vibe : '温柔治愈'
    done.value = true
  }
}

function toggle(t) {
  const i = form.healing.indexOf(t)
  if (i > -1) form.healing.splice(i, 1)
  else form.healing.push(t)
}

function toggleNeed(k) {
  const i = form.needs.indexOf(k)
  if (i > -1) form.needs.splice(i, 1)
  else form.needs.push(k)
}

function save() {
  store.updateProfile({
    mbti: form.mbti,
    mbtiName: form.mbtiName,
    vibe: vibe.value,
    healingTags: form.healing.slice(),
    needs: form.needs.slice(),
    testTaken: true
  })
  uni.showToast({ title: '已更新，去首页看看同频的人', icon: 'none' })
  setTimeout(function () { uni.navigateBack() }, 700)
}
</script>

<style scoped>
.q {
  display: block;
  margin: 20rpx 0 8rpx;
  font-size: 36rpx;
  font-weight: 700;
  color: var(--t1);
  line-height: 1.45;
}

.opt {
  margin-top: 24rpx;
  padding: 32rpx;
  border-radius: 28rpx;
  background: var(--card);
  border: 1rpx solid var(--card-border);
  box-shadow: var(--shadow);
}

.opt-text {
  font-size: 28rpx;
  color: var(--t1);
}

.result {
  margin: 20rpx 0 8rpx;
  padding: 40rpx;
  border-radius: var(--r-card);
  background: var(--taro-soft);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.r-mbti {
  font-size: 64rpx;
  font-weight: 700;
  color: var(--taro-deep);
}

.r-sub {
  margin-top: 10rpx;
  color: var(--t2);
}

.label {
  display: block;
  margin: 32rpx 0 16rpx;
  font-size: 26rpx;
  font-weight: 700;
  color: var(--t1);
}

.tag-wrap {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
}

.mb {
  margin-bottom: 16rpx;
}

.big {
  margin-top: 48rpx;
  height: 96rpx;
  border-radius: 48rpx;
}

.tip {
  display: block;
  margin-top: 24rpx;
  text-align: center;
}
</style>
