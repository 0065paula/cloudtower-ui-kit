# TOWER-26783 — area / small 400 Light/Dark 评审补充

配套 PR：[cloudtower-ui-kit #1495](https://github.com/webzard-io/cloudtower-ui-kit/pull/1495) · 评审评论：[8056611675](https://github.com/webzard-io/cloudtower-ui-kit/pull/1495#issuecomment-8056611675)

用 PR #1495 的本地 Eagle build（`473da8f5`，未 merge）在真实 Tower 页面 1440×1000 下重拍；全部为 **After · Regular 400**。动态 mock 状态、路径和标题在文件名 / 下文标明。

## 1. 主列表 TableEmpty：筛选无结果（`size="area"`）

| 场景 | Light | Dark |
|---|---|---|
| TOWER-26490 · Security group → `Search in tab...` = `zzzz-no-match-zzzz` → 无匹配，`Clear filter` | ![](TOWER-26490-tableempty-filtered-light.png) | ![](TOWER-26490-tableempty-filtered-dark.png) |
| TOWER-26540 · Create snapshot plan → Snapshot object → VM → `zzzz-no-such-object` → `No matching resources` + `Clear filter` | ![](TOWER-26540-select-volume-filtered-light.png) | ![](TOWER-26540-select-volume-filtered-dark.png) |

- Title computed：**14px / 20px / 400**；Light `rgba(44, 56, 82, 0.75)`，Dark `rgb(192, 205, 221)`；空态 wrapper class 带 `area`。
- TOWER-26490 的 `No matching Security group` / TOWER-26540 的 `No matching resources`；两者的 `Clear filter` 仍是一个 Ordinary Small 按钮。
- 注：TOWER-26490 当前 mock 有 1 条 Security group 数据，所以这里呈现的是**筛选无结果**分支（不是默认空表）；用于确认 area + action 的 400 视觉。

## 2. 带 description 的双行 area

| 场景 | Light | Dark |
|---|---|---|
| TOWER-26496 · System configuration → Observability → xiaojun-obs-1126155632 → Associated cluster → 空 | ![](TOWER-26496-connected-clusters-light.png) | ![](TOWER-26496-connected-clusters-dark.png) |

- `No associated clusters` 标题：**14px / 20px / 400**，`text-neutral-secondary`。
- 紧跟的 description：**12px / 18px / 400**，`text-neutral-tertiary`；间距仍为原先的 2px。
- 两层字号 / 颜色仍在；字重同为 400，是否足够需要设计确认。

## 3. 带操作按钮（small）

| 场景 | Light | Dark |
|---|---|---|
| TOWER-26499 · Role management → role detail → Operation permissions 搜索无匹配 → `No search result` + `Clear filter condition` | ![](TOWER-26499-role-search-light.png) | ![](TOWER-26499-role-search-dark.png) |

- Wrapper 为 `small`（不是 area）；Title computed **14px / 20px / 400**；Light `rgba(44,56,82,0.75)`，Dark `rgb(192,205,221)`。
- `Clear filter condition` 按钮仍存在。角色页右侧 sidebar 的灰色背景与原来一致。

## 复现与证据边界

- Eagle：PR #1495 本地 build，commit `473da8f5`；`BlankState` 的 small/area title 共用 `h2_regular_title`。
- TOWER-26490 / 26496：`tower-empty-area` 工作树 + 本地 Eagle .22 400 build；TOWER-26499：`tower-empty-misc` 工作树；TOWER-26540：以上 tower host + 重建 `snapshotPlanAppIsland` 后运行。
- 只补了上述 3 类的代表性场景；没有把其他 area / small 使用逐项重拍。`TrafficRedirectClusterBindingModal` 的 gray error 状态未单独复现，本批截图不作为该状态证据。
- 截图仅为设计确认 material，PR 仍保持 Ready / OPEN，未改 PR 代码或状态。
