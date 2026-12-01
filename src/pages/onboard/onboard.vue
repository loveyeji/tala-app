<template>
  <view class="page ob">
    <view class="aurora"></view>
    <view class="aurora-2"></view>

    <view class="pad">
      <view class="row steps">
        <view v-for="(s, i) in stepNames" :key="i" class="step-dot" :class="{ on: i <= step }"></view>
      </view>

      <!-- 1 名片 -->
      <view v-if="step === 0">
        <text class="ob-title">欢迎来到她岛 🏝️</text>
        <text class="ob-sub">先做一张只属于你的名片，剩下的交给同频的人</text>

        <input v-model="form.nickname" class="input mt32" placeholder="给自己起个昵称" placeholder-style="color:#A69DBF" />
        <textarea v-model="form.bio" class="textarea mt16" placeholder="一句话介绍自己，比如「想找人一起慢慢玩」" placeholder-style="color:#A69DBF"></textarea>

        <text class="label">挑几个你喜欢的（可多选）</text>
        <view class="wrap tag-wrap">
          <view
            v-for="(t, i) in interests"
            :key="i"
            class="chip mb"
            :class="{ on: form.interests.indexOf(t) > -1 }"
            @click="toggle(t)"
          >{{ t }}</view>
        </view>
      </view>

      <!-- 2 性格测试 -->
      <view v-if="step === 1">
        <text class="ob-sub">第 {{ qi + 1 }} / {{ questions.length }} 题</text>
        <text class="ob-title q">{{ questions[qi].q }}</text>
        <view class="opt" @click="answer('a')">
          <text class="opt-text">{{ questions[qi].a.t }}</text>
        </view>
        <view class="opt" @click="answer('b')">
          <text class="opt-text">{{ questions[qi].b.t }}</text>
        </view>
        <text class="f22 t3 mt16">没有标准答案，凭第一感觉选就好</text>
      </view>

      <!-- 3 关系期待 + 雷点 -->
      <view v-if="step === 2">
        <text class="ob-title">你想找什么样的搭子？</text>
        <text class="ob-sub">先把期待说清楚，后面的相处就轻松多了</text>

        <view class="wrap tag-wrap">
          <view
            v-for="o in expectOptions"
            :key="o.key"
            class="chip mb"
            :class="{ on: form.expect.indexOf(o.key) > -1 }"
            @click="toggleKey('expect', o.key)"
          >{{ o.icon }} {{ o.name }}</view>
        </view>

        <text class="label">你比较介意什么？（会帮你提前过滤）</text>
        <view class="wrap tag-wrap">
          <view
            v-for="(t, i) in mineOptions"
            :key="i"
            class="chip mb"
            :class="{ on: form.mines.indexOf(t) > -1 }"
            @click="toggleKey('mines', t)"
          >{{ t }}</view>
        </view>

        <view class="row slow" @click="form.slowWarm = !form.slowWarm">
          <view class="checkbox" :class="{ on: form.slowWarm }"><text v-if="form.slowWarm" class="check">✓</text></view>
          <text class="f24 t2 grow">我是慢热型，想开慢热匹配模式（优先推荐同样慢热的人）</text>
        </view>
      </view>

      <!-- 4 公约 -->
      <view v-if="step === 3">
        <text class="ob-title">{{ resultTitle }}</text>
        <text class="ob-sub">{{ resultDesc }}</text>

        <view class="result">
          <text class="r-mbti">{{ form.mbti }}</text>
          <text class="f26 t2">{{ form.mbtiName }} · {{ resultVibe }}</text>
        </view>

        <view class="pledge-box">
          <text class="f26 bold">🌸 她岛女性友好公约</text>
          <view v-for="(p, i) in pledge" :key="i" class="prow">
            <text class="f24 t2">· {{ p }}</text>
          </view>
        </view>

        <view class="row agree" @click="agreed = !agreed">
          <view class="checkbox" :class="{ on: agreed }"><text v-if="agreed" class="check">✓</text></view>
          <text class="f24 t2 grow">我已阅读并同意公约，也愿意被同样温柔地对待</text>
        </view>
      </view>

      <view class="btn btn-primary big" :class="{ disabled: !canNext }" @click="next">
        {{ step === 3 ? '进入她岛' : '继续' }}
      </view>
      <text v-if="step < 3" class="skip" @click="skip">以后再说 ›</text>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import * as mock from '../../mock/index.js'
import * as expect_lib from '../../mock/taxonomy.js'
import * as store from '../../store/index.js'

const stepNames = ['名片', '性格', '期待', '公约']
const interests = mock.INTEREST_TAGS.slice(0, 24)
const questions = mock.PERSONA_QUESTIONS
const pledge = mock.GIRL_PLEDGE
const expectOptions = expect_lib.EXPECT_OPTIONS
// 雷点选项 = 真实自述里最高频的那几个（已去重）
const mineOptions = expect_lib.MINE_QUICK.concat(['暧昧越界', '负能量过重'])

const step = ref(0)
const qi = ref(0)
const agreed = ref(false)
const tally = reactive({ E: 0, I: 0, N: 0, S: 0, F: 0, T: 0, P: 0, J: 0 })
const form = reactive({
  nickname: '', bio: '', interests: [], mbti: '', mbtiName: '', vibe: '',
  expect: [], mines: [], slowWarm: false
})

const canNext = computed(function () {
  if (step.value === 0) return !!form.nickname.trim()
  if (step.value === 2) return form.expect.length > 0
  if (step.value === 3) return agreed.value
  return false
})

const resultTitle = computed(function () {
  return form.nickname ? form.nickname + '，你是' + form.mbtiName : '你是' + form.mbtiName
})

const resultDesc = computed(function () {
  return '她岛会按这个气质，帮你找到同频的人'
})

const resultVibe = computed(function () {
  const item = mock.MBTI.filter(function (m) { return m.code === form.mbti })[0]
  return item ? item.vibe : '温柔治愈'
})

function toggle(t) {
  const i = form.interests.indexOf(t)
  if (i > -1) form.interests.splice(i, 1)
  else form.interests.push(t)
}

function toggleKey(field, key) {
  const list = form[field]
  const i = list.indexOf(key)
  if (i > -1) list.splice(i, 1)
  else list.push(key)
}

function answer(k) {
  const q = questions[qi.value]
  tally[q[k].w] += 1
  if (qi.value < questions.length - 1) {
    qi.value += 1
  } else {
    calcMbti()
    step.value = 2
  }
}


function calcMbti() {
  const pairs = [['E', 'I'], ['N', 'S'], ['F', 'T'], ['P', 'J']]
  let code = ''
  pairs.forEach(function (p) {
    code += tally[p[0]] >= tally[p[1]] ? p[0] : p[1]
  })
  form.mbti = code
  const item = mock.MBTI.filter(function (m) { return m.code === code })[0]
  form.mbtiName = item ? item.name : '理想诗人'
  form.vibe = item ? item.vibe : '温柔治愈'
}

function next() {
  if (!canNext.value) {
    const tips = ['先给自己起个昵称吧', '', '至少选一个你想找的关系', '勾选公约才能进岛哦']
    uni.showToast({ title: tips[step.value] || '继续吧', icon: 'none' })
    return
  }
  if (step.value === 0) {
    step.value = 1
  } else if (step.value === 2) {
    step.value = 3
  } else if (step.value === 3) {
    finish()
  }
}

function finish() {
  store.updateProfile({
    nickname: form.nickname,
    bio: form.bio,
    interests: form.interests.slice(),
    mbti: form.mbti,
    mbtiName: form.mbtiName,
    vibe: form.vibe,
    testTaken: true,
    // V2：关系期待与雷点
    expect: form.expect.slice(),
    mines: form.mines.slice(),
    socialRhythm: form.slowWarm ? ['慢热型', '偏好低强度开局'] : []
  })
  store.setSlowWarm(form.slowWarm)
  store.verifyGirl(form.nickname)
  store.agreePledge()
  store.setOnboarded()
  uni.reLaunch({ url: '/pages/index/index' })
}

function skip() {
  store.setOnboarded()
  uni.reLaunch({ url: '/pages/index/index' })
}
</script>

<style scoped>
.ob {
  padding-top: 40rpx;
}

.steps {
  margin-bottom: 40rpx;
}

.step-dot {
  width: 60rpx;
  height: 8rpx;
  border-radius: 4rpx;
  background: var(--line);
  margin-right: 10rpx;
}

.step-dot.on {
  background: var(--taro);
}

.ob-title {
  display: block;
  font-size: 44rpx;
  font-weight: 700;
  color: var(--t1);
  line-height: 1.4;
}

.ob-title.q {
  margin-top: 20rpx;
  font-size: 36rpx;
}

.ob-sub {
  display: block;
  margin-top: 14rpx;
  font-size: 26rpx;
  color: var(--t2);
  line-height: 1.6;
}

.mt32 {
  margin-top: 32rpx;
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

.tag-wrap {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
}

.mb {
  margin-bottom: 16rpx;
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
  margin-top: 32rpx;
  padding: 36rpx;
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
  letter-spacing: 4rpx;
}

.pledge-box {
  margin-top: 32rpx;
  padding: 28rpx;
  border-radius: 28rpx;
  background: var(--fill);
}

.prow {
  margin-top: 10rpx;
}

.agree {
  margin-top: 32rpx;
}

.checkbox {
  width: 40rpx;
  height: 40rpx;
  border-radius: 12rpx;
  border: 2rpx solid var(--line);
  margin-right: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.checkbox.on {
  background: var(--taro);
  border-color: transparent;
}

.check {
  color: #fff;
  font-size: 24rpx;
  font-weight: 700;
}

.big {
  margin-top: 56rpx;
  height: 96rpx;
  border-radius: 48rpx;
}

.slow {
  margin-top: 32rpx;
}

.skip {
  display: block;
  margin-top: 28rpx;
  text-align: center;
  font-size: 24rpx;
  color: var(--t3);
}
</style>
