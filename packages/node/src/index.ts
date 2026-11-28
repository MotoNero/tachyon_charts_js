// Charts as PNG and SVG files in Node.js, without a browser: a 2D canvas in plain TypeScript stands in for the one of
// the browser, so that the Canvas 2D renderer and the exports of Tachyon Charts run unchanged; the fonts load from the
// package as a chart asks for them.
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { gunzipSync } from 'node:zlib';
import { fontSources, TextEngine, type ChartSurface } from '@tachyon-charts/core';
import {
  chartToPng,
  chartToSvg,
  createCanvas2dDevice,
  type Canvas2dDevice,
  type ChartExportOptions,
} from '@tachyon-charts/render-canvas';
import { SoftwareCanvas, SoftwareImageData } from './software-canvas';

export { encodePng } from './png';

/** The package version. */
export const version = '0.1.0-dev';

const fonts = new URL('../fonts/', import.meta.url);

/** The font files of the package by family and cut, as the chart element names them. */
const faces: Record<string, string> = {
  '|': 'Roboto-Regular.ttf',
  '|b': 'Roboto-Bold.ttf',
  '|i': 'Roboto-Italic.ttf',
  '|bi': 'Roboto-BoldItalic.ttf',
  'roboto|': 'Roboto-Regular.ttf',
  'roboto|b': 'Roboto-Bold.ttf',
  'roboto|i': 'Roboto-Italic.ttf',
  'roboto|bi': 'Roboto-BoldItalic.ttf',
  'roboto slab|': 'RobotoSlab-Regular.ttf',
  'roboto slab|b': 'RobotoSlab-Bold.ttf',
};

/**
 * Puts the 2D canvas of the package where the renderer looks for one, as `OffscreenCanvas` and `ImageData`, unless
 * the environment has its own. Called by the other functions of the package; call it before rendering yourself.
 */
export function useSoftwareCanvas(): void {
  const scope = globalThis as Record<string, unknown>;
  if (typeof scope.OffscreenCanvas !== 'function') {
    scope.OffscreenCanvas = SoftwareCanvas;
  }
  if (typeof scope.ImageData !== 'function') {
    scope.ImageData = SoftwareImageData;
  }
}

/** A Canvas 2D device that draws with the 2D canvas of the package. */
export function createNodeDevice(): Canvas2dDevice {
  useSoftwareCanvas();
  const device = createCanvas2dDevice();
  if (!device) {
    throw new Error('The Canvas 2D device could not start.');
  }
  return device;
}

/**
 * The text engine with Roboto; further cuts and families of the package, and fonts registered as `fontSources`, such
 * as the symbols of `@tachyon-charts/icons`, load when a chart first asks for them.
 */
export function nodeTextEngine(): TextEngine {
  const engine = new TextEngine(readFileSync(new URL('Roboto-Regular.ttf', fonts)));
  const tried = new Set<string>();
  engine.onMissingFont = (family, bold, italic) => {
    const key = `${family.toLowerCase()}|${bold ? 'b' : ''}${italic ? 'i' : ''}`;
    if (tried.has(key)) {
      return;
    }
    tried.add(key);
    const file = faces[key];
    const source = fontSources[key];
    const fromSource = source ? pathOf(source) : undefined;
    const path = file ? fileURLToPath(new URL(file, fonts)) : fromSource;
    if (path && existsSync(path)) {
      const bytes = readFileSync(path);
      // Fonts packed with gzip, as the symbols, unpack here.
      engine.addFont(family, bytes[0] === 0x1f && bytes[1] === 0x8b ? gunzipSync(bytes) : bytes, bold, italic);
    }
  };
  return engine;
}

/**
 * Renders a chart into a PNG file in memory, as `chartToPng` in a browser: the size in device-independent units, the
 * resolution in dots per inch written into the file, a theme for the picture alone.
 */
export async function renderChartToPng(chart: ChartSurface, options: ChartExportOptions = {}): Promise<Uint8Array> {
  const device = createNodeDevice();
  loadFonts(chart, device, options);
  try {
    const blob = await chartToPng(chart, device, options);
    return new Uint8Array(await blob.arrayBuffer());
  } finally {
    chart.releaseDevice(device);
    device.dispose();
  }
}

/** Writes a chart as SVG, as `chartToSvg` in a browser: lines and shapes as vectors, text and rasters as pictures. */
export async function renderChartToSvg(chart: ChartSurface, options: ChartExportOptions = {}): Promise<string> {
  const device = createNodeDevice();
  try {
    loadFonts(chart, device, options);
  } finally {
    chart.releaseDevice(device);
    device.dispose();
  }
  return chartToSvg(chart, options);
}

// A first pass asks for the cuts and families the chart uses, and the text engine of the package loads them at once;
// the chart then lays out anew with them.
function loadFonts(chart: ChartSurface, device: Canvas2dDevice, options: ChartExportOptions): void {
  const width = Math.max(1, Math.round(options.width ?? 1200));
  const height = Math.max(1, Math.round(options.height ?? 800));
  const target = device.createOffscreenTarget({ width, height }, 1);
  try {
    chart.invalidate();
    chart.render(device, target);
  } finally {
    target.dispose();
  }
  chart.invalidateLayout();
}

function pathOf(source: string): string | undefined {
  try {
    return source.startsWith('file:') ? fileURLToPath(source) : source;
  } catch {
    return undefined;
  }
}
