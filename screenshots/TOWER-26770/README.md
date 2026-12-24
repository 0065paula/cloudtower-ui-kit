# TOWER-26770 — Eagle Radio.Button dark selected state (Select Group)

## Before — remote traffic-visualization page, dark, published Eagle 4110.0.22

- Page: `https://172.21.154.213/#/traffic-visualization?...` (the screenshot is the
  `Topology / Table` view switch after clicking `Load all`).
- Computed: checked label `color: rgb(15, 108, 221)` (#0f6cdd, antd dark primary),
  `background: rgba(99, 173, 255, 0.08)` (fill-outstanding-light, already correct),
  `border-color: rgb(99, 173, 255)` (stroke-outstanding-base, correct for the first
  child only; picking the second item switches the border to `#0f6cdd`).
- The text contrast against its alpha-composited surface is **2.41:1**.
- Style Guide expects selected = `text-colorful-outstanding` (#80bcff in dark) +
  `stroke-outstanding-base` (#63adff) + `fill-outstanding-light`.

Files: `TOWER-26770-before-dark-remote-topology.png` (full),
`TOWER-26770-before-dark-remote-topology-crop.png` (Radio.Button crop).

## After — local Tower preview with the local Eagle build from this branch

- Built with Node 24 `yarn build`, then injected with
  `SRC="$PWD/cloudtower-ui-kit" ./dev-tools/eagle-dev.sh build && ./dev-tools/eagle-dev.sh inject tower`
  and restarted (`tower` dev server on `:3001`, mock proxy on `:4000`).
- Page: `http://localhost:3001/#/network-and-security/virtualServer/layer4`
  (virtual service → List / Dashboard view switch; real product page, uses Eagle
  `RadioGroup` + `RadioButton`). Viewport 1440×900.
- Dark computed: `color: rgb(128, 188, 255)` (#80bcff), `border-color: rgb(99, 173, 255)`
  (#63adff), background `rgba(99, 173, 255, 0.16)` (page-level selected tint).
  Contrast against the alpha-composited surface: **5.98:1** (was 2.41:1).
- Light computed: `color: rgb(0, 128, 255)`, `border-color: rgb(0, 128, 255)` —
  unchanged from the previous light rendering.

Files: `TOWER-26770-after-dark-local-tower.png` / `...-after-light-...` (full),
`TOWER-26770-after-dark-radios.png` / `...-after-light-radios.png` (component crop),
`contrast-audit.json`, `contrast-audit.csv`.

Note: the two pages are different real pages because traffic-visualization is not
available in the local mock preview; both exercise the same shared Eagle
`Radio.Button` stylesheet (class prefix `E_4110_0_22_rcc63c8`).
