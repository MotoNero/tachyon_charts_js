// The types of data larger than memory, as LargeFileType of the .NET version: a line from a column file, drawn
// through its pyramid. The sample writes a test file of floats once into the private files of the page (OPFS) and
// opens it again on later visits; a file of one's own opens the same way.
import { num, str } from './code';
import type { ChartModule, ChartTypeInfo, SampleInfo } from './catalog';
import { colorCode } from './series-code';
import { flagOf, numberOf } from './spec';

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
  types: [fileLine],
  samples: [largeFile, recording],
  load: async () => ({ [large]: { ...(await import('@tachyon-charts/large-data')) } }),
};
