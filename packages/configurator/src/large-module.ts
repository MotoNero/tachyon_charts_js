// The types of data larger than memory, as LargeFileType of the .NET version: a line from a column file, drawn
// through its pyramid. The sample writes a test file of floats once into the private files of the page (OPFS) and
// opens it again on later visits; a file of one's own opens the same way.
import { num, str } from './code';
import type { ChartModule, ChartTypeInfo, SampleInfo } from './catalog';
import { colorCode } from './series-code';
import { flagOf, numberOf, textOf } from './spec';

const large = '@tachyon-charts/large-data';

const fileLine: ChartTypeInfo = {
  id: 'fileLine',
  name: 'Line from a large file',
  category: 'twoD',
  shape: 'largeFile',
  defaultSample: 'largeFile',
  parameters: [
    { name: 'thickness', label: 'Thickness', kind: 'number', default: 1, minimum: 0.5, maximum: 10 },
    { name: 'color', label: 'Color', kind: 'color', default: '', description: 'Empty for the usual blue.' },
    {
      name: 'refining',
      label: 'Refining hint',
      kind: 'flag',
      default: true,
      description: 'A plate with the share read so far while the pyramid grows.',
    },
  ],
  code(writer, series, data, axes) {
    const values = series.parameters;
    const line = writer.use('ColumnLineSeries', large);
    const lines = [
      `${writer.running()}.push(() => {`,
      `  ${data}.dispose();`,
      '});',
      'c.addSeries(',
      '  (x, y) => {',
      `    const series = new ${line}(${data}, x, y);`,
      `    series.thickness = ${num(numberOf(values, 'thickness', 1))};`,
    ];
    const color = colorCode(values, 'color');
    if (color) {
      lines.push(`    series.color = ${color};`);
    }
    if (series.name.length > 0) {
      lines.push(`    series.name = ${str(series.name)};`);
    }
    lines.push('    return series;', '  },', `  ${str(axes.x)},`, `  ${str(axes.y)},`, ');');
    if (flagOf(values, 'refining', true)) {
      lines.push(`c.addOverlay((chart) => new ${writer.use('RefiningOverlay')}(chart));`);
    }
    return lines.join('\n');
  },
};

const colormaps = ['Viridis', 'Inferno', 'Magma', 'Plasma', 'Turbo', 'Grayscale'];
const reductions = ['Maximum', 'Mean', 'Nearest'];

// FileRasterType of the .NET version: a raster larger than memory in stages, colored by a colormap.
const fileRaster: ChartTypeInfo = {
  id: 'fileRaster',
  name: 'Heatmap from a file',
  category: 'twoD',
  shape: 'rasterFile',
  defaultSample: 'testRaster',
  parameters: [
    { name: 'colormap', label: 'Colormap', kind: 'choice', default: 'Turbo', choices: colormaps },
    {
      name: 'reduction',
      label: 'Stages keep',
      kind: 'choice',
      default: 'Maximum',
      choices: reductions,
      description: 'Maximum keeps single peaks, Mean shows smooth fields.',
    },
    {
      name: 'rowsAlongX',
      label: 'Rows along X',
      kind: 'flag',
      default: false,
      description: 'The rows of the file run along the X axis, as the rows of a spectrogram written over time.',
    },
    {
      name: 'refining',
      label: 'Refining hint',
      kind: 'flag',
      default: true,
      description: 'A plate with the share built so far while the stages are built.',
    },
  ],
  code(writer, series, data, axes) {
    const values = series.parameters;
    const raster = writer.use('LargeRaster', large);
    const reduction = textOf(values, 'reduction', 'Maximum').toLowerCase();
    const stages = `${data}Stages`;
    const lines = [
      '// The stages of the file build once in a worker; later visits take them from the cache.',
      `const ${stages} = await ${raster}.open({ opfs: ${data} }, { reduction: ${str(reduction)} });`,
      `${writer.running()}.push(() => {`,
      `  ${stages}.close();`,
      '});',
      'c.addSeries(',
      '  (x, y) => {',
      `    const series = new ${writer.use('FileRasterSeries', large)}(${stages}, x, y);`,
      `    series.colormap = ${writer.use('Colormap')}.builtIn(${str(textOf(values, 'colormap', 'Turbo'))});`,
    ];
    if (flagOf(values, 'rowsAlongX', false)) {
      lines.push('    series.rowsAlongX = true;');
    }
    if (series.name.length > 0) {
      lines.push(`    series.name = ${str(series.name)};`);
    }
    lines.push('    return series;', '  },', `  ${str(axes.x)},`, `  ${str(axes.y)},`, ');');
    if (flagOf(values, 'refining', true)) {
      lines.push(`c.addOverlay((chart) => new ${writer.use('RefiningOverlay')}(chart));`);
    }
    return lines.join('\n');
  },
};

// The test raster of FileRasterType of the .NET version: two waves, a hill, noise and now and then a hot cell, as many
// cells per side as the count; the noise hashes in 32 bits here, so the cells differ from the .NET file in the noise.
const testRaster: SampleInfo = {
  id: 'testRaster',
  name: 'A test raster of waves and hot cells, written once',
  shape: 'rasterFile',
  defaultCount: 4096,
  minimumCount: 1024,
  maximumCount: 8192,
  isAsync: true,
  returns: 'string',
  uses: [
    `${large}#RasterFile`,
    `${large}#RasterFileWriter`,
    `${large}#opfsFile`,
    `${large}#opfsSource`,
    `${large}#writableSink`,
  ],
  body: `// The path of the file in the private files of the page (OPFS); written once, kept for later visits.
const path = \`tachyon-samples/raster-\${String(count)}x\${String(count)}.tras\`;
let complete = false;
try {
  complete = (await RasterFile.open(await opfsSource(path))).height === count;
} catch {
  complete = false;
}
if (!complete) {
  const handle = await opfsFile(path, true);
  const writer = new RasterFileWriter(writableSink(await handle.createWritable()), {
    width: count,
    xStart: 0,
    xStep: 1,
    yStart: 0,
    yStep: 1,
  });
  const slowX = new Float32Array(count);
  const sineX = new Float32Array(count);
  const cosineX = new Float32Array(count);
  for (let column = 0; column < count; column++) {
    const x = column / count;
    slowX[column] = Math.sin(2 * Math.PI * 3 * x);
    sineX[column] = Math.sin(2 * Math.PI * 17 * x);
    cosineX[column] = Math.cos(2 * Math.PI * 17 * x);
  }
  const band = Math.max(1, Math.floor((1 << 22) / count));
  const buffer = new Float32Array(band * count);
  for (let first = 0; first < count; first += band) {
    const rows = Math.min(band, count - first);
    for (let r = 0; r < rows; r++) {
      const row = first + r;
      const y = row / count;
      const slow = Math.cos(2 * Math.PI * 2 * y);
      const sine = Math.sin(2 * Math.PI * 11 * y);
      const cosine = Math.cos(2 * Math.PI * 11 * y);
      const dy = (y - 0.3) * (y - 0.3);
      for (let column = 0; column < count; column++) {
        const dx = (column / count - 0.7) * (column / count - 0.7);
        let hash = (Math.imul(row, 0x9e3779b1) ^ Math.imul(column, 0x27d4eb4f)) >>> 0;
        hash = Math.imul(hash ^ (hash >>> 15), 0x85ebca6b) >>> 0;
        hash = (hash ^ (hash >>> 13)) >>> 0;
        const noise = (hash & 0xffff) / 65535 - 0.5;
        const hot = hash % 1_000_003 === 0 ? 3 : 0;
        buffer[r * count + column] =
          (slowX[column] ?? 0) * slow +
          0.5 * ((sineX[column] ?? 0) * cosine + (cosineX[column] ?? 0) * sine) +
          0.8 * Math.exp(-(dx + dy) * 60) +
          0.15 * noise +
          hot;
      }
    }
    await writer.append(rows === band ? buffer : buffer.subarray(0, rows * count));
  }
  await writer.close();
}
return path;`,
};

// PointDensityType of the .NET version: a scatter far larger than memory as a density, from tiles sorted once.
const pointDensity: ChartTypeInfo = {
  id: 'pointDensity',
  name: 'Scatter from a file',
  category: 'twoD',
  shape: 'pointTiles',
  defaultSample: 'cloudFile',
  parameters: [
    { name: 'colormap', label: 'Colormap', kind: 'choice', default: 'Inferno', choices: colormaps },
    {
      name: 'log',
      label: 'Logarithmic colors',
      kind: 'flag',
      default: true,
      description: 'Colors follow the logarithm of the counts, so that sparse and dense parts both show.',
    },
    {
      name: 'budget',
      label: 'Points per frame',
      kind: 'integer',
      default: 4_000_000,
      minimum: 100_000,
      maximum: 50_000_000,
      description: 'The most points read from the tiles per frame; more make narrow views finer and slower.',
    },
    {
      name: 'refining',
      label: 'Refining hint',
      kind: 'flag',
      default: true,
      description: 'A plate with the share built so far while the tiles are sorted.',
    },
  ],
  code(writer, series, data, axes) {
    const values = series.parameters;
    const tiles = `${data}Tiles`;
    const lines = [
      '// The tiles sort once in a worker; later visits take them from the cache.',
      `const ${tiles} = await ${writer.use('PointTiles', large)}.open({ opfs: ${data} });`,
      `${writer.running()}.push(() => {`,
      `  ${tiles}.close();`,
      '});',
      'c.addSeries(',
      '  (x, y) => {',
      `    const series = new ${writer.use('PointDensitySeries', large)}(${tiles}, x, y);`,
      `    series.colormap = ${writer.use('Colormap')}.builtIn(${str(textOf(values, 'colormap', 'Inferno'))});`,
    ];
    if (!flagOf(values, 'log', true)) {
      lines.push('    series.isLogarithmic = false;');
    }
    const budget = numberOf(values, 'budget', 4_000_000);
    if (budget !== 4_000_000) {
      lines.push(`    series.pointBudget = ${num(budget)};`);
    }
    if (series.name.length > 0) {
      lines.push(`    series.name = ${str(series.name)};`);
    }
    lines.push('    return series;', '  },', `  ${str(axes.x)},`, `  ${str(axes.y)},`, ');');
    if (flagOf(values, 'refining', true)) {
      lines.push(`c.addOverlay((chart) => new ${writer.use('RefiningOverlay')}(chart));`);
    }
    return lines.join('\n');
  },
};

// The points of PointDensityType of the .NET version, the same points: pieces of 4 194 304 with random numbers of their
// own, three clusters and a ring.
const cloudFile: SampleInfo = {
  id: 'cloudFile',
  name: 'A test file of points in clusters, written once',
  shape: 'pointTiles',
  defaultCount: 20_000_000,
  minimumCount: 1000,
  maximumCount: 50_000_000,
  isAsync: true,
  returns: 'string',
  uses: [
    'SeededRandom',
    `${large}#ColumnFile`,
    `${large}#ColumnFileWriter`,
    `${large}#opfsFile`,
    `${large}#opfsSource`,
    `${large}#writableSink`,
  ],
  body: `// The path of the file in the private files of the page (OPFS); written once, kept for later visits.
const path = \`tachyon-samples/cloud-\${String(count)}.tcol\`;
let complete = false;
try {
  complete = (await ColumnFile.open(await opfsSource(path))).rows === count;
} catch {
  complete = false;
}
if (!complete) {
  const handle = await opfsFile(path, true);
  const writer = new ColumnFileWriter(writableSink(await handle.createWritable()), { type: 'float32', columns: 2 });
  const piece = 1 << 22;
  const rows = new Float32Array(piece * 2);
  for (let first = 0; first < count; first += piece) {
    const length = Math.min(piece, count - first);
    const random = new SeededRandom(first / piece);
    const normal = () => Math.sqrt(-2 * Math.log(1 - random.nextDouble())) * Math.cos(2 * Math.PI * random.nextDouble());
    for (let i = 0; i < length; i++) {
      if (i % 101 === 0) {
        const angle = random.nextDouble() * 2 * Math.PI;
        rows[i * 2] = 0.5 + 4 * Math.cos(angle);
        rows[i * 2 + 1] = 1.5 + 4 * Math.sin(angle);
      } else {
        const kind = i % 7;
        const [cx, cy, spread] = kind < 4 ? [1, 1, 0.3] : kind < 6 ? [3, 2, 0.8] : [-2, 3, 0.15];
        rows[i * 2] = cx + normal() * spread;
        rows[i * 2 + 1] = cy + normal() * spread;
      }
    }
    await writer.append(length === piece ? rows : rows.subarray(0, length * 2));
  }
  await writer.close();
}
return path;`,
};

// The test signal of the .NET version: two waves, a hashed noise and a spike every 97 654 321 values; the hash takes
// the top bits of a 64-bit product without BigInt, so that a file of a billion values writes in reasonable time.
const largeFile: SampleInfo = {
  id: 'largeFile',
  name: 'A test file of floats, written once',
  shape: 'largeFile',
  defaultCount: 100_000_000,
  minimumCount: 1000,
  maximumCount: 250_000_000,
  isAsync: true,
  returns: 'LargeColumn',
  uses: [
    `${large}#ColumnFile`,
    `${large}#ColumnFileWriter`,
    `${large}#LargeColumn`,
    `${large}#opfsFile`,
    `${large}#opfsSource`,
    `${large}#writableSink`,
  ],
  body: `const path = \`tachyon-samples/large-file-\${String(count)}.tcol\`;
let complete = false;
try {
  complete = (await ColumnFile.open(await opfsSource(path))).rows === count;
} catch {
  complete = false;
}
if (!complete) {
  const handle = await opfsFile(path, true);
  const writer = new ColumnFileWriter(writableSink(await handle.createWritable()), {
    type: 'float32',
    xStart: 0,
    xStep: 1e-6,
  });
  const chunk = new Float32Array(1 << 20);
  for (let first = 0; first < count; first += chunk.length) {
    const size = Math.min(chunk.length, count - first);
    for (let i = 0; i < size; i++) {
      const index = first + i;
      const slow = Math.sin((2 * Math.PI * 3 * index) / count);
      const fast = 0.25 * Math.sin((2 * Math.PI * index) / 2_000_000);
      // The top 24 bits of the low 64 bits of index × 0x9E3779B97F4A7C15, without BigInt.
      const low = index >>> 0;
      const high = Math.floor(index / 4294967296) >>> 0;
      const a = low & 0xffff;
      const b = low >>> 16;
      const middle = ((a * 0x7c15) >>> 16) + ((b * 0x7c15) & 0xffff) + ((a * 0x7f4a) & 0xffff);
      const carry = b * 0x7f4a + ((b * 0x7c15) >>> 16) + ((a * 0x7f4a) >>> 16) + Math.floor(middle / 65536);
      const hash = ((carry + Math.imul(low, 0x9e3779b9) + Math.imul(high, 0x7f4a7c15)) >>> 0) >>> 8;
      const noise = hash / (1 << 24) - 0.5;
      const spike = index % 97_654_321 === 12_345_678 ? 1.5 : 0;
      chunk[i] = slow + fast + 0.15 * noise + spike;
    }
    await writer.append(size === chunk.length ? chunk : chunk.subarray(0, size));
  }
  await writer.close();
}
return LargeColumn.open({ opfs: path });`,
};

// RecordingSample of the .NET version: values as the clock goes into a ring of files in OPFS, a slow wave with noise
// and a peak each second; the oldest file leaves as a new one comes. Ten million values per second, as there.
const recording: SampleInfo = {
  id: 'recording',
  name: 'A recording of 10 million values per second into a ring of files',
  shape: 'largeFile',
  defaultCount: 17 * (1 << 26),
  minimumCount: 2 * (1 << 26),
  maximumCount: 31 * (1 << 26),
  isAsync: true,
  returns: 'ColumnRecorder',
  uses: [`${large}#ColumnRecorder`],
  body: `const recorder = await ColumnRecorder.start({
  folder: 'tachyon-samples',
  name: 'recording',
  fileValues: 1 << 26,
  maxFiles: Math.max(2, Math.floor(count / (1 << 26))),
  xStep: 1e-7,
});
// Chunks as the clock goes, until the recording is closed.
const chunk = new Float32Array(1_000_000);
const started = performance.now();
const feed = () => {
  if (recorder.isClosed) {
    return;
  }
  const due = Math.floor(((performance.now() - started) / 1000) * 10e6);
  while (recorder.recorded < due) {
    const first = recorder.recorded;
    const size = Math.min(chunk.length, due - first);
    for (let i = 0; i < size; i++) {
      const index = first + i;
      const peak = index % 10_000_000 < 200 ? 2 : 0;
      chunk[i] = Math.sin(index / 3e6) + 0.3 * Math.sin(index / 997) + ((index * 0.618) % 1) * 0.1 + peak;
    }
    recorder.append(chunk.subarray(0, size));
  }
  requestAnimationFrame(feed);
};
requestAnimationFrame(feed);
return recorder;`,
};

/** The types of data larger than memory, from files. */
export const largeModule: ChartModule = {
  types: [fileLine, fileRaster, pointDensity],
  samples: [largeFile, recording, testRaster, cloudFile],
  load: async () => ({ [large]: { ...(await import('@tachyon-charts/large-data')) } }),
};
