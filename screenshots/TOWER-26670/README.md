# TOWER-26670 — real local preview screenshots

Captured 2026-12-22 from the actual local tower preview at http://127.0.0.1:3001/#/clusters/cluster-prod-elf after injecting the local Eagle build `4110.0.21 @ 43bc6d3c` (branch `TOWER-26670-eagle-blankstate-v4-contrast`) through `dev-tools/eagle-dev.sh`.

The page's existing `ClusterAssociationFailedState` BlankState branch was reached by Playwright route rewriting only the API data field `connect_state` → `CONNECTED_ERROR`; no CSS/DOM injection and no page/component harness. Viewport 1440×1000. Light and Dark were captured in separate contexts with `tower.theme` set to the respective value.

| Theme | Screenshot | CSS color | Contrast vs alpha-composited ancestor surface |
| --- | --- | --- | --- |
| Light | `TOWER-26670-association-failed-light.png` | title `rgba(44, 56, 82, 0.75)` / desc `rgba(44, 56, 82, 0.6)` | title 5.18:1 / desc 3.45:1 |
| Dark | `TOWER-26670-association-failed-dark.png` | title `rgb(192, 205, 221)` / desc `rgb(147, 164, 186)` | title 8.64:1 / desc 5.48:1 |

The description ratio is above the Style Guide v4 ≥3:1 threshold but below WCAG AA normal text 4.5:1 in light theme; 3:1 is the guide's intentional relaxation and remains a design/accessibility sign-off gate. See `contrast-audit.json` for full measured values.
