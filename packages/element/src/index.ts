/** Version of the package `@tachyon-charts/element`. */
export const version = '1.1.1';

export { bindChartInput, chartKeyOf, modifiersOf, wheelNotches, type InputBindingOptions } from './input-binding';
export { cssColorToHex, cssThemeProperties, preferredTheme, themeFromCss, watchPreferredTheme } from './css-theme';
export {
  defineTachyonChart,
  rendererKindOf,
  TachyonChartElement,
  type ChartContent,
  type RendererKind,
} from './tachyon-chart';
