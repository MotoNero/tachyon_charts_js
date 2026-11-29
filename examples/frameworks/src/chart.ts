// The chart of all three pages: a sine whose frequency changes with each press of the button.
import { ChartBuilder, DataSource } from '@tachyon-charts/core';

/** A line chart of a sine with the given frequency. */
export function waveChart(frequency: number): ChartBuilder {
  const data = new DataSource();
  for (let i = 0; i <= 2000; i++) {
    const t = i / 100;
    data.append(t, Math.sin(t * frequency) + 0.2 * Math.sin(t * frequency * 7));
  }
  return new ChartBuilder()
    .title(`Wave at ${String(frequency)} rad/s`)
    .xAxis((a) => a.title('Time in s').autoRange())
    .yAxis((a) => a.title('Value').autoRange())
    .addLine(data, (l) => l.name('Wave').thickness(2));
}
