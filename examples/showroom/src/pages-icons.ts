// The page of symbols at annotations, loaded when it is first shown: the table of the symbols stays out of the start.
import {
  AnnotationEditModifier,
  DataSource,
  HorizontalLineAnnotation,
  VerticalLineAnnotation,
  type Axis,
  type ChartSurface,
} from '@tachyon-charts/core';
import { MaterialSymbols } from '@tachyon-charts/icons';
import type { Page } from './page-kit';
import { t } from './texts';

/** The pages that use the Material Symbols. */
export function iconPages(): readonly Page[] {
  return [
    {
      id: 'annotation-symbols',
      name: 'Symbols at annotations',
      group: 'Look',
      hint: 'The symbol font loads when the chart first draws a symbol | Drag a line: move it',
      configure: (c) => {
        const wave = new DataSource(240);
        for (let i = 0; i < 240; i++) {
          const x = (i * 10) / 239;
          wave.append(x, 0.9 * Math.sin(x * 1.3));
        }
        const y = (chart: ChartSurface): Axis => chart.panes[0]?.axes[0] as Axis;
        c.title(t('Symbols at annotations'))
          .xAxis((a) => a.numeric('x').range(0, 10).title(t('Time in s')))
          .yAxis((a) => a.numeric('y').range(-1.5, 1.5).title(t('Level')))
          .addLine(wave, (s) => s.name(t('Wave')).stroke({ r: 80, g: 170, b: 240, a: 255 }).thickness(2))
          .addModifier(() => new AnnotationEditModifier())
          .addOverlay((chart) =>
            Object.assign(new HorizontalLineAnnotation(y(chart)), {
              y: 1.1,
              label: t('Too hot'),
              color: { r: 240, g: 90, b: 90, a: 255 },
              isEditable: true,
              appearance: {
                labelPlace: 'end',
                labelSymbol: MaterialSymbols.symbol('thermostat'),
                labelColor: { r: 255, g: 255, b: 255, a: 255 },
              },
            }),
          )
          .addOverlay((chart) =>
            Object.assign(new VerticalLineAnnotation(chart.horizontalAxes[0] as Axis), {
              x: 6,
              label: t('Power on'),
              color: { r: 240, g: 190, b: 90, a: 255 },
              isEditable: true,
              appearance: {
                labelSymbol: MaterialSymbols.symbol('bolt', 20),
                labelIconColor: { r: 30, g: 30, b: 30, a: 255 },
              },
            }),
          )
          .addOverlay((chart) =>
            Object.assign(new HorizontalLineAnnotation(y(chart)), {
              y: -1.2,
              label: t('Service due'),
              color: { r: 110, g: 210, b: 130, a: 255 },
              isEditable: true,
              appearance: {
                labelPlace: 'start',
                labelSymbol: MaterialSymbols.symbol('build', 24),
                labelFill: { r: 0, g: 0, b: 0, a: 0 },
                labelColor: { r: 110, g: 210, b: 130, a: 255 },
              },
            }),
          );
      },
    },
  ];
}
