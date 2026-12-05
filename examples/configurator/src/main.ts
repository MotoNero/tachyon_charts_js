// The configurator as a web app: a description of a chart is edited on the right, the chart shows in the middle and
// its code below it. The preview runs exactly the code shown, so what is copied draws the same chart.
import {
  ChartCatalog,
  ChartSpecProblem,
  applyChartSpecs,
  chartCode,
  coreModule,
  medicalModule,
  threeDModule,
  geoModule,
  largeModule,
  newChartSpec,
  readChartSpec,
  writeChartSpec,
  type ChartSpec,
  type CodeLanguage,
  type ParameterInfo,
  type SeriesSpec,
  type SpecValues,
} from '@tachyon-charts/configurator';
import { ChartBuilder } from '@tachyon-charts/core';
import { defineTachyonChart, type TachyonChartElement } from '@tachyon-charts/element';
import logo from '../../../shared/logo/tachyon-charts-lockup-dark-transparent.svg?url';
import icon from '../../../shared/logo/tachyon-charts-avatar-dark-32.png?url';

defineTachyonChart();

const catalog = new ChartCatalog([coreModule, medicalModule, threeDModule, geoModule, largeModule]);
const themes = ['TachyonDark', 'TachyonLight', 'Instrument', 'Paper', 'Signal', 'Neon', 'HighContrast'];

const element = (id: string): HTMLElement => {
  const found = document.getElementById(id);
  if (!found) {
    throw new Error(`The page lacks #${id}.`);
  }
  return found;
};
const chart = element('chart') as TachyonChartElement;
const editor = element('editor');
const viewGrid = element('views');
const codeView = element('code');
const problemView = element('problem');
const loadingView = element('loading');
const loadingText = element('loading-text');
const language = element('language') as HTMLSelectElement;
(element('logo') as HTMLImageElement).src = logo;
(element('icon') as HTMLLinkElement).href = icon;

interface Template {
  readonly name: string;
  readonly id: string;
  readonly spec: ChartSpec;
  readonly ready: boolean;
}

let templates: Template[] = [];

let spec: ChartSpec = newChartSpec();
let code = '';
const running: (() => void)[] = [];

function make<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Partial<HTMLElementTagNameMap[K]> = {},
  ...children: (Node | string)[]
): HTMLElementTagNameMap[K] {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function row(label: string, input: HTMLElement, title?: string): HTMLLabelElement {
  const node = make('label', { className: 'row' }, make('span', { textContent: label }), input);
  if (title !== undefined) {
    node.title = title;
  }
  return node;
}

function select(
  choices: readonly string[],
  value: string,
  change: (value: string) => void,
  names?: readonly string[],
): HTMLSelectElement {
  const node = make('select');
  choices.forEach((choice, i) => {
    node.append(make('option', { value: choice, textContent: names?.[i] ?? choice }));
  });
  node.value = value;
  node.addEventListener('change', () => {
    change(node.value);
  });
  return node;
}

function parameterEditor(info: ParameterInfo, values: SpecValues): HTMLElement {
  const current = values[info.name] ?? info.default;
  const set = (value: number | boolean | string): void => {
    values[info.name] = value;
    refresh();
  };
  switch (info.kind) {
    case 'flag': {
      const input = make('input', { type: 'checkbox', checked: current === true });
      input.addEventListener('change', () => {
        set(input.checked);
      });
      return row(info.label, input, info.description);
    }
    case 'choice':
      return row(info.label, select(info.choices ?? [], String(current), set), info.description);
    case 'number':
    case 'integer': {
      const input = make('input', {
        type: 'number',
        value: String(current),
        step: info.kind === 'integer' ? '1' : 'any',
      });
      if (info.minimum !== undefined) {
        input.min = String(info.minimum);
      }
      if (info.maximum !== undefined) {
        input.max = String(info.maximum);
      }
      input.addEventListener('change', () => {
        const value = Number(input.value);
        if (Number.isFinite(value)) {
          set(value);
        }
      });
      return row(info.label, input, info.description);
    }
    default: {
      const input = make('input', {
        type: 'text',
        value: String(current),
        placeholder: info.kind === 'color' ? '#RRGGBB' : '',
      });
      input.addEventListener('change', () => {
        set(input.value.trim());
      });
      return row(info.label, input, info.description);
    }
  }
}

function newSeries(typeId: string): SeriesSpec {
  const type = catalog.findType(typeId);
  const sample = catalog.findSample(type?.defaultSample ?? '');
  return {
    type: typeId,
    name: type?.name ?? typeId,
    parameters: {},
    data: { kind: 'sample', sample: sample?.id ?? '', count: sample?.defaultCount ?? 100, options: {} },
  };
}

function seriesEditor(series: SeriesSpec, index: number): HTMLElement {
  const box = make('div', { className: 'series' });
  const remove = make('button', { textContent: 'Remove', title: 'Remove the series' });
  remove.addEventListener('click', () => {
    spec.series.splice(index, 1);
    showEditor();
    refresh();
  });
  box.append(
    make('div', { className: 'head' }, make('strong', { textContent: `Series ${String(index + 1)}` }), remove),
  );
  const types = catalog.types;
  box.append(
    row(
      'Type',
      select(
        types.map((type) => type.id),
        series.type,
        (value) => {
          spec.series[index] = { ...newSeries(value), name: series.name };
          const first = spec.xAxes[0];
          if (catalog.findType(value)?.usesTime === true && first) {
            first.kind = 'dateTime';
          }
          showEditor();
          refresh();
        },
        types.map((type) => type.name),
      ),
    ),
  );
  const name = make('input', { type: 'text', value: series.name });
  name.addEventListener('change', () => {
    series.name = name.value;
    refresh();
  });
  box.append(row('Name', name));
  const type = catalog.findType(series.type);
  const samples = catalog.samples.filter((sample) => sample.shape === type?.shape);
  box.append(
    row(
      'Data',
      select(
        samples.map((sample) => sample.id),
        series.data.sample,
        (value) => {
          series.data.sample = value;
          series.data.count = catalog.findSample(value)?.defaultCount ?? series.data.count;
          showEditor();
          refresh();
        },
        samples.map((sample) => sample.name),
      ),
    ),
  );
  if (catalog.findSample(series.data.sample)?.hasCount !== false) {
    box.append(
      parameterEditor(
        { name: 'count', label: 'Values', kind: 'integer', default: series.data.count, minimum: 2 },
        {
          get count(): number {
            return series.data.count;
          },
          set count(value: number) {
            series.data.count = Math.max(2, Math.round(value));
          },
        },
      ),
    );
  }
  for (const parameter of type?.parameters ?? []) {
    box.append(parameterEditor(parameter, series.parameters));
  }
  return box;
}

function showEditor(): void {
  editor.replaceChildren();
  editor.append(make('h2', { textContent: 'Chart' }));
  const title = make('input', { type: 'text', value: spec.title });
  title.addEventListener('change', () => {
    spec.title = title.value;
    refresh();
  });
  editor.append(row('Title', title));
  editor.append(
    row(
      'Theme',
      select(
        ['', ...themes],
        spec.theme ?? '',
        (value) => {
          spec.theme = value.length > 0 ? value : undefined;
          refresh();
        },
        ['Of the page', ...themes],
      ),
    ),
  );
  editor.append(make('h2', { textContent: 'Series' }));
  spec.series.forEach((series, index) => {
    editor.append(seriesEditor(series, index));
  });
  const add = make('button', { textContent: 'Add a series' });
  add.addEventListener('click', () => {
    spec.series.push(newSeries('line'));
    showEditor();
    refresh();
  });
  editor.append(add);
  editor.append(make('h2', { textContent: 'Interactions' }));
  for (const info of catalog.modifiers) {
    const at = spec.modifiers.findIndex((modifier) => modifier.type === info.id);
    const input = make('input', { type: 'checkbox', checked: at >= 0 });
    input.dataset.modifier = info.id;
    input.addEventListener('change', () => {
      // In a group an interaction is switched for every chart of it, so that it works in all of them, as zoom and
      // crosshair do.
      for (const each of linkedCharts(spec)) {
        each.modifiers = each.modifiers.filter((modifier) => modifier.type !== info.id);
        if (input.checked) {
          each.modifiers.push({ type: info.id, parameters: {} });
        }
      }
      showEditor();
      refresh();
    });
    editor.append(row(info.name, input));
    const chosen = spec.modifiers[at];
    if (chosen) {
      for (const parameter of info.parameters) {
        editor.append(parameterEditor(parameter, chosen.parameters));
      }
    }
  }
  const legend = make('input', { type: 'checkbox', checked: spec.legend !== undefined });
  legend.addEventListener('change', () => {
    spec.legend = legend.checked ? { title: '', placement: 'TopRight', series: '' } : undefined;
    refresh();
  });
  editor.append(make('h2', { textContent: 'Legend' }), row('Show a legend', legend));
}

let shown = 0;

// What takes longer than a moment shows a spinner over the chart: the packages of a module, the data, the first frame.
let loadingTimer: number | undefined;

function showLoading(text: string): void {
  loadingText.textContent = text;
  if (loadingView.hidden && loadingTimer === undefined) {
    loadingTimer = window.setTimeout(() => {
      loadingTimer = undefined;
      loadingView.hidden = false;
    }, 150);
  }
}

function hideLoading(): void {
  window.clearTimeout(loadingTimer);
  loadingTimer = undefined;
  loadingView.hidden = true;
}

// Resolves once every chart has drawn, or after a minute, so that a chart that never draws cannot keep the spinner.
function firstFrames(charts: readonly TachyonChartElement[], before: number): Promise<void> {
  const end = performance.now() + 60_000;
  return new Promise((resolve) => {
    const check = (): void => {
      if (charts.every((each) => each.frameCount > before) || performance.now() > end) {
        resolve();
      } else {
        requestAnimationFrame(check);
      }
    };
    check();
  });
}

function refresh(): void {
  const ticket = ++shown;
  showLoading('Loading the packages…');
  catalog.load(spec).then(
    () => {
      if (ticket === shown) {
        void show(ticket);
      }
    },
    (error: unknown) => {
      hideLoading();
      problemView.textContent = error instanceof Error ? error.message : String(error);
    },
  );
}

// The chart and its code, once the packages of its modules have arrived; data from a file arrive later still, and a
// newer description wins over an older one that is still loading.
async function show(ticket: number): Promise<void> {
  try {
    code = chartCode(spec, catalog, language.value as CodeLanguage);
    codeView.textContent = code;
    problemView.textContent = '';
    // Live data of the chart before stop; those of the new one start.
    for (const stop of running.splice(0)) {
      stop();
    }
    const loading: (() => void)[] = [];
    showLoading('Preparing the data…');
    const described = await applyChartSpecs(spec, catalog, loading, new ChartBuilder());
    if (ticket !== shown) {
      for (const stop of loading) {
        stop();
      }
      return;
    }
    running.push(...loading);
    const [first] = described.charts;
    const framesBefore = chart.frameCount;
    if (described.charts.length === 1 && first) {
      chart.hidden = false;
      viewGrid.hidden = true;
      viewGrid.replaceChildren();
      chart.chart = first;
    } else {
      // Linked charts stand in a grid of their own; the single chart rests meanwhile.
      chart.hidden = true;
      viewGrid.hidden = false;
      viewGrid.style.gridTemplateColumns = `repeat(${String(described.columns)}, minmax(0, 1fr))`;
      viewGrid.replaceChildren(
        ...described.charts.map((builder) => {
          const view = document.createElement('tachyon-chart');
          view.chart = builder;
          return view;
        }),
      );
    }
    showLoading('Drawing…');
    await (viewGrid.hidden
      ? firstFrames([chart], framesBefore)
      : firstFrames([...viewGrid.children] as TachyonChartElement[], 0));
    if (ticket === shown) {
      hideLoading();
    }
  } catch (error: unknown) {
    hideLoading();
    problemView.textContent = problemText(error);
  }
}

function linkedCharts(edited: ChartSpec): ChartSpec[] {
  const group = edited.group;
  return group ? [edited, ...edited.charts.filter((each) => each.group === group)] : [edited];
}

function open(next: ChartSpec, id?: string): void {
  spec = next;
  for (const link of document.querySelectorAll('nav a')) {
    if (link.getAttribute('href') === `#${id ?? ''}`) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  }
  showEditor();
  refresh();
}

function showTemplates(): void {
  const nav = element('templates');
  nav.append(make('h2', { textContent: 'Templates' }));
  for (const template of templates.filter((item) => item.ready)) {
    nav.append(make('a', { href: `#${template.id}`, textContent: template.name }));
  }
  nav.append(make('h2', { textContent: 'In a later version' }));
  for (const template of templates.filter((item) => !item.ready)) {
    nav.append(
      make('a', {
        className: 'later',
        textContent: template.name,
        title: 'Not yet in the configurator for JavaScript.',
      }),
    );
  }
}

function openFromHash(): void {
  const id = location.hash.slice(1);
  const template = templates.find((item) => item.ready && item.id === id) ?? templates.find((item) => item.ready);
  if (template) {
    open(structuredClone(template.spec), template.id);
  }
}

element('new').addEventListener('click', () => {
  const next = newChartSpec();
  next.series.push(newSeries('line'));
  next.modifiers.push({ type: 'zoompan', parameters: {} });
  history.replaceState(null, '', location.pathname + location.search);
  open(next);
});
const fileInput = element('file') as HTMLInputElement;
element('open').addEventListener('click', () => {
  fileInput.click();
});
fileInput.addEventListener('change', () => {
  const file = fileInput.files?.[0];
  if (!file) {
    return;
  }
  file.text().then(
    (text) => {
      open(readChartSpec(text));
    },
    (error: unknown) => {
      problemView.textContent = error instanceof Error ? error.message : String(error);
    },
  );
  fileInput.value = '';
});
element('save').addEventListener('click', () => {
  const link = make('a', {
    href: URL.createObjectURL(new Blob([writeChartSpec(spec)], { type: 'application/json' })),
    download: `${spec.title.length > 0 ? spec.title.replace(/\W+/gu, '-').toLowerCase() : 'chart'}.chart.json`,
  });
  link.click();
  URL.revokeObjectURL(link.href);
});
element('copy').addEventListener('click', () => {
  void navigator.clipboard.writeText(code);
});
language.addEventListener('change', refresh);
window.addEventListener('hashchange', openFromHash);

const { pages } = await import('./templates');
templates = pages.map(({ name, id, text }) => {
  const spec = readChartSpec(text);
  const ready = catalog.check(spec).length === 0 && spec.charts.every((each) => catalog.check(each).length === 0);
  return { name, id, spec, ready };
});
showTemplates();
openFromHash();

// What went wrong, in words: the problems of a description, or the message of an error.
function problemText(error: unknown): string {
  if (error instanceof ChartSpecProblem) {
    return error.problems.join(' ');
  }
  return error instanceof Error ? error.message : String(error);
}
