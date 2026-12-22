# TOWER-26672 — real local preview screenshots

Captured 2026-12-22 from the actual local `tower` preview at `http://localhost:3001/#/overview` (logged in, local mock proxy running). Viewport **1788 × 925 CSS px** at DPR 2 (3576 × 1850 screenshots). The top-left **Cluster** main menu was opened and allowed to finish its animation before capture.

- **Before**: tower `node_modules/@cloudtower/icons-react@4110.0.20` (the original packed dist).
- **After**: local `@cloudtower/icons-react` build from `cloudtower-ui-kit` commit `7075789bb1c1bfdd389d0eca7d81178e89b412b9` (`TOWER-26672-eagle-dark-menu-icons`), copied into tower `node_modules`.
- The unrelated pre-existing `@cloudtower/eagle` injection was left in place. Only the icons-react package was swapped.
- Theme was set through `tower.theme` (`light` / `dark`) and the page reloaded between captures.

| Theme | Before | After |
| --- | --- | --- |
| Light | `before-light.png` | `after-light.png` |
| Dark | `before-dark.png` | `after-dark.png` |

The menu uses the 32 px variants: `BackupDr32ColorfulIcon` (`backup & dr`), `TrafficVisualizationIcon` (`traffic.visualization`), and `AlertIcon` (`alert`). The updated 24 px `traffic-visualization-24-colorful.svg` has no existing Tower consumer, so the real page only exercises the 32 px variants.

## What changed on the page (dark theme)

- **backup & dr**: the white underlay behind the translucent background square is removed, so the square blends into the dark menu surface instead of staying pale pink (dominant square fill pixel `rgb(239,205,253)` → `rgb(79,50,107)` on the dark screenshot).
- **traffic.visualization**: the nine circle fills no longer use solid `#DED6FF`; they use `#8B70F7` at 30% opacity. In the dark menu the circle fill pixel changes from `rgb(221,214,252)` to `rgb(59,58,105)`, while the radial outline is unchanged.
- **alert**: the lower clapper was split out of the radial-gradient bell path and now uses `#EB4ED7` at 40% opacity. Its top cap remains `#EB4ED7` at 40% opacity.

After-fix DOM checks in the dark preview (computed style):

- `BackupDr32ColorfulIcon`: first path `fill rgb(218, 77, 255)`, `fill-opacity 0.3`; no extra white underlay path.
- `TrafficVisualizationIcon`: circle group `fill rgb(139, 112, 247)`, `fill-opacity 0.3`.
- `AlertIcon`: clapper path `fill rgb(235, 78, 215)`, `fill-opacity 0.4`.

The light screenshot keeps the same layout/typography and shows the updated icon artwork over the normal white menu surface.
