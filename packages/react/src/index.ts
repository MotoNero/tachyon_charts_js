// A React component around <tachyon-chart>: the chart as a prop, the attributes as props, the events as callbacks.
import type { TooltipData } from '@tachyon-charts/core';
import { defineTachyonChart, type ChartContent, type TachyonChartElement } from '@tachyon-charts/element';
import {
  createElement,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  type CSSProperties,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from 'react';

/** The version of the package. */
export const version = '0.1.0-dev';

/** The props of {@link TachyonChart}. */
export interface TachyonChartProps {
  /** The chart: a builder, a description or a surface. A new object draws the new chart. */
  readonly chart?: ChartContent;
  /** The theme: a built-in name such as `light` or `neon`, `auto` for the theme of the page, or `none`. */
  readonly theme?: string;
  /** False switches zoom, pan, crosshair and keys off; true by default. */
  readonly interactive?: boolean;
  /** Called after the first frame. */
  readonly onReady?: () => void;
  /** Called with the point under the pointer, or undefined when it leaves the data. */
  readonly onTooltip?: (data: TooltipData | undefined) => void;
  /** Called when the browser cannot draw, with the reason. */
  readonly onError?: (message: string) => void;
  /** The class of the element. */
  readonly className?: string;
  /** The style of the element; give it a height, the chart fills it. */
  readonly style?: CSSProperties;
}

/**
 * A chart in React: renders <tachyon-chart>, hands it the chart and forwards its events. The ref is the element, for
 * exports such as `exportPng()` and for `ready`.
 */
export const TachyonChart: ForwardRefExoticComponent<TachyonChartProps & RefAttributes<TachyonChartElement | null>> =
  forwardRef<TachyonChartElement | null, TachyonChartProps>(function TachyonChart(props, ref) {
    defineTachyonChart();
    const element = useRef<TachyonChartElement | null>(null);
    useImperativeHandle<TachyonChartElement | null, TachyonChartElement | null>(ref, () => element.current, []);
    const { chart, onReady, onTooltip, onError } = props;

    useEffect(() => {
      if (element.current && element.current.chart !== chart) {
        element.current.chart = chart;
      }
    }, [chart]);

    useEffect(() => {
      const target = element.current;
      if (!target) {
        return undefined;
      }
      const ready = (): void => onReady?.();
      const tooltip = (event: Event): void => onTooltip?.((event as CustomEvent<TooltipData | undefined>).detail);
      const error = (event: Event): void => onError?.(String((event as CustomEvent<unknown>).detail));
      target.addEventListener('tachyon-ready', ready);
      target.addEventListener('tachyon-tooltip', tooltip);
      target.addEventListener('tachyon-error', error);
      return () => {
        target.removeEventListener('tachyon-ready', ready);
        target.removeEventListener('tachyon-tooltip', tooltip);
        target.removeEventListener('tachyon-error', error);
      };
    }, [onReady, onTooltip, onError]);

    return createElement('tachyon-chart', {
      ref: element,
      class: props.className,
      style: props.style,
      theme: props.theme,
      interactive: props.interactive === false ? 'false' : undefined,
    });
  });
