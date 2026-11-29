// The descriptions of the showroom pages of the .NET version, as templates; loaded apart from the app.
import pageList from '../../../shared/configurator/pages.json';

const files = import.meta.glob<string>('../../../shared/configurator/pages/*.chart.json', {
  query: '?raw',
  import: 'default',
  eager: true,
});

// The interactive pages of the .NET showroom keep German names as their keys; the list shows them in English.
const englishNames: Readonly<Record<string, string>> = {
  'Live-Chart (interaktiv)': 'Live chart',
  'Smith (interaktiv)': 'Smith (interactive)',
  'Parallel (interaktiv)': 'Parallel (interactive)',
  'Raster (interaktiv)': 'Raster (interactive)',
  'Oszilloskop (interaktiv)': 'Oscilloscope (interactive)',
  'Spektrum (interaktiv)': 'Spectrum (interactive)',
  'Network (interaktiv)': 'Network (interactive)',
};

/** The pages with their name, id and description text. */
export const pages = pageList.flatMap((entry) => {
  const text = files[`../../../shared/configurator/${entry.file}`];
  const id = entry.file.replace(/^pages\//u, '').replace(/\.chart\.json$/u, '');
  return text === undefined ? [] : [{ name: englishNames[entry.page] ?? entry.page, id, text }];
});
