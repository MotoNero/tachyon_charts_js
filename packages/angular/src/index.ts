// Angular binds properties and events of custom elements directly: `[chart]="chart"` sets the chart of
// <tachyon-chart>, `(tachyon-ready)` listens to its event. This package registers the element when the application
// starts and names the schema that lets templates use it, so that no compiled component is needed.
import { defineTachyonChart } from '@tachyon-charts/element';
import {
  CUSTOM_ELEMENTS_SCHEMA,
  makeEnvironmentProviders,
  provideEnvironmentInitializer,
  type EnvironmentProviders,
  type SchemaMetadata,
} from '@angular/core';

/** The version of the package. */
export const version = '0.1.0-dev';

/**
 * Registers <tachyon-chart> when the application starts; put it into the providers of `bootstrapApplication`.
 * @param name - The name of the element, `tachyon-chart` by default.
 */
export function provideTachyonCharts(name = 'tachyon-chart'): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideEnvironmentInitializer(() => {
      defineTachyonChart(name);
    }),
  ]);
}

/**
 * The schemas a component needs to use <tachyon-chart> in its template: `schemas: tachyonChartSchemas`. Bind the chart
 * with `[chart]`, the attributes with `theme` and `interactive`, the events with `(tachyon-ready)`,
 * `(tachyon-tooltip)` and `(tachyon-error)`.
 */
export const tachyonChartSchemas: SchemaMetadata[] = [CUSTOM_ELEMENTS_SCHEMA];
