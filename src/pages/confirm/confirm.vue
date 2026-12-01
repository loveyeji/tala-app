<template>
  <view class="page">
    <tala-nav title="约一段陪伴" :back="true" subtitle="慢慢来，先看看清楚"></tala-nav>

    <view class="pad" v-if="c.id">
      <view class="card-box">
        <view class="row">
          <view class="avatar">{{ c.avatar }}</view>
          <view class="grow ccol">
            <text class="cname">{{ c.name }}</text>
            <text class="f22 t3">{{ c.mbti }} · {{ c.friendlyIcon }} {{ c.friendlyName }}</text>
          </view>
        </view>
        <view class="divider mg"></view>
        <text class="svc-name">{{ serviceName }}</text>
        <text class="f24 t2">{{ game }} · 陪伴 {{ hours }} 小时</text>
      </view>

      <text class="label">时长</text>
      <view class="row hours">
        <view
          v-for="h in [1, 2, 3, 4]"
          :key="h"
          class="hour"
          :class="{ on: hours === h }"
          @click="hours = h"
        >{{ h }} 小时</view>
      </view>

      <text class="label">想和她说点什么（可选）</text>
      <textarea v-model="remark" class="textarea" placeholder="例如：今天心情不太好，想有人陪我说说话" placeholder-style="color:#A69DBF"></textarea>

      <view class="pledge-box">
        <text class="f24 t2">🌸 她岛只衡量温柔：不评判、不催促、不索取私人信息。陪伴开始前可随时取消。</text>
      </view>

      <view class="pay">
        <view class="row between">
          <text class="f26 t2">合计</text>
          <view class="total-col">
            <text class="total">{{ total }} 金币</text>
            <text class="cap total-yuan">¥{{ yuanOf(total) }}（1 元 = 10 金币）</text>
          </view>
        </view>
        <view class="row bal-row">
          <text class="f22 t3 grow">🪙 {{ currency.coin }} 金币 · 🐚 {{ currency.diamond }} 星贝</text>
          <text class="f22" :class="enough ? 'ok' : 'warn'">{{ enough ? '余额够用' : '还差 ' + (total - balance) + ' 金币' }}</text>
        </view>
      </view>

      <view class="btn btn-primary big" @click="submit">
        {{ enough ? '约这段时间一起玩' : '去充一点金币' }}
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import TalaNav from '../../components/TalaNav.vue'
import * as store from '../../store/index.js'
import * as mock from '../../mock/index.js'

const c = ref({})
const hours = ref(2)
const remark = ref('')
const price = ref(0)
const serviceName = ref('')
const game = ref('')
const sid = ref('')

const currency = computed(function () { return store.state.currency })
/** 服务按「元 / 小时」标价，统一按 1 元 = 10 金币折算，和充值档位保持同一套汇率 */
const total = computed(function () { return mock.yuanToCoin(price.value * hours.value) })
const balance = computed(function () { return store.balance() })
const enough = computed(function () { return balance.value >= total.value })

function yuanOf(coin) {
  return mock.coinToYuan(coin)
}

function submit() {
  if (!enough.value) {
    uni.showModal({
      title: '金币还差一点',
      content: '本次需要 ' + total.value + ' 金币，当前可用 ' + balance.value + '。要现在去充一点吗？',
      confirmText: '去充值',
      cancelText: '再看看',
      success(res) {
        if (res.confirm) uni.navigateTo({ url: '/pages/recharge/recharge' })
      }
    })
    return
  }
  if (!store.payByCoin(total.value, serviceName.value)) {
    uni.showToast({ title: '支付没成功，再试一次吧', icon: 'none' })
    return
  }
  const order = store.createOrder({
    companionId: c.value.id,
    companionName: c.value.name,
    avatar: c.value.avatar,
    avatarBg: c.value.avatarBg,
    game: game.value,
    serviceName: serviceName.value,
    hours: hours.value,
    price: price.value,
    total: total.value,
    remark: remark.value,
    paidBy: 'coin'
  })
  const conv = store.getConversations().filter(function (x) { return x.orderId === order.id })[0]
  uni.showToast({ title: '已约好啦，去打个招呼吧', icon: 'none' })
  setTimeout(function () {
    uni.redirectTo({ url: '/pages/chat/chat?id=' + (conv ? conv.id : '') })
  }, 700)
}

onLoad(function (options) {
  const o = options || {}
  c.value = store.getCompanion(o.id) || {}
  sid.value = o.sid || ''
  price.value = Number(o.price || 0)
  serviceName.value = decodeURIComponent(o.name || '')
  game.value = decodeURIComponent(o.game || '')
})
</script>

<style scoped>
.card-box {
  margin-top: 20rpx;
  background: var(--card);
  border: 1rpx solid var(--card-border);
  border-radius: 30rpx;
  padding: 28rpx;
  box-shadow: var(--shadow);
}

.ccol {
  display: flex;
  flex-direction: column;
}

.cname {
  font-size: 30rpx;
  font-weight: 700;
  color: var(--t1);
}

.mg {
  margin: 22rpx 0;
}

.svc-name {
  font-size: 30rpx;
  font-weight: 700;
  color: var(--t1);
  display: block;
  margin-bottom: 6rpx;
}

.label {
  display: block;
  margin: 32rpx 0 16rpx;
  font-size: 26rpx;
  font-weight: 700;
  color: var(--t1);
}

.hours {
  display: flex;
  flex-direction: row;
}

.hour {
  height: 72rpx;
  padding: 0 28rpx;
  margin-right: 16rpx;
  border-radius: 36rpx;
  background: var(--fill);
  border: 1rpx solid var(--line);
  color: var(--t2);
  font-size: 26rpx;
  display: flex;
  align-items: center;
}

.hour.on {
  background: var(--taro);
  color: #fff;
  font-weight: 600;
}

.pledge-box {
  margin-top: 32rpx;
  padding: 24rpx;
  border-radius: 24rpx;
  background: var(--fill);
  line-height: 1.6;
}

.pay {
  margin-top: 32rpx;
  padding: 24rpx;
  border-radius: 24rpx;
  background: var(--card);
  border: 1rpx solid var(--card-border);
}

.total-col {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.total {
  font-size: 40rpx;
  font-weight: 700;
  color: var(--primary);
}

.total-yuan {
  margin-top: 4rpx;
}

.bal-row {
  margin-top: 14rpx;
}

.ok {
  color: var(--accent);
}

.warn {
  color: #d98a8a;
}

.big {
  margin-top: 40rpx;
  height: 96rpx;
  border-radius: 48rpx;
}
</style>
