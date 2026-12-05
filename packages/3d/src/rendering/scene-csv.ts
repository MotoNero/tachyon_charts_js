// The data of a scene as CSV, as SceneCsv of the .NET version: one line per point with object, x, y, z and value, for
// markers, lines, points, surfaces, maps, meshes, waterfalls, clouds, antenna patterns (azimuth, elevation and gain in
// x, y and z), columns, bubbles, the voxels of volumes and the slices of pies (name and value). Only what lies inside the
// axes goes in; more than five million rows ask to zoom in, as no table program opens hundreds of millions of values.
import type { DoubleRange } from '@tachyon-charts/core';
import type { Points3D } from '../scene/points';
import type { Scene3D } from '../scene/scene';

/** @internal The largest cloud that goes into the table. */
// The most rows of a file: more would not fit a string of the browser.
const mostRows = 5_000_000;

// The middle of a cell of a range cut into `count` cells.
function middle(low: number, high: number, index: number, count: number): number {
  return low + ((high - low) * (index + 0.5)) / count;
}

function across(low: number, high: number, index: number, count: number): number {
  return low + ((high - low) * index) / (count - 1);
}

function inside(range: DoubleRange, value: number): boolean {
  return value >= Math.min(range.min, range.max) && value <= Math.max(range.min, range.max);
}

/** @internal Writes the table of a scene. */
export function sceneToCsv(scene: Scene3D): string {
  const lines = ['object,x,y,z,value'];
  const xRange = scene.xAxis.visibleRange;
  const yRange = scene.yAxis.visibleRange;
  const zRange = scene.zAxis.visibleRange;
  const row = (name: string, x: number, y: number, z: number, value: number, everywhere = false): void => {
    if (everywhere || (inside(xRange, x) && inside(yRange, y) && inside(zRange, z))) {
      if (lines.length > mostRows) {
        throw new Error(
          `The scene shows more than ${mostRows.toLocaleString('en')} values; narrow the ranges of its axes or export the data themselves.`,
        );
      }
      lines.push(`${name},${String(x)},${String(y)},${String(z)},${Number.isNaN(value) ? '' : String(value)}`);
    }
  };
  const points = (name: string, list: Points3D): void => {
    for (let i = 0; i < list.count; i++) {
      const point = list.read(i);
      row(name, point.x, point.y, point.z, Number.NaN);
    }
  };
  scene.markers.forEach((marker, i) => {
    const p = marker.position;
    row(`marker ${String(i + 1)}`, p.x, p.y, p.z, marker.value ?? Number.NaN);
  });
  scene.lines.forEach((line, i) => {
    points(`line ${String(i + 1)}`, line.points);
  });
  scene.scatters.forEach((scatter, i) => {
    points(`points ${String(i + 1)}`, scatter.points);
  });
  scene.surfaces.forEach((surface, i) => {
    const data = surface.data;
    for (let r = 0; r < data.height; r++) {
      for (let c = 0; c < data.width; c++) {
        const value = data.at(c, r);
        row(
          `surface ${String(i + 1)}`,
          across(surface.x.min, surface.x.max, c, data.width),
          across(surface.y.min, surface.y.max, r, data.height),
          value,
          value,
        );
      }
    }
  });
  scene.maps.forEach((map, i) => {
    for (let j = 0; j < map.x.length; j++) {
      row(`map ${String(i + 1)}`, map.x[j] as number, map.y[j] as number, map.z[j] as number, map.z[j] as number);
    }
  });
  scene.meshes.forEach((mesh, i) => {
    const p = mesh.positions;
    for (let at = 0; at < p.length; at += 3) {
      const z = p[at + 2] as number;
      row(`mesh ${String(i + 1)}`, p[at] as number, p[at + 1] as number, z, z);
    }
  });
  scene.waterfalls.forEach((waterfall, i) => {
    const data = waterfall.data;
    const first = data.totalRows - data.rows;
    for (let r = 0; r < data.rows; r++) {
      const y = across(waterfall.y.min, waterfall.y.max, r, data.rows);
      for (let c = 0; c < data.columns; c++) {
        const value = data.read(first + r, c);
        if (!Number.isNaN(value)) {
          row(`waterfall ${String(i + 1)}`, across(waterfall.x.min, waterfall.x.max, c, data.columns), y, value, value);
        }
      }
    }
  });
  scene.clouds.forEach((cloud, i) => {
    // A cloud from pages lies in its file, not in memory; its points come from there.
    if (cloud.pages) {
      throw new Error('A cloud from pages lies in its file; export its points from the file, not from the chart.');
    }
    // Clouds that still load stay out.
    if (cloud.isLoaded) {
      for (let j = 0; j < cloud.count; j++) {
        row(`cloud ${String(i + 1)}`, cloud.x[j] as number, cloud.y[j] as number, cloud.z[j] as number, Number.NaN);
      }
    }
  });
  scene.antennas.forEach((antenna, i) => {
    // An antenna pattern has its own coordinates: the angles and the gain, not places in the box.
    antenna.elevations.forEach((elevation, e) => {
      antenna.azimuths.forEach((azimuth, a) => {
        const gain = (antenna.gains[e] as readonly number[])[a] as number;
        row(`antenna ${String(i + 1)}`, azimuth, elevation, gain, gain, true);
      });
    });
  });
  scene.bars.forEach((bars, i) => {
    const data = bars.data;
    for (let r = 0; r < data.height; r++) {
      for (let c = 0; c < data.width; c++) {
        const value = data.at(c, r);
        const x = bars.x.min + ((c + 0.5) * (bars.x.max - bars.x.min)) / data.width;
        const y = bars.y.min + ((r + 0.5) * (bars.y.max - bars.y.min)) / data.height;
        row(`columns ${String(i + 1)}`, x, y, value, value);
      }
    }
  });
  scene.bubbles.forEach((bubbles, i) => {
    // The value of a bubble is its own value, or else its diameter.
    for (let j = 0; j < bubbles.count; j++) {
      row(
        `bubbles ${String(i + 1)}`,
        bubbles.x[j] as number,
        bubbles.y[j] as number,
        bubbles.z[j] as number,
        bubbles.values?.[j] ?? (bubbles.diameters[j] as number),
      );
    }
  });
  scene.volumes.forEach((volume, i) => {
    // The value of each voxel at its middle.
    const data = volume.data;
    for (let k = 0; k < data.depth; k++) {
      const z = middle(volume.z.min, volume.z.max, k, data.depth);
      for (let r = 0; r < data.height; r++) {
        const y = middle(volume.y.min, volume.y.max, r, data.height);
        for (let c = 0; c < data.width; c++) {
          row(`volume ${String(i + 1)}`, middle(volume.x.min, volume.x.max, c, data.width), y, z, data.at(c, r, k));
        }
      }
    }
  });
  scene.pies.forEach((pie, i) => {
    // A slice has a name and a value, no place in the box.
    const fallback = `pie ${String(i + 1)}`;
    pie.values.forEach((value, j) => {
      const name = quoteName(pie.names[j] ?? fallback);
      lines.push(`${name},,,,${String(value)}`);
    });
  });
  return `${lines.join('\r\n')}\r\n`;
}

function quoteName(text: string): string {
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}
