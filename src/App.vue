<script>
import { initState } from './store/index.js'

export default {
  onLaunch() {
    initState()
  },
  onShow() {},
  onHide() {}
}
</script>

<style>
/* ============ 她岛 Tala · 全局设计系统 ============
 * 调性：低饱和手账风 + 真实同好社区感
 * 规则：渐变只做小面积装饰；不做整面渐变背景、渐变文字、发光与 3D
 * 尺寸基准：750rpx 设计稿，1px = 2rpx
 */
page {
  /* ---- 色板：低饱和柔色 ---- */
  --taro: #9d8cd4;          /* 芋泥紫 · 主色 */
  --taro-deep: #7f6cbd;     /* 主色深调 · 选中/按下 */
  --taro-soft: #efeafb;     /* 主色浅底 · 标签/底色块 */
  --taro-line: #e2dbf5;     /* 主色描边 */
  --pink: #f5c6d6;          /* 奶粉色 · 情绪/避雷标签 */
  --pink-soft: #fdeef3;
  --apricot: #ffd9b3;       /* 浅杏色 · 温暖型标签 */
  --apricot-soft: #fff3e6;
  --mint: #b8e0d2;          /* 薄荷绿 · 玩法标签 */
  --mint-soft: #eaf6f1;

  --bg: #faf8fc;            /* 奶白背景 */
  --card: #ffffff;          /* 奶白卡片 */
  --card-border: #f0ecf8;
  --line: #efeafb;
  --t1: #333038;            /* 正文深灰紫 */
  --t2: #6b6675;            /* 次级说明 */
  --t3: #9894a0;            /* 次要信息 */
  --primary: #9d8cd4;
  --primary2: #7f6cbd;
  --accent: #5fbfa4;

  --shadow: 0 2px 8px rgba(157, 140, 212, 0.08);
  --glass: rgba(255, 255, 255, 0.94);
  --fill: #f5f2fa;
  --bar: rgba(255, 255, 255, 0.96);
  --bubble: #ffffff;

  --r-card: 28rpx;
  --r-btn: 24rpx;
  --r-tag: 16rpx;

  background: var(--bg);
  color: var(--t1);
  font-size: 30rpx;
  font-family: -apple-system, BlinkMacSystemFont, 'Source Han Sans CN', 'Source Han Sans SC',
    'PingFang SC', 'Noto Sans CJK SC', 'Microsoft YaHei', sans-serif;
  -webkit-font-smoothing: antialiased;
}

@media (prefers-color-scheme: dark) {
  page {
    --taro: #b3a3e8;
    --taro-deep: #9d8cd4;
    --taro-soft: #2b2542;
    --taro-line: #3a3258;
    --pink: #d59ab4;
    --pink-soft: #3a2634;
    --apricot: #d9a874;
    --apricot-soft: #3a2f24;
    --mint: #7cc0a9;
    --mint-soft: #22372f;

    --bg: #16141f;
    --card: #1e1b2b;
    --card-border: #2a2540;
    --line: #2a2540;
    --t1: #ece7f7;
    --t2: #a49db8;
    --t3: #7d7791;
    --primary: #b3a3e8;
    --primary2: #9d8cd4;
    --accent: #7cc0a9;
    --shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.34);
    --glass: rgba(30, 27, 43, 0.94);
    --fill: #241f36;
    --bar: rgba(30, 27, 43, 0.96);
    --bubble: #262139;
    color-scheme: dark;
  }
}

view,
text,
input,
textarea,
button,
image,
scroll-view {
  box-sizing: border-box;
}

button::after {
  border: none;
}

/* ---------- 极淡氛围底纹（替代大面积渐变光晕） ---------- */
.aurora {
  position: fixed;
  left: -220rpx;
  top: -300rpx;
  width: 560rpx;
  height: 560rpx;
  border-radius: 50%;
  background: #f2eefb;
  pointer-events: none;
  z-index: 0;
}

.aurora-2 {
  position: fixed;
  right: -260rpx;
  top: 400rpx;
  width: 480rpx;
  height: 480rpx;
  border-radius: 50%;
  background: #fbF3f7;
  pointer-events: none;
  z-index: 0;
}

@media (prefers-color-scheme: dark) {
  .aurora {
    background: #1d1930;
  }
  .aurora-2 {
    background: #221c2c;
  }
}

/* ---------- 布局 ---------- */
.page {
  min-height: 100vh;
  position: relative;
  z-index: 1;
  padding-bottom: calc(180rpx + env(safe-area-inset-bottom));
}

.pad {
  padding-left: 28rpx;
  padding-right: 28rpx;
}

.row {
  display: flex;
  flex-direction: row;
  align-items: center;
}

.col {
  display: flex;
  flex-direction: column;
}

.between {
  justify-content: space-between;
}

.center {
  justify-content: center;
}

.wrap {
  flex-wrap: wrap;
}

.grow {
  flex: 1;
  min-width: 0;
}

.ellipsis {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.clamp2 {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}

/* ---------- 卡片（圆角 14px / 奶白 / 极淡阴影） ---------- */
.card {
  background: var(--card);
  border: 1rpx solid var(--card-border);
  border-radius: var(--r-card);
  box-shadow: var(--shadow);
}

.card-solid {
  background: var(--card);
  border: 1rpx solid var(--card-border);
  border-radius: var(--r-card);
  box-shadow: var(--shadow);
}

/* ---------- 文字层级 ---------- */
.t1 {
  color: var(--t1);
}
.t2 {
  color: var(--t2);
}
.t3 {
  color: var(--t3);
}
.primary {
  color: var(--primary);
}
.accent {
  color: var(--accent);
}
.pink {
  color: #c9739a;
}
.gold {
  color: #c99a3f;
}

.f22 {
  font-size: 24rpx;
}
.f24 {
  font-size: 26rpx;
}
.f26 {
  font-size: 28rpx;
}
.f32 {
  font-size: 36rpx;
}
.f40 {
  font-size: 42rpx;
}
.bold {
  font-weight: 700;
}

/* 标题层级：大标题 21px / 副标题 16px / 正文 14.5px / 辅助 12px */
.h1 {
  font-size: 42rpx;
  font-weight: 700;
  color: var(--t1);
  line-height: 1.35;
}

.h2 {
  font-size: 32rpx;
  font-weight: 700;
  color: var(--t1);
}

.h3 {
  font-size: 30rpx;
  font-weight: 600;
  color: var(--t1);
}

.body {
  font-size: 29rpx;
  color: var(--t2);
  line-height: 1.65;
}

.cap {
  font-size: 24rpx;
  color: var(--t3);
  line-height: 1.6;
}

/* ---------- 头像 ---------- */
.avatar {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 38rpx;
  overflow: hidden;
  flex-shrink: 0;
  background: var(--taro-soft);
  color: var(--taro-deep);
}

.avatar-sm {
  width: 52rpx;
  height: 52rpx;
  font-size: 26rpx;
}

.avatar-lg {
  width: 132rpx;
  height: 132rpx;
  font-size: 62rpx;
}

/* ---------- 按钮（实色/描边，拒绝渐变发光） ---------- */
.btn {
  height: 88rpx;
  border-radius: var(--r-btn);
  font-size: 30rpx;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.btn-primary {
  background: var(--taro);
  color: #fff;
}

.btn-deep {
  background: var(--taro-deep);
  color: #fff;
}

.btn-accent {
  background: var(--accent);
}

.btn-pink {
  background: #e7a8c2;
}

.btn-ghost {
  background: transparent;
  color: var(--taro-deep);
  border: 2rpx solid var(--taro-line);
}

.btn-soft {
  background: var(--taro-soft);
  color: var(--taro-deep);
}

.btn-sm {
  height: 64rpx;
  border-radius: 20rpx;
  font-size: 26rpx;
  padding: 0 26rpx;
}

.btn.disabled {
  opacity: 0.45;
  background: var(--taro-line);
  color: #fff;
}

/* ---------- Tab / Chip（浅灰底，选中浅紫） ---------- */
.chip {
  display: inline-flex;
  align-items: center;
  height: 64rpx;
  padding: 0 26rpx;
  border-radius: 20rpx;
  background: #f3f0f8;
  color: var(--t2);
  font-size: 26rpx;
  margin-right: 14rpx;
  flex-shrink: 0;
}

.chip.on {
  background: var(--taro);
  color: #fff;
  font-weight: 600;
}

/* ---------- 标签：属性(紫) / 玩法(绿) / 避雷(粉) ---------- */
.tag {
  display: inline-block;
  padding: 6rpx 16rpx;
  border-radius: var(--r-tag);
  background: var(--taro-soft);
  color: #6f5cae;
  font-size: 22rpx;
  margin-right: 10rpx;
  margin-bottom: 8rpx;
}

.tag-mint {
  background: var(--mint-soft);
  color: #3f8c72;
}

.tag-purple {
  background: var(--taro-soft);
  color: #6f5cae;
}

.tag-pink {
  background: var(--pink-soft);
  color: #c9739a;
}

.tag-apricot {
  background: var(--apricot-soft);
  color: #b07a3c;
}

.tag-line {
  background: transparent;
  border: 2rpx solid var(--taro-line);
  color: var(--taro-deep);
}

/* ---------- 进度条：细线无渐变 ---------- */
.track {
  height: 4rpx;
  border-radius: 4rpx;
  background: var(--taro-soft);
  overflow: hidden;
}

.track-fill {
  height: 4rpx;
  border-radius: 4rpx;
  background: var(--taro);
}

/* ---------- 其它 ---------- */
.divider {
  height: 1rpx;
  background: var(--line);
}

.empty {
  padding: 120rpx 0;
  text-align: center;
  color: var(--t3);
  font-size: 28rpx;
}

.empty-ico {
  font-size: 72rpx;
  display: block;
  margin-bottom: 20rpx;
  opacity: 0.6;
}

.input {
  width: 100%;
  height: 88rpx;
  background: var(--fill);
  border: 2rpx solid var(--line);
  border-radius: var(--r-btn);
  padding: 0 24rpx;
  color: var(--t1);
  font-size: 29rpx;
}

.textarea {
  width: 100%;
  min-height: 240rpx;
  background: var(--fill);
  border: 2rpx solid var(--line);
  border-radius: var(--r-btn);
  padding: 24rpx;
  color: var(--t1);
  font-size: 29rpx;
  line-height: 1.65;
}

.safe-bottom {
  padding-bottom: env(safe-area-inset-bottom);
}
</style>
