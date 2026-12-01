<template>
  <view class="page">
    <view class="aurora"></view>

    <tala-nav title="沟通风格测试" subtitle="5 个小问题，帮你把标签补齐" back></tala-nav>

    <view class="pad">
      <!-- 未作答：答题 -->
      <block v-if="!done">
        <view class="prog">
          <text class="f22 t3">第 {{ step + 1 }} / {{ questions.length }} 题</text>
          <view class="prog-track">
            <view class="prog-fill" :style="{ width: ((step + 1) / questions.length * 100) + '%' }"></view>
          </view>
        </view>

        <view class="card q">
          <text class="q-title">{{ cur.q }}</text>
          <view
            v-for="(o, i) in cur.opts"
            :key="i"
            class="opt"
            :class="{ 'opt-on': answerIndex === i }"
            @click="answerIndex = i"
          >
            <text class="f26 t1">{{ o.t }}</text>
          </view>
        </view>

        <view class="row foot">
          <view v-if="step > 0" class="btn btn-ghost grow back" @click="prev">上一题</view>
          <view class="btn btn-primary grow" @click="next">{{ step === questions.length - 1 ? '看看结果' : '下一题' }}</view>
        </view>
      </block>

      <!-- 已作答：结果 -->
      <block v-else>
        <view class="card result">
          <text class="res-title">你的沟通风格标签</text>
          <view class="row wrap">
            <text v-for="t in resultTags" :key="t" class="chip on">{{ t }}</text>
          </view>
          <view v-for="(note, i) in resultNotes" :key="i" class="res-note">
            <text class="f24 t2">· {{ note }}</text>
          </view>
        </view>

        <view class="card result">
          <text class="res-title">🫧 她岛想对你说</text>
          <text class="f24 t2">慢热也没关系。这里没有人要求你秒回，也没有人会因为你安静而觉得被冷落。按你舒服的节奏来。</text>
        </view>

        <view class="row foot">
          <view class="btn btn-primary grow" @click="finish">用这套标签去匹配</view>
        </view>
        <view class="foot2">
          <text class="f22 t3" @click="restart">重新测一次</text>
        </view>
      </block>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import TalaNav from '../../components/TalaNav.vue'
import { COMM_QUIZ, COMM_RESULT_NOTE } from '../../mock/taxonomy.js'
import * as store from '../../store/index.js'

const questions = COMM_QUIZ
const step = ref(0)
const answerIndex = ref(-1)
const picks = ref([])
const resultTags = ref([])
const done = ref(false)

const cur = computed(function () { return questions[step.value] })

const resultNotes = computed(function () {
  return resultTags.value
    .filter(function (t) { return COMM_RESULT_NOTE[t] })
    .map(function (t) { return COMM_RESULT_NOTE[t] })
})

function next() {
  if (answerIndex.value < 0) {
    uni.showToast({ title: '选一个最像你的', icon: 'none' })
    return
  }
  picks.value.push(questions[step.value].opts[answerIndex.value].tags)
  answerIndex.value = -1
  if (step.value < questions.length - 1) {
    step.value += 1
  } else {
    const all = []
    picks.value.forEach(function (list) {
      list.forEach(function (t) { if (all.indexOf(t) === -1) all.push(t) })
    })
    resultTags.value = all
    done.value = true
  }
}

function prev() {
  if (step.value > 0) {
    step.value -= 1
    picks.value.pop()
  }
}

function finish() {
  store.saveCommQuiz(resultTags.value)
  uni.showToast({ title: '标签已更新', icon: 'none' })
  setTimeout(function () { uni.navigateBack() }, 600)
}

function restart() {
  step.value = 0
  picks.value = []
  answerIndex.value = -1
  done.value = false
}
</script>

<style scoped>
.prog {
  margin: 20rpx 0 16rpx;
}

.prog-track {
  margin-top: 10rpx;
  height: 10rpx;
  border-radius: 10rpx;
  background: var(--fill);
  overflow: hidden;
}

.prog-fill {
  height: 10rpx;
  background: var(--taro);
}

.q {
  padding: 30rpx 28rpx;
}

.q-title {
  font-size: 30rpx;
  font-weight: 700;
  color: var(--t1);
  margin-bottom: 20rpx;
}

.opt {
  padding: 24rpx 22rpx;
  border-radius: 22rpx;
  background: var(--fill);
  border: 1rpx solid var(--line);
  margin-bottom: 16rpx;
}

.opt-on {
  background: var(--taro-soft);
  border: 2rpx solid var(--taro-line);
}

.foot {
  margin-top: 32rpx;
}

.back {
  margin-right: 20rpx;
}

.result {
  padding: 30rpx 28rpx;
  margin-bottom: 24rpx;
}

.res-title {
  font-size: 28rpx;
  font-weight: 700;
  color: var(--t1);
  margin-bottom: 18rpx;
}

.res-note {
  margin-top: 12rpx;
}

.foot2 {
  margin-top: 24rpx;
  text-align: center;
}
</style>
