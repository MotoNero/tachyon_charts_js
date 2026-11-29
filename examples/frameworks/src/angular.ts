// The chart in an Angular application: the component binds the chart to <tachyon-chart> and listens to its events.
import '@angular/compiler';
import { Component, provideZonelessChangeDetection, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideTachyonCharts, tachyonChartSchemas } from '@tachyon-charts/angular';
import { waveChart } from './chart';

@Component({
  selector: 'app-root',
  schemas: tachyonChartSchemas,
  template: `
    <button id="next" (click)="next()">New data</button>
    <span id="status">{{ status() }}</span>
    <tachyon-chart
      [chart]="chart()"
      theme="auto"
      style="display: block; height: 420px"
      (tachyon-ready)="status.set('ready')"
      (tachyon-error)="status.set($any($event).detail)"
    ></tachyon-chart>
  `,
})
class App {
  private frequency = 1;
  readonly status = signal('loading');
  readonly chart = signal(waveChart(this.frequency));

  next(): void {
    this.frequency++;
    this.chart.set(waveChart(this.frequency));
  }
}

void bootstrapApplication(App, { providers: [provideZonelessChangeDetection(), provideTachyonCharts()] });
