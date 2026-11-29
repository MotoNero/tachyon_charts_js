# 3D charts

Surfaces, lines, clouds, volumes, meshes, models, waterfalls, cut planes and picking.

## 3D charts

![The empty axis box of a 3D chart: walls with their grid, numbers and titles along the edges](../images/axis-box-3d.png)
![A surface of a wave and a hill in Viridis inside a box with grid and labels on three walls](../images/surface-3d.png)
![The path of a particle of 200,000 points colored from start to end](../images/line-3d.png)
![Columns over a raster of 16 × 16 cells colored by value](../images/bars-3d.png)
![A lit wavy mesh between two see-through planes that cross it](../images/mesh-3d.png)
![A knot of tube of a million triangles colored by height, with its color scale beside the box](../images/knot-3d.png)
![A lit pie of ten slices with one pulled out, labels on the slices and beside the pie](../images/pie-3d.png)
![The gain of an antenna as a shape around the center, its main lobe marked with gain and widths](../images/antenna-3d.png)
![Temperature over speed and load from 160 measurements at uneven places, connected to a surface](../images/map-3d.png)
![A pipe bend from an STL file colored by wall temperature, cut open by a plane, with sensors](../images/model-3d.png)
![A surface against a see-through limit plane, with a vertical zone and a slanted area with a hole](../images/planes-3d.png)
![A scanned landscape of 500,000 points colored by height](../images/cloud-3d.png)
![Looking through a body with a transfer function, its small editor at the top right](../images/volume-3d.png)
![The waterfall of a spectrum with its mask as a red fence and numbered markers](../images/waterfall-mask-3d.png)

`@tachyon-charts/3d` draws a scene in an axis box: the walls behind the box seen from the eye with their grid, the
numbers and titles of the three axes along the edges, and height fields (`Surface3D`) colored by height and lit, with
gaps where values are missing. A 4096 × 4096 surface keeps its 16.7 million heights in one GPU buffer. Lines through
points in space (`Line3D`) keep their width on the screen, meet without gaps at bends and break at a gap; points in
space (`Scatter3D`) are round spots of their own size and color. Both keep their points in a ring (`Points3D`) that a
live source appends to. Height lines (`Contours3D`) lie on a surface, on the floor and as cuts on the walls;
columns (`Bars3D`) stand over the cells of a grid, colored by value; bubbles (`Bubbles3D`) are lit spheres sized by
value or in pixels. A waterfall (`Waterfall3D`) puts the rows of a spectrogram one behind the other as a
surface or as lines, the newest in front; a new row moves the others back without uploading them again. Meshes (`Mesh3D`) are surfaces from triangles
with a color per corner, flat or lit. Meshes, surfaces and columns with an opacity below 1 let what lies behind shine
through without sorting their triangles (weighted transparency). Models come from STL (text and binary) and OBJ
files (`ModelFile.read`, `readStl`, `readObj`): equal corners are joined, edges where faces meet at more than 40° stay
sharp in the light. `toValueMesh` colors a model by a value per point and shows the color scale beside the box;
`addToScale` gives the three axes the same length so that the model keeps its proportions. A pie or donut
(`Pie3D`, `addPie`) is a lit body with a slice per value, clockwise from the top, one slice pulled out if wanted
(`explodedIndex`); labels sit on wide slices and beside the pie on lines for narrow ones, as on a pie in 2D. The pattern of an antenna (`AntennaPattern3D`, `addAntenna`) is a shape around
the center whose distance is the gain above a floor 40 dB below the peak; the main lobe is marked with its gain and its
widths at half power, and `azimuthCut` and `elevationCut` give cuts for a polar chart. A map from measurements at uneven places
(`MeasuredMap3D`, `addMap`) connects the points to a surface by a Delaunay triangulation in the box, marks the measured
points and can leave out triangles with long edges (`longestEdge`) so that wide gaps stay empty. Up to four planes
(`ClipPlane3D`, `addPlane`) cut away what lies beyond them, for every kind of data; dragging the orange outline of a
plane moves it, and `cutSurface` and `cutBars` give the cut of an upright plane for a 2D chart. Flat shapes (`Shapes3D`) are meshes too: polygons with holes on a plane
in space (`polygon`, `polygonThrough`), rectangles and level planes at a limit (`limit`, see-through by default). Very large clouds of points
(`PointCloud3D`, `addCloud`) take the points or a function that creates or reads them while the chart shows the
progress. Up to a million points show whole in the first picture; a larger cloud shows an even sample at once while a
worker sorts it into an octree, then every frame draws a budget of real points shared out by what each part covers on
the screen (`pointBudget`, 30 million by default), so the density stays the same while turning and at rest. A cloud far larger than memory is sorted once into pages beside its
column file (`buildCloudPagesInWorker` of `@tachyon-charts/large-data`, kept in the origin private file system for the
next visit) and opened as `CloudPages`: a sample of every page stays on the GPU, so the whole cloud shows at once, and
the pages a view needs finer come into a cache on the GPU, the ones longest unused leaving first (`pageMemory`,
`heightColors`). Point files come from XYZ text (with
colors from the first line on), PLY (text or binary in either byte order) and LAS 1.0 to 1.4 (`PointFile.read`,
`readXyz`, `readPly`, `readLas`), read in slices so that a file may be larger than one buffer:

```ts
const cloud = new PointCloud3D((report) => PointFile.read(file, file.name, report));
chart.chart = scene3D(new ChartBuilder(), (s) => s.title('Scan').addCloud(cloud));
```

Volumes (`Volume3D`, `VolumeData` of 8 bits, 16 bits with a scale or 32-bit floats, `addVolume`) show three slices that
move by their outlines, and rays through the volume: through a transfer function (`TransferFunction3D`, its points
dragged in a small editor), the highest value along each ray (`mode: 'maximum'`) or the lit surface where the values
cross a level (`mode: 'surface'`, with a slider). The values reach the GPU slice by slice; a volume larger than its
budget shows with 16-bit floats or every second, third … value (`gpuFit`, `describeGpuFit`). Volume files come from NIfTI-1, also packed
with gzip (`VolumeFile.readNifti`), and raw files with a layout the application gives (`readRaw`: size, type of 8, 16
or 32 bits, byte order, offset, spacing); `addToScale` keeps uneven spacing in true proportion.

A 3D chart joins 2D charts with `group(name)`: the first axis of the box shares its range with their X axes, so
zooming a 2D chart narrows the box, and their crosshair shows as a frame across the box. `Waterfall3D.from(display)`
shows the history of a spectrum display; its mask stands as a red fence across the depth, its markers as orange frames
numbered as in the spectrum, and the box follows its levels.

The pointer shows what lies under it on every kind of data — surfaces, waterfalls, columns, meshes and models, pies,
bubbles, lines, scatters, clouds and volumes — with its place and value, found on the CPU so that no frame waits. A
click sets a numbered marker (`scene.markers`, `onMarkerAdded`), a click on a marker removes it, Delete removes the
newest; a click on a slice of a pie pulls it out or back, and on the waterfall of a spectrum it sets a marker of the
spectrum. Elements with `showsValues` write their values above their points, evenly thinned and never covering each
other. A `CutCurveFeed` keeps a data source on the cut of an upright plane through a surface, so a 2D chart shows the
cut as a line that follows the plane as it is dragged, and markers of the 3D chart sit on it. The CSV export of a 3D
chart writes its scene: one line per point with object, x, y, z and value, for what lies inside the axes. Drag to turn,
Shift and drag to move, wheel and + and − to zoom, arrows to turn, Home or a double click for the first view. The
scene draws with WebGPU directly: the chart element draws a 3D chart on the main thread with a WebGPU device of its own,
also where the page draws its other charts in a render worker (`ChartBuilder.drawsOnMainThread()`); with WebGL 2,
Canvas 2D or in an export the scene draws on a WebGPU device of its own and hands the picture over.

```ts
import { scene3D, Surface3D } from '@tachyon-charts/3d';
import { ChartBuilder, DoubleRange } from '@tachyon-charts/core';

chart.chart = scene3D(new ChartBuilder(), (s) =>
  s
    .title('Surface')
    .xAxis(0, 6, 'x')
    .yAxis(0, 6, 'y')
    .zAxis(-1.5, 2, 'z')
    .addSurface(new Surface3D(heights, new DoubleRange(0, 6), new DoubleRange(0, 6))),
);
```
