# TOWER-26796 — BlankState action 按钮 `.middle` class 冲突 · 真实页面 Light / Dark

配套 PR：[cloudtower-ui-kit #1499](https://github.com/webzard-io/cloudtower-ui-kit/pull/1499) · Jira：[TOWER-26796](http://jira.smartx.com/browse/TOWER-26796)

修复前截图来自 TOWER-26419 的 v4 真实本地页面（`TOWER-26419-backup-vm-nomatch-{light,dark}.png`，保留在本目录）；修复后为 TOWER-26796 分支的 Eagle 本地 build 在真实本地预览页面重拍，1440×1000。

## 复现路径

`#/backup/plans` → **Create backup plan** → Select backup object → VM → VM 搜索输入 `zzzz-no-such-vm` → `No matching virtual machines` 空态（BlankState `medium`）。

环境：`backup-empty-batch` worktree（base = TOWER-26750 `backup-island` 空态合批分支，Eagle 4110.0.24 local build，PR #1499 commit `78364034`）；本地 host preview `:3001` + local-mock-proxy `:4000`；Eagle 注入 backup-island `node_modules`（未改任何 tracked `package.json` / lockfile）。

## 修复前

| 主题 | 截图 | 实测 |
|---|---|---|
| Light | ![](TOWER-26419-backup-vm-nomatch-light.png) | Button `95 × 212.266 px`，computed `flex: 0 0 58%`，class 含裸 `middle` |
| Dark | ![](TOWER-26419-backup-vm-nomatch-dark.png) | 同上（同一 class 冲突，Light / Dark 不区分） |

## 修复后

| 主题 | 截图 | 实测 |
|---|---|---|
| Light | ![](TOWER-26796-clear-filter-light.png) | Button `94.78 × 32 px`，`height: 32px`，`flex: 0 1 auto`，`margin-top: 16px` |
| Dark | ![](TOWER-26796-clear-filter-dark.png) | Button `94.78 × 32 px`，`height: 32px`，`flex: 0 1 auto`，`margin-top: 16px` |

- action button class：`ant-btn action-button action-button-middle E_4110_0_24_b1wx3t3t E_4110_0_24_l17k1i3n ant-btn-ordinary`（不再有裸 `middle`）。
- 同页 `Cancel` 对照按钮高度 `32px`；BlankState `medium` 根节点 `412 × 366 px`；title `No matching virtual machines` 18px / 700 / 22px 未变。
- 完整量测：`TOWER-26796-clear-filter-audit.json`。

## 证据边界

- 本组截图覆盖「backup-island Create backup plan → VM 搜索无结果 → Clear filter」——本次 TOWER-26796 的真实页面复现点。
- 其它使用 BlankState action 的 Wizard / ImmersiveDialog 场景**未**在这组截图内逐页覆盖；代码层修复是 class 命名（所有 BlankState action 统一生效），建议按 PR 的 Suggested QA Scope 回归。
- 截图用本地注入的 Eagle `4110.0.24` build（未发布）；消费仓需在正式发版后升级依赖再复核。

## 同一修复覆盖的第二个页面（snapshot-plan-island · TOWER-26429）

用户反馈的 [TOWER-26429 snapshot select volume 截图](../TOWER-26429-snapshot-select-volume-light.png) 是同一根因：`Clear filter` 被拉成竖长矩形（旧 audit: class `... action-button middle ...`）。用上述同一 Eagle 本地 build，在 `snapshot-empty-batch` worktree（TOWER-26755，HEAD `e914a79`）重建 `snapshot-plan-app` 并通过 local-mock-proxy `:4000` 提供后重拍：

| 主题 | 截图 | 实测 |
|---|---|---|
| Light | ![](TOWER-26429-snapshot-select-volume-light-after.png) | Button `94.78 × 32 px`，`height: 32px`，`flex: 0 1 auto`，`margin-top: 16px`；class `action-button action-button-middle`；BlankState `medium`，`No matching resources` 18px / 700 / 22px |

路径：`#/snapshot-plans` → Create snapshot plan → 选择 cluster → VM → 搜索 `zzzz-no-such-object`。该页只需要 Eagle 修复（TOWER-26796 / PR #1499）；snapshot-plan-island 的 TOWER-26755 MR 在升级 Eagle 后同样生效。
