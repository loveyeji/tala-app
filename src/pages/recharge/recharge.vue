<template>
  <view class="page">
    <view class="aurora"></view>
    <tala-nav title="金币与星贝" subtitle="按需充一点，不用囤" back></tala-nav>

    <view class="pad">
      <!-- 余额卡：两种货币都有 logo，不再是裸露的数字 -->
      <view class="wallet-card">
        <view class="bal" @click="pickCurrency('coin')">
          <view class="coin-logo" :class="{ 'logo-on': cur === 'coin' }">
            <text class="logo-ico">{{ meta.coin.icon }}</text>
          </view>
          <view class="grow bal-col">
            <text class="bal-num">{{ currency.coin }} <text class="bal-unit">金币</text></text>
            <text class="cap">≈ ¥{{ yuan(currency.coin) }} · 用来约一段陪伴</text>
          </view>
        </view>
        <view class="divider-h"></view>
        <view class="bal" @click="pickCurrency('diamond')">
          <view class="coin-logo logo-diamond" :class="{ 'logo-on': cur === 'diamond' }">
            <text class="logo-ico">{{ meta.diamond.icon }}</text>
          </view>
          <view class="grow bal-col">
            <text class="bal-num">{{ currency.diamond }} <text class="bal-unit">星贝</text></text>
            <text class="cap">1 星贝 = 1 金币，金币不够时自动补上</text>
          </view>
        </view>
      </view>

      <!-- 首充双倍 -->
      <view v-if="!currency.firstRecharged" class="first-gift">
        <text class="fg-ico">🎁</text>
        <view class="grow">
          <text class="f26 bold">第一次充值，金币翻倍</text>
          <text class="cap">任意档位都多送一份等额金币，只此一次</text>
        </view>
      </view>

      <!-- 档位 -->
      <view class="sec-title">选一个档位</view>
      <view class="pack-grid">
        <view
          v-for="p in packs"
          :key="p.id"
          class="pack"
          :class="{ on: picked && picked.id === p.id }"
          @click="pick(p)"
        >
          <text v-if="p.tag" class="pack-tag">{{ p.tag }}</text>
          <view class="pack-logo"><text class="pack-ico">🪙</text></view>
          <text class="pack-coin">{{ p.coin }}</text>
          <text class="cap">金币</text>
          <text v-if="p.bonus || firstDouble" class="pack-bonus">
            赠 {{ p.bonus + (firstDouble ? p.coin : 0) }}
          </text>
          <text v-if="p.diamond" class="pack-diamond">🐚 +{{ p.diamond }}</text>
          <view class="pack-price">¥{{ p.price }}</view>
        </view>
      </view>

      <!-- 支付方式 -->
      <view class="sec-title">支付方式</view>
      <view class="pay-list">
        <view
          v-for="m in methods"
          :key="m.key"
          class="pay-row"
          :class="{ on: method === m.key }"
          @click="method = m.key"
        >
          <text class="pay-ico">{{ m.icon }}</text>
          <text class="grow body">{{ m.name }}</text>
          <text v-if="m.desc" class="cap">{{ m.desc }}</text>
          <text class="pay-tick">{{ method === m.key ? '✓' : '' }}</text>
        </view>
      </view>

      <!-- 本次到账 -->
      <view class="gain-box">
        <view class="row between">
          <text class="f26 t2">本次到账</text>
          <text class="gain-num">🪙 {{ gainCoin }}</text>
        </view>
        <text v-if="gainDiamond" class="cap gain-sub">🐚 额外赠送 {{ gainDiamond }} 星贝</text>
        <text class="cap gain-sub">实付 ¥{{ picked ? picked.price : 0 }}（演示环境，不会发生真实扣款）</text>
      </view>

      <view class="btn btn-primary big" :class="{ disabled: !picked }" @click="pay">
        {{ picked ? '确认支付 ¥' + picked.price : '先选一个档位' }}
      </view>

      <!-- 说明 -->
      <view class="tip-box">
        <text class="cap">🫧 金币用来约一段陪伴，用多少充多少就好。星贝是充值赠送的心意贝，金币不够时会自动帮你补上，不会浪费。</text>
        <text class="cap">她岛不会在首页弹窗催你充值，也不会用金币排名。</text>
      </view>

      <!-- 账单 -->
      <view class="sec-title">账单流水</view>
      <view class="bill-box">
        <view v-for="b in bills" :key="b.id" class="bill-row">
          <view class="grow">
            <text class="f26 t1">{{ b.title }}</text>
            <text class="cap">{{ timeText(b.time) }}{{ b.pay ? ' · ' + b.pay : '' }}</text>
          </view>
          <text class="bill-amt" :class="{ plus: b.amount.indexOf('+') === 0 }">{{ b.amount }}</text>
        </view>
        <text v-if="!bills.length" class="cap">还没有账单记录</text>
      </view>
    </view>

    <!-- 支付成功 -->
    <view v-if="done" class="mask" @click="done = null">
      <view class="sheet" @click.stop>
        <view class="ok-logo"><text class="ok-ico">{{ meta.coin.icon }}</text></view>
        <text class="h3 ok-title">充值成功</text>
        <text class="cap ok-sub">
          到账 {{ done.gain }} 金币{{ done.bonusDiamond ? '，另外收到 ' + done.bonusDiamond + ' 星贝' : '' }}
        </text>
        <view class="row ok-bal">
          <view class="ok-bal-item">
            <text class="ok-bal-num">🪙 {{ done.coin }}</text>
            <text class="cap">金币</text>
          </view>
          <view class="ok-bal-item">
            <text class="ok-bal-num">🐚 {{ done.diamond }}</text>
            <text class="cap">星贝</text>
          </view>
        </view>
        <view class="btn btn-soft btn-sm ok-btn" @click="done = null">好啦</view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import TalaNav from '../../components/TalaNav.vue'
import * as store from '../../store/index.js'
import * as mock from '../../mock/index.js'

const packs = mock.RECHARGE_PACKS
const methods = mock.PAY_METHODS
const meta = mock.CURRENCY_META

const currency = computed(function () { return store.state.currency })
const bills = computed(function () { return store.getBills() })
const cur = ref('coin')
const method = ref('wechat')
const picked = ref(packs[0])
const done = ref(null)
const paying = ref(false)

const firstDouble = computed(function () { return !currency.value.firstRecharged })

const gainCoin = computed(function () {
  if (!picked.value) return 0
  return picked.value.coin + picked.value.bonus + (firstDouble.value ? picked.value.coin : 0)
})
const gainDiamond = computed(function () { return picked.value ? (picked.value.diamond || 0) : 0 })

function pickCurrency(key) {
  cur.value = key
}

function pick(p) {
  picked.value = p
}

function yuan(coin) {
  return mock.coinToYuan(coin || 0)
}

function timeText(t) {
  const d = new Date(t)
  const p = function (n) { return n < 10 ? '0' + n : '' + n }
  return (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + p(d.getHours()) + ':' + p(d.getMinutes())
}

function pay() {
  if (!picked.value || paying.value) return
  paying.value = true
  uni.showLoading({ title: '支付中…', mask: true })
  setTimeout(function () {
    uni.hideLoading()
    const res = store.recharge(picked.value, { method: method.value })
    paying.value = false
    if (!res) return
    done.value = res
    uni.showToast({ title: '已到账 ' + res.gain + ' 金币', icon: 'none' })
  }, 900)
}

onShow(function () {
  cur.value = 'coin'
})
</script>

<style scoped>
.wallet-card {
  margin-top: 12rpx;
  padding: 26rpx 28rpx;
  border-radius: var(--r-card);
  background: var(--card);
  border: 1rpx solid var(--card-border);
  box-shadow: var(--shadow);
}

.bal {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 12rpx 0;
}

/* 货币 logo：圆形渐变底 + emoji，不再只是文字 */
.coin-logo {
  width: 76rpx;
  height: 76rpx;
  border-radius: 50%;
  margin-right: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #F7D08A, #EFB267);
  box-shadow: 0 6rpx 16rpx rgba(239, 178, 103, 0.35);
}

.logo-diamond {
  background: linear-gradient(135deg, #C8D9FF, #A9B8F5);
  box-shadow: 0 6rpx 16rpx rgba(169, 184, 245, 0.35);
}

.logo-on {
  border: 3rpx solid var(--taro-deep);
}

.logo-ico {
  font-size: 36rpx;
}

.bal-col {
  display: flex;
  flex-direction: column;
}

.bal-num {
  font-size: 38rpx;
  font-weight: 700;
  color: var(--t1);
}

.bal-unit {
  font-size: 24rpx;
  font-weight: 500;
  color: var(--t3);
}

.divider-h {
  height: 1rpx;
  background: var(--line);
  margin: 14rpx 0;
}

.first-gift {
  margin-top: 24rpx;
  padding: 22rpx 26rpx;
  border-radius: var(--r-card);
  background: var(--pink-soft);
  display: flex;
  flex-direction: row;
  align-items: center;
}

.fg-ico {
  font-size: 36rpx;
  margin-right: 18rpx;
}

.bold {
  font-weight: 700;
  color: var(--t1);
}

.sec-title {
  display: block;
  margin: 32rpx 0 18rpx;
  font-size: 30rpx;
  font-weight: 700;
  color: var(--t1);
}

.pack-grid {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
}

.pack {
  position: relative;
  width: 216rpx;
  padding: 20rpx 12rpx 18rpx;
  margin: 0 12rpx 16rpx 0;
  border-radius: 24rpx;
  background: var(--card);
  border: 2rpx solid var(--card-border);
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: var(--shadow);
}

.pack:nth-child(3n) {
  margin-right: 0;
}

.pack.on {
  border: 2rpx solid var(--taro);
  background: var(--taro-soft);
}

.pack-tag {
  position: absolute;
  top: -14rpx;
  left: 50%;
  transform: translateX(-50%);
  padding: 2rpx 14rpx;
  border-radius: 18rpx;
  font-size: 20rpx;
  color: #fff;
  background: var(--taro);
  white-space: nowrap;
}

.pack-logo {
  width: 60rpx;
  height: 60rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #F7D08A, #EFB267);
  display: flex;
  align-items: center;
  justify-content: center;
}

.pack-ico {
  font-size: 30rpx;
}

.pack-coin {
  margin-top: 10rpx;
  font-size: 34rpx;
  font-weight: 700;
  color: var(--t1);
}

.pack-bonus {
  margin-top: 8rpx;
  font-size: 22rpx;
  color: #c9739a;
}

.pack-diamond {
  margin-top: 6rpx;
  font-size: 22rpx;
  color: var(--taro-deep);
}

.pack-price {
  margin-top: 12rpx;
  font-size: 26rpx;
  font-weight: 600;
  color: var(--t2);
}

.pay-list {
  background: var(--card);
  border: 1rpx solid var(--card-border);
  border-radius: var(--r-card);
  padding: 0 24rpx;
  box-shadow: var(--shadow);
}

.pay-row {
  height: 96rpx;
  display: flex;
  flex-direction: row;
  align-items: center;
  border-bottom: 2rpx solid var(--line);
}

.pay-row:last-child {
  border-bottom: none;
}

.pay-ico {
  font-size: 30rpx;
  margin-right: 18rpx;
}

.pay-tick {
  color: var(--taro-deep);
  font-size: 30rpx;
  font-weight: 700;
  margin-left: 12rpx;
}

.gain-box {
  margin-top: 28rpx;
  padding: 24rpx 26rpx;
  border-radius: var(--r-card);
  background: var(--taro-soft);
}

.gain-num {
  font-size: 36rpx;
  font-weight: 700;
  color: var(--taro-deep);
}

.gain-sub {
  display: block;
  margin-top: 8rpx;
}

.big {
  margin-top: 32rpx;
  height: 96rpx;
  border-radius: 48rpx;
}

.disabled {
  opacity: 0.5;
}

.tip-box {
  margin-top: 24rpx;
  padding: 22rpx 24rpx;
  border-radius: 24rpx;
  background: var(--fill);
}

.tip-box .cap {
  display: block;
  line-height: 1.7;
}

.bill-box {
  background: var(--card);
  border: 1rpx solid var(--card-border);
  border-radius: var(--r-card);
  padding: 8rpx 24rpx;
  box-shadow: var(--shadow);
}

.bill-row {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 20rpx 0;
  border-bottom: 2rpx solid var(--line);
}

.bill-row:last-child {
  border-bottom: none;
}

.bill-amt {
  font-size: 28rpx;
  font-weight: 700;
  color: var(--t3);
}

.bill-amt.plus {
  color: var(--taro-deep);
}

.mask {
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  background: rgba(51, 48, 56, 0.34);
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
}

.sheet {
  width: 560rpx;
  background: var(--card);
  border-radius: 32rpx;
  padding: 44rpx 36rpx 36rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.ok-logo {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  background: linear-gradient(135deg, #F7D08A, #EFB267);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10rpx 24rpx rgba(239, 178, 103, 0.4);
}

.ok-ico {
  font-size: 56rpx;
}

.ok-title {
  margin-top: 24rpx;
  font-size: 34rpx;
}

.ok-sub {
  margin-top: 10rpx;
  text-align: center;
}

.ok-bal {
  margin-top: 28rpx;
  width: 100%;
}

.ok-bal-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.ok-bal-num {
  font-size: 32rpx;
  font-weight: 700;
  color: var(--t1);
}

.ok-btn {
  margin-top: 32rpx;
  width: 100%;
}
</style>
