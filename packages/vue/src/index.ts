// A Vue component around <tachyon-chart>: the chart as a prop, the attributes as props, the events as emits.
import type { TooltipData } from '@tachyon-charts/core';
import { defineTachyonChart, type ChartContent, type TachyonChartElement } from '@tachyon-charts/element';
import { defineComponent, h, markRaw, onMounted, ref, watch, type PropType } from 'vue';

/** The version of the package. */
export const version = '0.1.0-dev';

/**
 * A chart in Vue: renders <tachyon-chart>, hands it the chart and emits `ready`, `tooltip` (the point under the
 * pointer) and `error`. The template ref of the component exposes the element as `element`, for exports such as
 * `exportPng()`. Give the component a height; the chart fills it.
 */
export const TachyonChart = defineComponent({
  name: 'TachyonChart',
  props: {
    /** The chart: a builder, a description or a surface. A new object draws the new chart. */
    chart: { type: Object as PropType<ChartContent>, default: undefined },
    /** The theme: a built-in name such as `light` or `neon`, `auto` for the theme of the page, or `none`. */
    theme: { type: String, default: undefined },
    /** False switches zoom, pan, crosshair and keys off. */
    interactive: { type: Boolean, default: true },
  },
  emits: {
    ready: () => true,
    tooltip: (data: TooltipData | undefined) => data === undefined || typeof data === 'object',
    error: (message: string) => typeof message === 'string',
  },
  setup(props, { emit, expose }) {
    defineTachyonChart();
    const element = ref<TachyonChartElement>();
    expose({ element });
    const hand = (): void => {
      const target = element.value;
      // The chart stays a plain object: Vue must not wrap the builder or its data in proxies.
      const chart = props.chart ? markRaw(props.chart) : undefined;
      if (target && target.chart !== chart) {
        target.chart = chart;
      }
    };
    onMounted(hand);
    watch(() => props.chart, hand);
    return () =>
      h('tachyon-chart', {
        ref: element,
        theme: props.theme,
        interactive: props.interactive ? undefined : 'false',
        'onTachyon-ready': () => {
          emit('ready');
        },
        'onTachyon-tooltip': (event: Event) => {
          emit('tooltip', (event as CustomEvent<TooltipData | undefined>).detail);
        },
        'onTachyon-error': (event: Event) => {
          emit('error', String((event as CustomEvent<unknown>).detail));
        },
      });
  },
});
