// The data of a series as a table for a CSV file: its columns and its rows, which the export joins into one file with
// a header over all series.
import type { Axis } from '../axes/axis';
import { CategoryAxis } from '../axes/category-axis';
import { DateTimeAxis } from '../axes/date-time-axis';

/** A value of a cell: a number, written with a dot, or a text. */
export type CsvValue = number | string;

/** The data of a series as a table: the columns besides the name of the series, and the rows. */
export interface CsvTable {
  /** The names of the columns, such as `x` and `y`; series with the same names share their columns. */
  readonly columns: readonly string[];
  /** Hands each row to `row`, the values in the order of the columns; an empty text leaves a cell empty. */
  rows(row: (values: readonly CsvValue[]) => void): void;
  /** Reads what the rows need first, such as values of a file a worker holds; the rows wait for it. */
  prepare?(): Promise<void>;
}

/** Makes a table from its columns and a function that writes its rows. */
export function csvTable(
  columns: readonly string[],
  rows: (row: (values: readonly CsvValue[]) => void) => void,
): CsvTable {
  return { columns, rows };
}

/**
 * The value of an axis as a cell of a CSV table: a time axis writes date and time, a category axis the name of the
 * category, any other axis the number. For series of other packages that write their own tables.
 */
export function axisCell(axis: Axis): (value: number) => CsvValue {
  if (axis instanceof DateTimeAxis) {
    const origin = Number(axis.origin);
    return (value) => axis.formatCursorValue(value - origin);
  }
  if (axis instanceof CategoryAxis) {
    return (value) => (Number.isInteger(value) ? (axis.categories[value] ?? value) : value);
  }
  return (value) => value;
}

/** The value zero of an axis in the units of the data: time axes count from their origin, other axes from 0. */
export function axisOrigin(axis: Axis): number {
  return axis instanceof DateTimeAxis ? Number(axis.origin) : 0;
}

/**
 * @internal Whether a value of the data lies in the visible range of an axis, whichever way the axis runs; the range of
 * a time axis counts from its origin, the data do not.
 */
export function isVisibleOn(axis: Axis, value: number): boolean {
  // An axis with an automatic range shows all data, even before a frame has fitted it, as for a chart out of view.
  if (axis.isAutoRange) {
    return true;
  }
  const range = axis.visibleRange;
  const at = axis instanceof DateTimeAxis ? value - Number(axis.origin) : value;
  return at >= Math.min(range.min, range.max) && at <= Math.max(range.min, range.max);
}

/** @internal The points of a source of points that lie in the visible ranges of both axes, as x and y. */
export function pointTable(
  source: { snapshot(): { x: ArrayLike<number>; y: ArrayLike<number>; count: number } },
  xAxis: Axis,
  yAxis: Axis,
  extra?: { column: string; value: CsvValue },
): CsvTable {
  const columns = extra ? ['x', 'y', extra.column] : ['x', 'y'];
  return csvTable(columns, (row) => {
    const snapshot = source.snapshot();
    const x = axisCell(xAxis);
    for (let i = 0; i < snapshot.count; i++) {
      const px = snapshot.x[i] as number;
      const py = snapshot.y[i] as number;
      if (isVisibleOn(xAxis, px) && isVisibleOn(yAxis, py)) {
        row(extra ? [x(px), py, extra.value] : [x(px), py]);
      }
    }
  });
}

/**
 * @internal The cells of a grid in the visible ranges as x, y and value: `at` gives the value of a cell, `x` and `y`
 * the middle of a column and a row in the units of the axes.
 */
export function gridTable(
  columns: number,
  rows: number,
  at: (column: number, row: number) => number,
  x: (column: number) => number,
  y: (row: number) => number,
  xAxis: Axis,
  yAxis: Axis,
): CsvTable {
  return csvTable(['x', 'y', 'value'], (row) => {
    const xCell = axisCell(xAxis);
    const yCell = axisCell(yAxis);
    for (let r = 0; r < rows; r++) {
      const middleY = y(r);
      if (!isVisibleOn(yAxis, middleY)) {
        continue;
      }
      for (let c = 0; c < columns; c++) {
        const middleX = x(c);
        if (isVisibleOn(xAxis, middleX)) {
          row([xCell(middleX), yCell(middleY), at(c, r)]);
        }
      }
    }
  });
}
