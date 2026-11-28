// Writes a chart as PNG and SVG in Node.js, without a browser: corepack pnpm --filter example-node-export start
import { writeFileSync } from 'node:fs';
import { ChartBuilder, DataSource, findBuiltInTheme, type ThemeDocument } from '@tachyon-charts/core';
import { nodeTextEngine, renderChartToPng, renderChartToSvg } from '@tachyon-charts/node';

// A day of temperatures every ten minutes and the hourly mean.
const readings = new DataSource();
const hourly = new DataSource();
for (let minute = 0; minute <= 24 * 60; minute += 10) {
  const hour = minute / 60;
  const temperature = 14 + 6 * Math.sin(((hour - 9) / 24) * 2 * Math.PI) + 0.8 * Math.sin(minute * 1.7);
  readings.append(hour, temperature);
  if (minute % 60 === 0) {
    hourly.append(hour, 14 + 6 * Math.sin(((hour - 9) / 24) * 2 * Math.PI));
  }
}

const chart = new ChartBuilder()
  .title('Temperature of a day')
  .titleFont({ family: 'Roboto', bold: true })
  .theme(findBuiltInTheme('tachyon-light') as ThemeDocument)
  .xAxis((a) => a.numeric('hour').range(0, 24).title('Hour'))
  .yAxis((a) => a.numeric('temperature').range(5, 25).title('°C'))
  .addLine(readings, (s) => s.name('Every ten minutes').thickness(1.5))
  .addScatter(hourly, (s) => s.name('Hourly mean').size(7))
  .toDefinition()
  .build(nodeTextEngine()).surface;

writeFileSync('chart.png', await renderChartToPng(chart, { width: 800, height: 450, dpi: 192 }));
writeFileSync('chart.svg', await renderChartToSvg(chart, { width: 800, height: 450 }));
console.log('Wrote chart.png (1600 × 900 pixels, 192 dpi) and chart.svg.');
