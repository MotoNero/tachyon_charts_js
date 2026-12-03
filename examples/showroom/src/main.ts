// The showroom: a page for every finished feature, as in the showroom of the .NET version. The pages are in pages.ts;
// this file builds the navigation, shows the chosen page in one <tachyon-chart> and switches theme and language.
import {
  builtInThemes,
  ChartBuilder,
  chartText,
  findBuiltInTheme,
  type ChartLanguage,
  type ThemeDocument,
} from '@tachyon-charts/core';
import { defineTachyonChart, preferredTheme, TachyonChartElement } from '@tachyon-charts/element';
import type { ChartRecording } from '@tachyon-charts/render-canvas';
import logo from '../../../shared/logo/tachyon-charts-lockup-dark-transparent.svg?url';
import icon from '../../../shared/logo/tachyon-charts-avatar-dark-32.png?url';
import { configuratorTemplate } from './configurator-link';
import { pages, type Page, type PageEntry, type PageRun } from './pages';
import { t } from './texts';

const instrumentTheme = findBuiltInTheme('instrument') as ThemeDocument;

// ?render=main draws on the main thread instead of the render worker, to compare both.
TachyonChartElement.renderInWorker = new URLSearchParams(location.search).get('render') !== 'main';
// ?renderer=webgl2 or ?renderer=canvas2d draws with a fallback instead of WebGPU, ?renderer=webgpu only with WebGPU.
const renderer = new URLSearchParams(location.search).get('renderer');
if (renderer === 'webgl2' || renderer === 'webgpu' || renderer === 'canvas2d') {
  TachyonChartElement.renderer = renderer;
}
defineTachyonChart();

const chart = document.querySelector<TachyonChartElement>('#chart');
const navigation = document.querySelector<HTMLElement>('#navigation');
const title = document.querySelector<HTMLElement>('#title');
const hint = document.querySelector<HTMLElement>('#hint');
const themeChoice = document.querySelector<HTMLSelectElement>('#theme');
const languageChoice = document.querySelector<HTMLSelectElement>('#language');
const tip = document.querySelector<HTMLElement>('#tip');
document.querySelector<HTMLImageElement>('#logo')?.setAttribute('src', logo);
document.querySelector<HTMLLinkElement>('#icon')?.setAttribute('href', icon);

// The navigation, grouped as the pages say.
const links = new Map<string, HTMLAnchorElement>();
const headings: [HTMLElement, string][] = [];
let group = '';
for (const page of pages) {
  if (page.group !== group) {
    group = page.group;
    const heading = document.createElement('h2');
    headings.push([heading, group]);
    navigation?.append(heading);
  }
  const link = document.createElement('a');
  link.href = `#${page.id}`;
  links.set(page.id, link);
  navigation?.append(link);
}

// The texts of the page in the language of the charts.
function translate(): void {
  document.documentElement.lang = chartText.language === 'german' ? 'de' : 'en';
  for (const [heading, key] of headings) {
    heading.textContent = t(key);
  }
  for (const page of pages) {
    const link = links.get(page.id);
    if (link) {
      link.textContent = t(page.name);
    }
  }
  for (const label of document.querySelectorAll<HTMLElement>('[data-text]')) {
    label.textContent = t(label.dataset.text ?? '');
  }
  const thread = document.querySelector<HTMLElement>('#thread');
  if (thread && chart?.renderThread) {
    const place = t(chart.renderThread === 'worker' ? 'Drawn in the render worker' : 'Drawn on the main thread');
    // The renderer with the graphics card it runs on, such as WebGPU (nvidia lovelace); a software renderer such as
    // swiftshader means the processor draws.
    thread.textContent = chart.rendererName ? `${place} · ${chart.rendererName}` : place;
    // A long name of the graphics card is cut in the header; the whole of it shows on the pointer.
    thread.title = thread.textContent;
  }
  for (const option of themeChoice?.options ?? []) {
    if (option.dataset.text) {
      option.textContent = t(option.dataset.text);
    }
  }
}

// The theme the chart is shown in: the chosen one, the page's own (Instrument) or light or dark after the system.
function effectiveTheme(): ThemeDocument {
  const chosen = themeChoice?.value ?? '';
  if (chosen === '') {
    return instrumentTheme;
  }
  return (chosen === 'auto' ? undefined : findBuiltInTheme(chosen)) ?? preferredTheme();
}

let running: PageRun | undefined;
// Grows with every page asked for, so that a page whose code arrives late does not replace a later one.
let asked = 0;

// A page whose code comes on demand shows once its module has arrived.
function show(entry: PageEntry): void {
  const ticket = ++asked;
  if (!('load' in entry)) {
    prepareThenShow(entry, ticket);
    return;
  }
  if (title) {
    title.textContent = t(entry.name);
  }
  entry.load().then(
    (page) => {
      if (ticket === asked) {
        prepareThenShow(page, ticket);
      }
    },
    (error: unknown) => {
      if (hint) {
        hint.textContent = error instanceof Error ? error.message : String(error);
      }
    },
  );
}

// A page with large data prepares it away from the page first; meanwhile the chart says so and the showroom stays
// responsive. A page chosen in the meantime wins.
function prepareThenShow(page: Page, ticket: number): void {
  if (!page.prepare || !chart) {
    showPage(page);
    return;
  }
  running?.dispose();
  running = undefined;
  // A page whose data are ready, such as on a second visit, shows at once. One that takes longer shows no chart
  // meanwhile, so that the first frame of the chart is that of the page, and a note says what happens.
  const note = preparingNote();
  const waiting = setTimeout(() => {
    if (ticket === asked) {
      chart.chart = undefined;
      note.textContent = t('Preparing data');
      note.hidden = false;
    }
  }, 100);
  if (title) {
    title.textContent = t(page.name);
  }
  if (hint) {
    hint.textContent = t(page.hint);
  }
  page.prepare().then(
    () => {
      clearTimeout(waiting);
      if (ticket === asked) {
        showPage(page);
      }
    },
    (error: unknown) => {
      clearTimeout(waiting);
      if (ticket === asked) {
        chart.chart = undefined;
        note.textContent = error instanceof Error ? error.message : String(error);
        note.hidden = false;
      }
    },
  );
}

function preparingNote(): HTMLElement {
  let note = document.getElementById('preparing');
  if (!note) {
    note = document.createElement('div');
    note.id = 'preparing';
    note.hidden = true;
    chart?.after(note);
  }
  return note;
}

function showPage(page: Page): void {
  if (!chart) {
    return;
  }
  const builder = new ChartBuilder();
  const note = document.getElementById('preparing');
  if (note) {
    note.hidden = true;
  }
  running?.dispose();
  page.configure(builder, effectiveTheme());
  running = page.start?.();
  chart.chart = builder;
  if (title) {
    title.textContent = t(page.name);
    if (page.choices) {
      title.append(choiceList(page, page.choices));
    }
  }
  // The same chart as a description in the configurator, where its code can be taken.
  const configurator = document.getElementById('open-configurator') as HTMLAnchorElement | null;
  const template = configuratorTemplate(page.id, page.name);
  if (configurator) {
    configurator.hidden = template === undefined;
    configurator.href = `../configurator/index.html#${template ?? ''}`;
  }
  if (hint) {
    const status = [running?.status, page.choices?.note].filter((text) => text !== undefined && text !== '');
    hint.textContent = [t(page.hint), ...status.map((text) => t(text as string))].join(' | ');
  }
  for (const [id, link] of links) {
    if (id === page.id) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  }
  document.title = `${t(page.name)} – Tachyon Charts`;
}

// The list of the data of a page: a choice loads the data, showing the progress, and shows the page anew.
function choiceList(page: Page, choices: NonNullable<Page['choices']>): HTMLSelectElement {
  const list = document.createElement('select');
  list.id = 'data-choice';
  list.setAttribute('aria-label', t('Data'));
  choices.names.forEach((name, index) => {
    list.append(new Option(t(name), String(index), false, index === choices.index));
  });
  list.addEventListener('change', () => {
    const ticket = ++asked;
    const note = preparingNote();
    list.disabled = true;
    note.textContent = t('Preparing data');
    note.hidden = false;
    choices
      .choose(Number(list.value), (text) => {
        note.textContent = text;
      })
      .then(
        () => {
          if (ticket === asked) {
            prepareThenShow(page, ticket);
          }
        },
        (error: unknown) => {
          list.disabled = false;
          list.value = String(choices.index);
          note.textContent = error instanceof Error ? error.message : String(error);
        },
      );
  });
  return list;
}

function route(): void {
  const id = location.hash.slice(1);
  show(pages.find((page) => page.id === id) ?? (pages[0] as PageEntry));
}
window.addEventListener('hashchange', route);

// The theme: the one of the page, light or dark after the system, or a built-in one for every page.
if (themeChoice) {
  const options: [string, string][] = [
    ['', 'Of the page'],
    ['auto', 'Light or dark, as the system'],
    ...builtInThemes.map((theme): [string, string] => [theme.name, theme.name]),
  ];
  for (const [value, label] of options) {
    const option = new Option(label, value);
    if (value === '' || value === 'auto') {
      option.dataset.text = label;
    }
    themeChoice.append(option);
  }
  themeChoice.addEventListener('change', () => {
    if (themeChoice.value === '') {
      chart?.removeAttribute('theme');
    } else {
      chart?.setAttribute('theme', themeChoice.value);
    }
    chart?.surface?.invalidate();
    // The element takes the theme of the page again only with its chart.
    route();
  });
}

// The language of the charts and of the page; the pages are built anew for their titles and names.
languageChoice?.addEventListener('change', () => {
  chartText.language = languageChoice.value as ChartLanguage;
  translate();
  route();
});

translate();
route();
void chart?.ready.then(translate);
// A 3D page draws on the main thread with a device of its own: the label follows each new start.
chart?.addEventListener('tachyon-ready', translate);

// The point under the pointer, as the element reports it.
chart?.addEventListener('tachyon-tooltip', (event) => {
  const data = (
    event as CustomEvent<
      { seriesName?: string; xText: string; yText: string; position: { x: number; y: number } } | undefined
    >
  ).detail;
  if (!tip) {
    return;
  }
  tip.hidden = !data;
  if (data) {
    const bounds = chart.getBoundingClientRect();
    tip.textContent = `${data.seriesName ?? ''}  x ${data.xText}  y ${data.yText}`;
    tip.style.left = `${String(bounds.left + data.position.x + 14)}px`;
    tip.style.top = `${String(bounds.top + data.position.y + 14)}px`;
  }
});

// Export of the chart shown: the file goes to the downloads, named after the page.
function download(content: Blob | string, extension: string, type: string): void {
  const blob = typeof content === 'string' ? new Blob([content], { type }) : content;
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${location.hash.slice(1) || 'chart'}.${extension}`;
  link.click();
  setTimeout(() => {
    URL.revokeObjectURL(link.href);
  }, 1000);
}

// The CSV of the page: the main chart, or, where a page hides it behind charts of its own such as "Many charts", the
// data of all its charts in one file. Charts with the same header share it; another header starts a block of its own.
async function pageCsv(main: TachyonChartElement): Promise<string> {
  const charts = main.hidden
    ? [...document.querySelectorAll<TachyonChartElement>('tachyon-chart')].filter(
        (element) => element !== main && !element.hidden,
      )
    : [main];
  const parts: string[] = [];
  let header: string | undefined;
  for (const element of charts) {
    const csv = await element.exportCsv();
    const end = csv.indexOf('\r\n');
    const first = end < 0 ? csv : csv.slice(0, end);
    if (first === header) {
      parts.push(csv.slice(end + 2));
    } else {
      header = first;
      parts.push(parts.length > 0 ? `\r\n${csv}` : csv);
    }
  }
  return parts.join('');
}

function onExport(id: string, run: (button: HTMLButtonElement) => Promise<void>): void {
  const button = document.querySelector<HTMLButtonElement>(id);
  button?.addEventListener('click', () => {
    button.disabled = true;
    run(button)
      .catch((error: unknown) => {
        // Such as a chart with too many rows for a CSV file: the hint says why nothing came.
        console.error(error);
        if (hint) {
          hint.textContent = error instanceof Error ? error.message : String(error);
        }
      })
      .finally(() => {
        button.disabled = false;
      });
  });
}

if (chart) {
  const size = (): { width: number; height: number } => ({
    width: Math.round(chart.clientWidth),
    height: Math.round(chart.clientHeight),
  });
  onExport('#export-png', async () => {
    download(await chart.exportPng({ ...size(), dpi: 192 }), 'png', 'image/png');
  });
  onExport('#export-svg', async () => {
    download(await chart.exportSvg(size()), 'svg', 'image/svg+xml');
  });
  onExport('#export-csv', async () => {
    download(await pageCsv(chart), 'csv', 'text/csv');
  });
  // The video keeps the shape of the chart: the chosen width, the height that fits, everything drawn sharper by the
  // factor between the video and the chart on the page.
  const videoOptions = (): { width: number; height: number; scale: number; bitRate: number } => {
    const width = Number(document.querySelector<HTMLSelectElement>('#video-size')?.value ?? 1920);
    const shape = size();
    const scale = width / Math.max(shape.width, 1);
    return {
      width,
      height: Math.round((shape.height * scale) / 2) * 2,
      scale,
      bitRate: Number(document.querySelector<HTMLSelectElement>('#video-quality')?.value ?? 12_000_000),
    };
  };
  const progress = document.querySelector<HTMLProgressElement>('#video-progress');
  // A video of the chosen length; a page that streams keeps streaming into it.
  onExport('#export-video', async () => {
    const seconds = Number(document.querySelector<HTMLInputElement>('#video-length')?.value ?? 5);
    if (progress) {
      progress.hidden = false;
      progress.value = 0;
    }
    try {
      const video = await chart.recordVideo({
        ...videoOptions(),
        duration: Math.min(Math.max(seconds, 1), 120),
        onProgress: (share) => {
          if (progress) {
            progress.value = share;
          }
        },
      });
      download(video, 'webm', 'video/webm');
    } finally {
      if (progress) {
        progress.hidden = true;
      }
    }
  });
  // A recording as in the .NET showroom: the red button starts, the chart is used, the button stops and saves.
  const record = document.querySelector<HTMLButtonElement>('#record');
  const recordText = document.querySelector<HTMLElement>('#record-text');
  let recording: ChartRecording | undefined;
  let clock: number | undefined;
  record?.addEventListener('click', () => {
    void (async () => {
      if (!recording) {
        recording = await chart.startRecording(videoOptions());
        record.classList.add('recording');
        const running = recording;
        clock = window.setInterval(() => {
          const total = Math.floor(running.seconds);
          if (recordText) {
            recordText.textContent = `${t('Stop')} ${String(Math.floor(total / 60))}:${String(total % 60).padStart(2, '0')}`;
          }
        }, 250);
        return;
      }
      const stopped = recording;
      recording = undefined;
      window.clearInterval(clock);
      record.classList.remove('recording');
      if (recordText) {
        recordText.textContent = t('Record');
      }
      download(await stopped.stop(), 'webm', 'video/webm');
    })().catch((error: unknown) => {
      console.error(error);
    });
  });
}
