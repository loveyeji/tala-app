# 她岛 Tala · App（uni-app 跨端版）

女生专属的「温柔游戏陪伴」社区 App：同频玩伴、陪伴点单、情绪树洞、陪伴手记。
一套代码可编译到 **Android / iOS / H5 / 微信小程序**。

## 实际效果预览

以下均为 H5 端（390 × 844）运行截图，见 [`docs/screenshots/`](docs/screenshots/)。

| 首页 · 同频推荐 | 点单 · 女性友好筛选 |
| --- | --- |
| ![首页](docs/screenshots/01-home.png) | ![点单](docs/screenshots/02-order.png) |

| 真实用户洞察 · 36 份自述 | 避雷清单 · 高频雷点榜 |
| --- | --- |
| ![洞察](docs/screenshots/03-research.png) | ![避雷](docs/screenshots/04-block.png) |

| 金币与星贝 · 充值 | 我的 · 名片与钱包 |
| --- | --- |
| ![充值](docs/screenshots/05-recharge.png) | ![我的](docs/screenshots/06-profile.png) |

## 真实用户洞察数据

`src/mock/userResearch.js` 存档了 **36 份真实用户自我介绍**的结构化提取：

- 只保留「找搭子一起玩」相关维度，找对象 / CP / 奔现表述统一转为去性缘化的陪伴定位
- 高频结论：最介意「冷暴力 (14)」「已读不回 (10)」「边界感差 (12)」，最想要「有回应 (23)」「被包容 (23)」
- 这些频次直接驱动标签体系（`taxonomy.js`）、快捷雷点排序、匹配理由文案与界面榜单

## 技术栈

- uni-app 3（Vue 3 + `<script setup>`）+ Vite 5
- 本地 mock 数据 + 加密持久化（`uni.setStorageSync`），无后端即可完整体验
- 设计系统：紫 · 白 · 玻璃磨砂，深色模式跟随系统，安全区适配

## 快速开始

```bash
# 安装依赖（国内建议加镜像）
npm i --registry=https://registry.npmmirror.com

# H5 预览（浏览器 / 内置预览）
npm run dev:h5

# 手机端实时预览（App 运行到手机或模拟器，需 HBuilderX 或自定义运行基座）
npm run dev:app

# 打包
npm run build:h5          # 静态站点
npm run build:app         # App 资源包（再用 HBuilderX 云打包 / 离线打包）
npm run build:mp-weixin   # 微信小程序
```

## 目录结构

```
src/
├── main.js                 # 应用入口
├── App.vue                 # 全局设计系统（CSS 变量 + 深色模式）
├── pages.json              # 页面路由与导航栏配置
├── manifest.json           # App / H5 / 小程序配置
├── mock/index.js           # 本地 mock 数据（由小程序 mock 迁移）
├── store/index.js          # reactive 全局状态 + 加密持久化
├── utils/                  # 加密、时间/数字格式化
├── components/             # TalaNav / TalaTabbar / CompanionCard / NoteCard
└── pages/
    ├── index/       推荐首页（陪伴需求 · 同频推荐 · 手记 · 公约）
    ├── community/   社区（话题筛选 + 瀑布流笔记）
    ├── order/       点单（游戏 / 陪伴类型 / 女性友好分级筛选）
    ├── message/     消息（弱化未读焦虑的温和文案）
    ├── profile/     我的（名片 · 陪伴等级 · 设置）
    ├── publish/     发布笔记 / 发布陪伴服务
    ├── companion/   陪玩主页（服务 · 评价 · 手记）
    ├── confirm/     确认订单（时长 · 备注 · 金币支付）
    ├── chat/        聊天（含订单专属会话）
    ├── note/        笔记详情（点赞 / 收藏 / 评论）
    ├── onboard/     首次引导（名片 → 性格测试 → 公约）
    ├── persona/     疗愈人格测评
    ├── research/    真实用户洞察（36 份自述统计看板 + 档案列表）
    ├── expect/      关系期待（带真实自述人数参考）
    ├── block/       避雷清单（高频雷点一键加入）
    ├── commquiz/    沟通风格测试
    └── recharge/    金币与星贝（充值档位 · 首充翻倍 · 账单流水）
```

## 产品要点

- **女性友好分级**：只衡量认证、公约遵守与被接住的程度，与技术和消费无关
- **货币系统**：1 元 = 10 金币，点单扣金币；星贝是充值赠送的心意贝，余额不足 1:1 自动补上；首充翻倍；不弹窗催充值、不做金币排名
- **陪伴等级**：以「被陪伴的时长」命名（初岛之光 → 她岛陪伴者），替代竞技段位
- **弱化数据焦虑**：未读不说条数，改说「有人给你留了句话」；个人数据默认折叠
- **订单专属会话**：下单后自动生成会话，沟通、交付、售后都在同一条里

## 打包成 Android / iOS

1. 安装 [HBuilderX](https://www.dcloud.io/hbuilderx.html)（App 开发版）
2. 用 HBuilderX 打开本目录 → 运行 → 运行到手机或模拟器（先体验）
3. 发行 → 原生 App 云打包，选择 Android（apk/aab）或 iOS（ipa）
   - Android：填包名（如 `com.tala.island`）+ 使用自有证书或 DCloud 公用证书
   - iOS：需要 Apple 开发者账号的 p12 证书与描述文件
4. 命令行用户：`npm run build:app` 产出 `dist/build/app`，再用 HBuilderX 或 CLI 打包原生工程

> 提示：`src/manifest.json` 里的 `appid` 需在 [DCloud 开发者中心](https://dev.dcloud.net.cn/) 申请后填写；首次运行建议先获取 AppID。

## 接后端

`src/store/index.js` 是唯一的数据出入口：把内部实现替换为 HTTP / 云函数调用即可，
页面层 API（如 `allServices()`、`createOrder()`、`sendMessage()`）保持不变。
