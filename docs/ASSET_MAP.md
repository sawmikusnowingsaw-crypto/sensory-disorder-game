# 《感官失序》资源接入表

| 界面 | 建议文件 | 接入位置 |
|---|---|---|
| 白塔主界面 | `hub-main-v1.webp` | `public/assets/images/backgrounds/` |
| 任务大厅 | `task-hall-v1.webp` | `public/assets/images/backgrounds/` |
| 十个任务地点 | `location-01-v1.webp` 至 `location-10-v1.webp` | `public/assets/images/locations/` |
| 疏导室头像 | `lorien-guidance-v1.webp` 等 | `public/assets/images/portraits/` |
| 战斗 Boss | 建议使用 SVG/CSS 抽象徽记 | `public/assets/images/ui/` 或组件内 |
| CG | `cg-章节-序号-v1.webp` | `public/assets/images/cg/` |

替换资源时保留版本号，避免 Cloudflare 长缓存继续显示旧图。代码统一通过 `src/services/assets.ts` 读取资源根路径；日后迁移到 R2 时只需设置 `VITE_ASSET_BASE`。
