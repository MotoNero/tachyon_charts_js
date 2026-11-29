<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="shared/logo/tachyon-charts-lockup-dark-transparent.svg">
    <img alt="Tachyon Charts" src="shared/logo/tachyon-charts-lockup-light-transparent.svg" width="440">
  </picture>
</h1>

**Charts at the speed of your GPU.** Tachyon Charts draws millions of points in real time in the browser, with
WebGPU, and falls back to WebGL 2 and Canvas 2D wherever it has to. Billions of values from files larger than memory,
3D scenes, medical images and maps included. One web component, any framework.

![The showroom: chart types at the left, a line of a million points at the right](docs/images/showroom.png)

> **Status:** before the first release. The packages will appear on npm as `@tachyon-charts/…`.

## Why Tachyon Charts

- **Fast where others give up.** 10 million points at 60 FPS, a billion values from a file on screen in 0.3 s,
  50 streaming charts on one page.
- **Never blocks your page.** Charts draw in a render worker; data loads and resamples in workers.
- **Runs everywhere.** WebGPU first, WebGL 2 and Canvas 2D as fallbacks with the same picture, PNG and SVG even in
  Node.js.
- **Small.** 126 KB gzip for core, renderers and the element; fallbacks, 3D and export load when needed.
- **Every peak stays visible.** Lines keep the extremes of each pixel column, so no spike disappears when you zoom out.
- **Batteries included.** Instruments, finance, statistics, 3D, maps, medical imaging, annotations, export as PNG,
  SVG, CSV and video.

## What you can build

<table>
  <tr>
    <td><img src="docs/images/line-million-points.png" alt="A line of a million points"><br><b>Lines</b> · millions of points</td>
    <td><img src="docs/images/oscilloscope.png" alt="An oscilloscope"><br><b>Instruments</b> · oscilloscope, spectrum, network</td>
    <td><img src="docs/images/candles.png" alt="Candles"><br><b>Finance</b> · candles, market profile</td>
  </tr>
  <tr>
    <td><img src="docs/images/scatter-density.png" alt="A scatter density"><br><b>Density</b> · scatter turns into a heatmap</td>
    <td><img src="docs/images/spectrogram.png" alt="A spectrogram"><br><b>Rasters</b> · heatmaps, spectrograms, contours</td>
    <td><img src="docs/images/box-and-violin.png" alt="Box and violin plots"><br><b>Statistics</b> · histograms, box, violin</td>
  </tr>
  <tr>
    <td><img src="docs/images/surface-3d.png" alt="A 3D surface"><br><b>3D</b> · surfaces, lines, bars</td>
    <td><img src="docs/images/cloud-3d.png" alt="A 3D point cloud"><br><b>Point clouds</b> · up to billions from files</td>
    <td><img src="docs/images/volume-3d.png" alt="A volume"><br><b>Volumes</b> · slices, surfaces, maximum</td>
  </tr>
  <tr>
    <td><img src="docs/images/medical-mpr.png" alt="Medical MPR"><br><b>Medical</b> · DICOM, NIfTI, MPR, measuring</td>
    <td><img src="docs/images/world-map.png" alt="A world map"><br><b>Maps</b> · projections, shapefiles, tiles</td>
    <td><img src="docs/images/smith.png" alt="A Smith chart"><br><b>Science</b> · polar, radar, Smith, ternary</td>
  </tr>
  <tr>
    <td><img src="docs/images/annotations.png" alt="Annotations"><br><b>Annotations</b> · lines, bands, labels, drawings</td>
    <td><img src="docs/images/gantt.png" alt="A Gantt chart"><br><b>Gantt</b> · plans with rows and milestones</td>
    <td><img src="docs/images/many-charts.png" alt="Many charts"><br><b>Dashboards</b> · dozens of live charts</td>
  </tr>
</table>

## Get started

```html
<tachyon-chart id="chart" style="height: 400px"></tachyon-chart>
<script type="module">
  import { ChartBuilder, DataSource } from '@tachyon-charts/core';
  import { defineTachyonChart } from '@tachyon-charts/element';

  defineTachyonChart();
  const data = new DataSource();
  data.append([0, 1, 2, 3], [1, 3, 2, 4]);
  document.querySelector('#chart').chart = new ChartBuilder().xAxis().yAxis((a) => a.autoRange()).addLine(data);
</script>
```

That's it: zoom, pan, crosshair, light and dark theme and a high-DPI canvas come with it. Works with any framework or
none. More in [Getting started](docs/guide/getting-started.md).

## Measured, not promised

WebGPU in Edge on a laptop GPU, 1920 × 1080:

| Scenario | Result |
|---|---|
| Line, 10 million points, zoom and pan | 60 FPS |
| Scatter, 10 million points, a color per point | 60 FPS |
| Streaming, 10 series × 100 000 points per second | 60 FPS |
| 50 charts on a page, all streaming | 53 FPS each |
| A billion values from a column file, first frame | 308 ms |
| An idle chart | 0.13 % CPU |

All numbers, also for WebGL 2: [Performance](docs/guide/performance.md).

## No code? Use the configurator

![The configurator: templates at the left, a chart in the middle with its code below, parameters at the right](docs/images/configurator.png)

Pick a template, choose series, data and interactions, and copy the TypeScript or JavaScript it writes for you. The
showroom shows every feature on a page of its own. [Showroom and configurator](docs/guide/showroom-and-configurator.md)

## Packages

| Package | What it brings |
|---|---|
| `@tachyon-charts/core` | Charts, axes, data, interaction, themes |
| `@tachyon-charts/element` | The web component `<tachyon-chart>` |
| `@tachyon-charts/render-webgpu` | WebGPU renderer |
| `@tachyon-charts/render-webgl` | WebGL 2 fallback |
| `@tachyon-charts/render-canvas` | Canvas 2D fallback and export |
| `@tachyon-charts/large-data` | Files larger than memory, workers, OPFS, HTTP ranges |
| `@tachyon-charts/3d` | 3D charts |
| `@tachyon-charts/geo` | Maps |
| `@tachyon-charts/medical` | Medical images |
| `@tachyon-charts/icons` | Symbols at labels |
| `@tachyon-charts/node` | PNG and SVG in Node.js |
| `@tachyon-charts/configurator` | The configurator |

## Documentation

- [Getting started](docs/guide/getting-started.md): first chart, web component, renderers, workers, themes
- [Chart types](docs/guide/charts.md): statistics, instruments, finance, science, rasters
- [Interaction and annotations](docs/guide/interaction.md): zoom, selection, measuring, legends, drawings
- [Large data](docs/guide/large-data.md): column files, rasters, recording, CSV
- [3D charts](docs/guide/charts-3d.md) · [Maps](docs/guide/maps.md) · [Medical images](docs/guide/medical.md)
- [Export](docs/guide/export.md): PNG, SVG, CSV, video, Node.js
- [File formats](docs/guide/file-formats.md) · [API reference](docs/api)

## Build from source

Node.js 22.12 or later; pnpm comes with Corepack.

```bash
corepack pnpm install
corepack pnpm build
```

## License

Apache License 2.0, see [LICENSE](LICENSE) and [NOTICE](NOTICE).
