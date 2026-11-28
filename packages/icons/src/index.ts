// The Material Symbols as signs before the text of labels, as MaterialSymbols of the .NET version: a symbol by its
// name, the font registered with the chart element, which loads it when a chart first draws a symbol.
import { fontSources, type AnnotationSymbol, type TextFont } from '@tachyon-charts/core';
import { codepoints } from './generated/codepoints';

const family = 'Material Symbols Outlined';
let glyphs: Map<string, string> | undefined;

function glyphMap(): Map<string, string> {
  if (!glyphs) {
    glyphs = new Map();
    for (const line of codepoints.split('\n')) {
      const [name, code] = line.split(' ');
      if (name && code && !glyphs.has(name)) {
        glyphs.set(name, String.fromCodePoint(Number.parseInt(code, 16)));
      }
    }
  }
  return glyphs;
}

/** The Material Symbols (Outlined) of Google, under the Apache License 2.0. */
export const MaterialSymbols = {
  /** The name of the font family. */
  family,
  /** The version of the font. */
  version: '2.978',
  /** The font, packed with gzip; the chart element unpacks it. */
  fontUrl: new URL('../fonts/MaterialSymbolsOutlined.ttf.gz', import.meta.url) as string | URL,

  /** The font of the symbols. */
  get font(): TextFont {
    return { family };
  },

  /** The names of all symbols, sorted. */
  get names(): readonly string[] {
    // By UTF-16 code units, as sort() without a comparison.
    return [...glyphMap().keys()].sort((a, b) => Number(a > b) - Number(a < b));
  },

  /** The glyph of a symbol by its name, such as `warning`, or undefined when there is none. */
  glyph(name: string): string | undefined {
    return glyphMap().get(name);
  },

  /**
   * A symbol for the label of an annotation; registers the font with the chart element.
   * @param name - The name, such as `thermostat`.
   * @param size - The size; 0.9 lines of the label when left out.
   * @throws RangeError when there is no symbol of the name.
   */
  symbol(name: string, size?: number): AnnotationSymbol {
    const glyph = glyphMap().get(name);
    if (glyph === undefined) {
      throw new RangeError(`There is no symbol '${name}'.`);
    }
    MaterialSymbols.register();
    return size === undefined ? { glyph, font: { family } } : { glyph, font: { family }, size };
  },

  /** Lets the chart element load the font when a chart first draws a symbol. */
  register(): void {
    fontSources[`${family.toLowerCase()}|`] = String(MaterialSymbols.fontUrl);
  },
};
