# 感官失序 · 手机竖版游戏框架

基于 Vue 3、TypeScript 和 Vite 的可点击前端原型，使用 9:16 手机竖屏构图。当前版本重点是跑通界面、导航、战斗交互和本地存档；剧情文案与正式美术仍为占位。

## 本地运行

```bash
npm install
npm run dev
```

浏览器打开终端显示的地址。建议使用手机模拟器或宽度 390px 左右的窗口。

## 已实现

- 标题页与白塔功能导航
- 十个地点左右选择；未解锁地点为占位状态
- 扑克牌战斗原型：8 张手牌、选择 1–5 张、净化/稳定/弃牌
- 疏导申请接受/拒绝与单人疏导室
- 商店的战利品、礼物、卡牌加入/删除三个入口
- 档案室 S/A/B/C 分级列表与个人详情页
- 宿舍的回顾、CG、音乐、本地存读档、返回主界面
- Hash 路由，适合 Cloudflare Pages 静态托管
- 设置使用 `localStorage`，存档槽位使用 IndexedDB

## GitHub 与 Cloudflare Pages

1. 在 GitHub 新建空仓库，例如 `sensory-disorder-game`。
2. 将本目录全部文件上传到仓库根目录并推送到 `main`。
3. 在 Cloudflare Dashboard 进入 **Workers & Pages → Create → Pages → Connect to Git**。
4. 选择仓库，设置：
   - Production branch：`main`
   - Build command：`npm run build`
   - Build output directory：`dist`
5. 部署。项目使用 Hash 路由，无需额外重写规则。

## 正式资源

资源目录说明见 `public/assets/README.md`，设计稿对应关系见 `docs/ASSET_MAP.md`。普通扑克牌应继续用 HTML/CSS 绘制。大批音乐、语音与 CG 增长后，可迁移到 Cloudflare R2，并在 Pages 环境变量中设置：

```text
VITE_ASSET_BASE=https://你的资源域名
```

## 存档兼容

所有存档都带 `schemaVersion`。以后修改数据结构时，请为旧版本增加迁移函数，不要直接改字段导致玩家存档失效。
