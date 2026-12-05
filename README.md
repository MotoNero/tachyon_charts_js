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

> **Version 1.0** on npm as `@tachyon-charts/…` · [Live demo](https://motonero.github.io/tachyon_charts_js/) of the showroom and the configurator in your browser.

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

## See it live in two minutes

You need [Node.js](https://nodejs.org) 22.12 or later and a browser with WebGPU, such as a current Edge or Chrome. Other
browsers draw with WebGL 2 or Canvas 2D.

```bash
git clone https://github.com/MotoNero/tachyon_charts_js.git
cd tachyon_charts_js
corepack pnpm install
corepack pnpm showroom
```

The **showroom** opens in your browser: every feature on a page of its own, with theme, language, export and video
at the top, and **Open in configurator** on every page. `corepack pnpm configurator` opens the **configurator**:
click a chart together and copy its TypeScript or JavaScript. Both run straight from the sources, no build needed;
end them with Ctrl+C.

## What you can build

Every picture is a page of the showroom, drawn live in the browser. Click one to see it larger.

<!-- gallery -->

### Lines

<table>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/line.jpg"><img src="docs/images/gallery/line.jpg" alt="Line"></a><br><sub>Line</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/spline.jpg"><img src="docs/images/gallery/spline.jpg" alt="Spline"></a><br><sub>Spline</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/step-line.jpg"><img src="docs/images/gallery/step-line.jpg" alt="Step line"></a><br><sub>Step line</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/million-points.jpg"><img src="docs/images/gallery/million-points.jpg" alt="A million points"></a><br><sub>A million points</sub></td>
  </tr>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/data-from-a-worker.jpg"><img src="docs/images/gallery/data-from-a-worker.jpg" alt="Data from a worker"></a><br><sub>Data from a worker</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/many-charts.jpg"><img src="docs/images/gallery/many-charts.jpg" alt="Many charts"></a><br><sub>Many charts</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/line-from-a-large-file.jpg"><img src="docs/images/gallery/line-from-a-large-file.jpg" alt="Line from a large file"></a><br><sub>Line from a large file</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/line-from-a-csv-file.jpg"><img src="docs/images/gallery/line-from-a-csv-file.jpg" alt="Line from a CSV file"></a><br><sub>Line from a CSV file</sub></td>
  </tr>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/recording.jpg"><img src="docs/images/gallery/recording.jpg" alt="Recording"></a><br><sub>Recording</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/digital-channels.jpg"><img src="docs/images/gallery/digital-channels.jpg" alt="Digital channels"></a><br><sub>Digital channels</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/last-value.jpg"><img src="docs/images/gallery/last-value.jpg" alt="Last value at the axis"></a><br><sub>Last value at the axis</sub></td>
  </tr>
</table>

### Rasters

<table>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/raster.jpg"><img src="docs/images/gallery/raster.jpg" alt="Raster"></a><br><sub>Raster</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/heatmap.jpg"><img src="docs/images/gallery/heatmap.jpg" alt="Heatmap"></a><br><sub>Heatmap</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/scatter-density.jpg"><img src="docs/images/gallery/scatter-density.jpg" alt="Scatter density"></a><br><sub>Scatter density</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/spectrogram.jpg"><img src="docs/images/gallery/spectrogram.jpg" alt="Spectrogram"></a><br><sub>Spectrogram</sub></td>
  </tr>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/contour.jpg"><img src="docs/images/gallery/contour.jpg" alt="Contour"></a><br><sub>Contour</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/raster-from-a-large-file.jpg"><img src="docs/images/gallery/raster-from-a-large-file.jpg" alt="Raster from a large file"></a><br><sub>Raster from a large file</sub></td>
  </tr>
</table>

### Points and areas

<table>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/scatter-density-from-a-file.jpg"><img src="docs/images/gallery/scatter-density-from-a-file.jpg" alt="Scatter density from a file"></a><br><sub>Scatter density from a file</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/scatter.jpg"><img src="docs/images/gallery/scatter.jpg" alt="Scatter"></a><br><sub>Scatter</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/area.jpg"><img src="docs/images/gallery/area.jpg" alt="Area"></a><br><sub>Area</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/stacked-area.jpg"><img src="docs/images/gallery/stacked-area.jpg" alt="Stacked area"></a><br><sub>Stacked area</sub></td>
  </tr>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/band.jpg"><img src="docs/images/gallery/band.jpg" alt="Band"></a><br><sub>Band</sub></td>
  </tr>
</table>

### Bars

<table>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/bars.jpg"><img src="docs/images/gallery/bars.jpg" alt="Bars"></a><br><sub>Bars</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/stacked-bars.jpg"><img src="docs/images/gallery/stacked-bars.jpg" alt="Stacked bars"></a><br><sub>Stacked bars</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/horizontal-bars.jpg"><img src="docs/images/gallery/horizontal-bars.jpg" alt="Horizontal bars"></a><br><sub>Horizontal bars</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/value-labels.jpg"><img src="docs/images/gallery/value-labels.jpg" alt="Values at points"></a><br><sub>Values at points</sub></td>
  </tr>
</table>

### Statistics

<table>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/histogram.jpg"><img src="docs/images/gallery/histogram.jpg" alt="Histogram"></a><br><sub>Histogram</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/error-bars-and-stems.jpg"><img src="docs/images/gallery/error-bars-and-stems.jpg" alt="Error bars and stems"></a><br><sub>Error bars and stems</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/box-and-violin.jpg"><img src="docs/images/gallery/box-and-violin.jpg" alt="Box and violin"></a><br><sub>Box and violin</sub></td>
  </tr>
</table>

### Coordinates

<table>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/polar.jpg"><img src="docs/images/gallery/polar.jpg" alt="Polar"></a><br><sub>Polar</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/radar.jpg"><img src="docs/images/gallery/radar.jpg" alt="Radar"></a><br><sub>Radar</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/smith.jpg"><img src="docs/images/gallery/smith.jpg" alt="Smith"></a><br><sub>Smith</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/ternary.jpg"><img src="docs/images/gallery/ternary.jpg" alt="Ternary"></a><br><sub>Ternary</sub></td>
  </tr>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/parallel-coordinates.jpg"><img src="docs/images/gallery/parallel-coordinates.jpg" alt="Parallel coordinates"></a><br><sub>Parallel coordinates</sub></td>
  </tr>
</table>

### Business

<table>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/pie.jpg"><img src="docs/images/gallery/pie.jpg" alt="Pie"></a><br><sub>Pie</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/donut.jpg"><img src="docs/images/gallery/donut.jpg" alt="Donut"></a><br><sub>Donut</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/gantt.jpg"><img src="docs/images/gallery/gantt.jpg" alt="Gantt"></a><br><sub>Gantt</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/gantt-test-hall.jpg"><img src="docs/images/gallery/gantt-test-hall.jpg" alt="Gantt, 100 000 tasks"></a><br><sub>Gantt, 100 000 tasks</sub></td>
  </tr>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/polygons.jpg"><img src="docs/images/gallery/polygons.jpg" alt="Polygons"></a><br><sub>Polygons</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/ten-thousand-polygons.jpg"><img src="docs/images/gallery/ten-thousand-polygons.jpg" alt="10 000 polygons"></a><br><sub>10 000 polygons</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/heatmap-in-an-area.jpg"><img src="docs/images/gallery/heatmap-in-an-area.jpg" alt="Heatmap in an area"></a><br><sub>Heatmap in an area</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/candles.jpg"><img src="docs/images/gallery/candles.jpg" alt="Candles"></a><br><sub>Candles</sub></td>
  </tr>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/drawing-tools.jpg"><img src="docs/images/gallery/drawing-tools.jpg" alt="Drawing tools"></a><br><sub>Drawing tools</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/market-profile.jpg"><img src="docs/images/gallery/market-profile.jpg" alt="Market profile"></a><br><sub>Market profile</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/candles-without-weekends.jpg"><img src="docs/images/gallery/candles-without-weekends.jpg" alt="Candles without weekends"></a><br><sub>Candles without weekends</sub></td>
  </tr>
</table>

### Interactive

<table>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/live-chart.jpg"><img src="docs/images/gallery/live-chart.jpg" alt="Live chart (interactive)"></a><br><sub>Live chart (interactive)</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/rollover.jpg"><img src="docs/images/gallery/rollover.jpg" alt="Rollover"></a><br><sub>Rollover</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/linked-charts.jpg"><img src="docs/images/gallery/linked-charts.jpg" alt="Group (3 charts)"></a><br><sub>Group (3 charts)</sub></td>
  </tr>
</table>

### 3D

<table>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/spectrum-waterfall-3d.jpg"><img src="docs/images/gallery/spectrum-waterfall-3d.jpg" alt="Spectrum waterfall"></a><br><sub>Spectrum waterfall</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/coupled-3d.jpg"><img src="docs/images/gallery/coupled-3d.jpg" alt="Coupled with 2D"></a><br><sub>Coupled with 2D</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/cut-3d.jpg"><img src="docs/images/gallery/cut-3d.jpg" alt="Cut as a 2D chart"></a><br><sub>Cut as a 2D chart</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/cloud-pages-3d.jpg"><img src="docs/images/gallery/cloud-pages-3d.jpg" alt="Cloud from pages, 50 million"></a><br><sub>Cloud from pages, 50 million</sub></td>
  </tr>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/cut-planes-3d.jpg"><img src="docs/images/gallery/cut-planes-3d.jpg" alt="Cut planes"></a><br><sub>Cut planes</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/model-3d.jpg"><img src="docs/images/gallery/model-3d.jpg" alt="Model with measuring points"></a><br><sub>Model with measuring points</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/planes-and-limits-3d.jpg"><img src="docs/images/gallery/planes-and-limits-3d.jpg" alt="Planes and limits"></a><br><sub>Planes and limits</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/cloud-3d.jpg"><img src="docs/images/gallery/cloud-3d.jpg" alt="Point cloud"></a><br><sub>Point cloud</sub></td>
  </tr>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/cloud-10m-3d.jpg"><img src="docs/images/gallery/cloud-10m-3d.jpg" alt="Point cloud, 10 million"></a><br><sub>Point cloud, 10 million</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/cloud-from-las-3d.jpg"><img src="docs/images/gallery/cloud-from-las-3d.jpg" alt="Cloud from a LAS file"></a><br><sub>Cloud from a LAS file</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/volume-slices-3d.jpg"><img src="docs/images/gallery/volume-slices-3d.jpg" alt="Volume slices"></a><br><sub>Volume slices</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/volume-maximum-3d.jpg"><img src="docs/images/gallery/volume-maximum-3d.jpg" alt="Maximum projection"></a><br><sub>Maximum projection</sub></td>
  </tr>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/volume-surface-3d.jpg"><img src="docs/images/gallery/volume-surface-3d.jpg" alt="Surface of equal value"></a><br><sub>Surface of equal value</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/volume-through-3d.jpg"><img src="docs/images/gallery/volume-through-3d.jpg" alt="Through a volume"></a><br><sub>Through a volume</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/volume-nifti-3d.jpg"><img src="docs/images/gallery/volume-nifti-3d.jpg" alt="Volume from a NIfTI file"></a><br><sub>Volume from a NIfTI file</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/map-3d.jpg"><img src="docs/images/gallery/map-3d.jpg" alt="Map from measurements"></a><br><sub>Map from measurements</sub></td>
  </tr>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/antenna-3d.jpg"><img src="docs/images/gallery/antenna-3d.jpg" alt="Antenna pattern"></a><br><sub>Antenna pattern</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/pie-3d.jpg"><img src="docs/images/gallery/pie-3d.jpg" alt="Pie 3D"></a><br><sub>Pie 3D</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/donut-3d.jpg"><img src="docs/images/gallery/donut-3d.jpg" alt="Donut 3D"></a><br><sub>Donut 3D</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/model-1m-triangles.jpg"><img src="docs/images/gallery/model-1m-triangles.jpg" alt="Model of 1 million triangles"></a><br><sub>Model of 1 million triangles</sub></td>
  </tr>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/mesh-3d.jpg"><img src="docs/images/gallery/mesh-3d.jpg" alt="Lit mesh"></a><br><sub>Lit mesh</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/see-through-3d.jpg"><img src="docs/images/gallery/see-through-3d.jpg" alt="See-through"></a><br><sub>See-through</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/waterfall-3d.jpg"><img src="docs/images/gallery/waterfall-3d.jpg" alt="Waterfall, live"></a><br><sub>Waterfall, live</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/axis-box.jpg"><img src="docs/images/gallery/axis-box.jpg" alt="Axis box"></a><br><sub>Axis box</sub></td>
  </tr>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/path-200000.jpg"><img src="docs/images/gallery/path-200000.jpg" alt="Path of 200,000 points"></a><br><sub>Path of 200,000 points</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/scatter-3000.jpg"><img src="docs/images/gallery/scatter-3000.jpg" alt="Scatter of 3,000 points"></a><br><sub>Scatter of 3,000 points</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/height-lines.jpg"><img src="docs/images/gallery/height-lines.jpg" alt="Height lines"></a><br><sub>Height lines</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/columns-3d.jpg"><img src="docs/images/gallery/columns-3d.jpg" alt="Columns"></a><br><sub>Columns</sub></td>
  </tr>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/bubbles-3d.jpg"><img src="docs/images/gallery/bubbles-3d.jpg" alt="Bubbles"></a><br><sub>Bubbles</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/surface-4096.jpg"><img src="docs/images/gallery/surface-4096.jpg" alt="Surface 4096 × 4096"></a><br><sub>Surface 4096 × 4096</sub></td>
  </tr>
</table>

### Maps

<table>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/world-map.jpg"><img src="docs/images/gallery/world-map.jpg" alt="World map"></a><br><sub>World map</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/tile-map.jpg"><img src="docs/images/gallery/tile-map.jpg" alt="Tile map"></a><br><sub>Tile map</sub></td>
  </tr>
</table>

### Medical

<table>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/medical-files.jpg"><img src="docs/images/gallery/medical-files.jpg" alt="Medical files"></a><br><sub>Medical files</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/medical-mpr.jpg"><img src="docs/images/gallery/medical-mpr.jpg" alt="Medical MPR"></a><br><sub>Medical MPR</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/medical-analysis.jpg"><img src="docs/images/gallery/medical-analysis.jpg" alt="Medical analysis"></a><br><sub>Medical analysis</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/medical-reformat.jpg"><img src="docs/images/gallery/medical-reformat.jpg" alt="Medical oblique and curved"></a><br><sub>Medical oblique and curved</sub></td>
  </tr>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/medical-segmentation.jpg"><img src="docs/images/gallery/medical-segmentation.jpg" alt="Medical segmentation"></a><br><sub>Medical segmentation</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/medical-measurements.jpg"><img src="docs/images/gallery/medical-measurements.jpg" alt="Medical measurements"></a><br><sub>Medical measurements</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/medical-image.jpg"><img src="docs/images/gallery/medical-image.jpg" alt="Medical image"></a><br><sub>Medical image</sub></td>
  </tr>
</table>

### Legends

<table>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/legend.jpg"><img src="docs/images/gallery/legend.jpg" alt="Legend"></a><br><sub>Legend</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/several-legends.jpg"><img src="docs/images/gallery/several-legends.jpg" alt="Several legends"></a><br><sub>Several legends</sub></td>
  </tr>
</table>

### Annotations

<table>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/annotations.jpg"><img src="docs/images/gallery/annotations.jpg" alt="Annotations"></a><br><sub>Annotations</sub></td>
  </tr>
</table>

### Instruments

<table>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/oscilloscope.jpg"><img src="docs/images/gallery/oscilloscope.jpg" alt="Oscilloscope"></a><br><sub>Oscilloscope</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/spectrum.jpg"><img src="docs/images/gallery/spectrum.jpg" alt="Spectrum"></a><br><sub>Spectrum</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/network.jpg"><img src="docs/images/gallery/network.jpg" alt="Network analyzer"></a><br><sub>Network analyzer</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/sweep.jpg"><img src="docs/images/gallery/sweep.jpg" alt="Sweep monitor"></a><br><sub>Sweep monitor</sub></td>
  </tr>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/stepping.jpg"><img src="docs/images/gallery/stepping.jpg" alt="Stepping monitor"></a><br><sub>Stepping monitor</sub></td>
  </tr>
</table>

### Axes

<table>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/scale-break.jpg"><img src="docs/images/gallery/scale-break.jpg" alt="Scale break"></a><br><sub>Scale break</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/logarithmic-axis.jpg"><img src="docs/images/gallery/logarithmic-axis.jpg" alt="Logarithmic axis"></a><br><sub>Logarithmic axis</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/categories.jpg"><img src="docs/images/gallery/categories.jpg" alt="Categories"></a><br><sub>Categories</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/time-axis.jpg"><img src="docs/images/gallery/time-axis.jpg" alt="Time axis"></a><br><sub>Time axis</sub></td>
  </tr>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/axes-in-the-origin.jpg"><img src="docs/images/gallery/axes-in-the-origin.jpg" alt="Axes in the origin"></a><br><sub>Axes in the origin</sub></td>
  </tr>
</table>

### Look

<table>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/gallery/text-fonts.jpg"><img src="docs/images/gallery/text-fonts.jpg" alt="Fonts"></a><br><sub>Fonts</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/annotation-symbols.jpg"><img src="docs/images/gallery/annotation-symbols.jpg" alt="Symbols at annotations"></a><br><sub>Symbols at annotations</sub></td>
    <td width="25%" valign="top"><a href="docs/images/gallery/themes.jpg"><img src="docs/images/gallery/themes.jpg" alt="Themes"></a><br><sub>Themes</sub></td>
  </tr>
</table>

### Platform and tools

<table>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/selection.png"><img src="docs/images/selection.png" alt="Selection with a lasso"></a><br><sub>Selection with a lasso</sub></td>
    <td width="25%" valign="top"><a href="docs/images/measure-cursors.png"><img src="docs/images/measure-cursors.png" alt="Measuring cursors"></a><br><sub>Measuring cursors</sub></td>
    <td width="25%" valign="top"><a href="docs/images/crosshair-values.png"><img src="docs/images/crosshair-values.png" alt="Values at the crosshair"></a><br><sub>Values at the crosshair</sub></td>
    <td width="25%" valign="top"><a href="docs/images/overview.png"><img src="docs/images/overview.png" alt="Overview of the window"></a><br><sub>Overview of the window</sub></td>
  </tr>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/stems.png"><img src="docs/images/stems.png" alt="Stems"></a><br><sub>Stems</sub></td>
    <td width="25%" valign="top"><a href="docs/images/sweep.png"><img src="docs/images/sweep.png" alt="Sweep monitor"></a><br><sub>Sweep monitor</sub></td>
    <td width="25%" valign="top"><a href="docs/images/knot-3d.png"><img src="docs/images/knot-3d.png" alt="Model of a million triangles"></a><br><sub>Model of a million triangles</sub></td>
    <td width="25%" valign="top"><a href="docs/images/theme-light.png"><img src="docs/images/theme-light.png" alt="Light theme"></a><br><sub>Light theme</sub></td>
  </tr>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/loading.png"><img src="docs/images/loading.png" alt="Loading progress"></a><br><sub>Loading progress</sub></td>
    <td width="25%" valign="top"><a href="docs/images/diagnostics.png"><img src="docs/images/diagnostics.png" alt="Diagnostics with F12"></a><br><sub>Diagnostics with F12</sub></td>
    <td width="25%" valign="top"><a href="docs/images/export.png"><img src="docs/images/export.png" alt="Export as PNG, SVG, CSV and video"></a><br><sub>Export as PNG, SVG, CSV and video</sub></td>
    <td width="25%" valign="top"><a href="docs/images/node-export.png"><img src="docs/images/node-export.png" alt="PNG and SVG in Node.js"></a><br><sub>PNG and SVG in Node.js</sub></td>
  </tr>
  <tr>
    <td width="25%" valign="top"><a href="docs/images/web-component.png"><img src="docs/images/web-component.png" alt="Web component in any framework"></a><br><sub>Web component in any framework</sub></td>
    <td width="25%" valign="top"><a href="docs/images/webgl2-fallback.png"><img src="docs/images/webgl2-fallback.png" alt="Fallback to WebGL 2"></a><br><sub>Fallback to WebGL 2</sub></td>
    <td width="25%" valign="top"><a href="docs/images/canvas2d-fallback.png"><img src="docs/images/canvas2d-fallback.png" alt="Fallback to Canvas 2D"></a><br><sub>Fallback to Canvas 2D</sub></td>
    <td width="25%" valign="top"><a href="docs/images/configurator.png"><img src="docs/images/configurator.png" alt="Configurator: charts without code"></a><br><sub>Configurator: charts without code</sub></td>
  </tr>
</table>

<!-- /gallery -->

## Use it in your app

The packages come from npm:

```bash
npm install @tachyon-charts/core @tachyon-charts/element
```

Until then, build them from source (below) or start from `examples/web-component`. A chart is one element and a
few lines:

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

### React, Vue and Angular

A thin package per framework hands the chart to the element and turns its events into the framework's own:

```tsx
// React
import { TachyonChart } from '@tachyon-charts/react';
<TachyonChart chart={chart} theme="auto" style={{ height: 400 }} onReady={() => setReady(true)} />;
```

```ts
// Vue
import { TachyonChart } from '@tachyon-charts/vue';
h(TachyonChart, { chart, theme: 'auto', style: { height: '400px' }, onReady: () => (ready.value = true) });
```

```ts
// Angular: provideTachyonCharts() in the providers, then bind the element directly
import { provideTachyonCharts, tachyonChartSchemas } from '@tachyon-charts/angular';
@Component({ schemas: tachyonChartSchemas, template: `<tachyon-chart [chart]="chart()" (tachyon-ready)="ready()" />` })
```

A new chart object draws the new chart. Working apps for all three: `examples/frameworks`, started with
`corepack pnpm frameworks`.

## Measured, not promised

WebGPU in Edge on a laptop GPU, 1920 × 1080:

| Scenario | Result |
|---|---|
| Line, 10 million points, zoom and pan | 60 FPS |
| Scatter, 10 million points, a color per point | 60 FPS |
| Streaming, 10 series × 100 000 points per second | 60 FPS |
| 50 charts on a page, all streaming | 46 FPS each |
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
| `@tachyon-charts/react`, `/vue`, `/angular` | The chart in React, Vue and Angular |
| `@tachyon-charts/render-webgpu` | WebGPU renderer |
| `@tachyon-charts/render-webgl` | WebGL 2 fallback |
| `@tachyon-charts/render-canvas` | Canvas 2D fallback and export |
| `@tachyon-charts/large-data` | Files larger than memory, workers, OPFS, HTTP ranges |
| `@tachyon-charts/3d` | 3D charts |
| `@tachyon-charts/geo` | Maps |
| `@tachyon-charts/medical` | Medical images: DICOM, NIfTI, MPR, measurements; real CT and MRI sample datasets on demand |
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

```bash
corepack pnpm install
corepack pnpm build      # the packages under packages/*/dist and the examples
```

`examples/` holds small starting points besides the showroom: `basic` (a chart without the element),
`web-component` (a Vite app), `no-bundler` (an import map, no build step) and `node-export` (PNG and SVG in Node.js).

## License

Apache License 2.0, see [LICENSE](LICENSE) and [NOTICE](NOTICE).
