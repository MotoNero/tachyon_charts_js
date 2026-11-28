// The code of a chart in TypeScript or JavaScript, as CodeGenerator and CodeText of the .NET version. The configurator
// shows its preview by running exactly this code, so the code and the preview cannot differ.
import type { Rgba8 } from '@tachyon-charts/core';

/** The language of the code. */
export type CodeLanguage = 'typescript' | 'javascript';

// The order of sort() without a comparison, said out loud: by UTF-16 code units, so that capitals come first.
function byCodeUnits(a: string, b: string): number {
  if (a < b) {
    return -1;
  }
  return a > b ? 1 : 0;
}

/** Collects what a piece of code needs and writes values as code. */
export class CodeWriter {
  private readonly imports = new Map<string, Set<string>>();
  private readonly typeImports = new Map<string, Set<string>>();
  private readonly helpers = new Map<string, string>();
  private live = false;
  private waits = false;

  /** @param language - The language of the code. */
  constructor(
    /** The language of the code. */
    readonly language: CodeLanguage,
  ) {}

  /** Imports a name from a package and returns it. */
  use(name: string, from = '@tachyon-charts/core'): string {
    let names = this.imports.get(from);
    if (!names) {
      names = new Set();
      this.imports.set(from, names);
    }
    names.add(name);
    return name;
  }

  /** Imports a type from a package for TypeScript and returns it. */
  useType(name: string, from = '@tachyon-charts/core'): string {
    if (this.language === 'typescript') {
      let names = this.typeImports.get(from);
      if (!names) {
        names = new Set();
        this.typeImports.set(from, names);
      }
      names.add(name);
    }
    return name;
  }

  /** Adds a function of the code once, by its name. */
  helper(name: string, code: string): string {
    this.helpers.set(name, code);
    return name;
  }

  /** An expression with a type for TypeScript, as it is for JavaScript. */
  as(expression: string, type: string): string {
    return this.language === 'typescript' ? `(${expression} as ${type})` : expression;
  }

  /**
   * The name of the list that collects the functions that stop what keeps running, such as live data; using it makes
   * `describeChart` take the list.
   */
  running(): string {
    this.live = true;
    return 'running';
  }

  /** Whether the code starts something that keeps running. */
  get isLive(): boolean {
    return this.live;
  }

  /** Marks the code as awaiting data, such as a file; `describeChart` then is `async`. */
  awaits(): void {
    this.waits = true;
  }

  /** Whether the code awaits data. */
  get isAsync(): boolean {
    return this.waits;
  }

  /** A parameter with its type for TypeScript, such as `count: number`; the name alone for JavaScript. */
  parameter(name: string, annotation: string): string {
    return `${name}${this.type(annotation)}`;
  }

  /** A type annotation for TypeScript, nothing for JavaScript. */
  type(annotation: string): string {
    return this.language === 'typescript' ? `: ${annotation}` : '';
  }

  /** The imports of the code. */
  importLines(): string[] {
    const sources = [...new Set([...this.imports.keys(), ...this.typeImports.keys()])].sort(byCodeUnits);
    return sources.map((source) => {
      const names = [...(this.imports.get(source) ?? [])].sort(byCodeUnits);
      const types = [...(this.typeImports.get(source) ?? [])].filter((name) => !names.includes(name)).sort(byCodeUnits);
      const all = [...names, ...types.map((name) => `type ${name}`)];
      return `import { ${all.join(', ')} } from '${source}';`;
    });
  }

  /** The names imported, by package, for running the code without a bundler. */
  importedNames(): ReadonlyMap<string, ReadonlySet<string>> {
    return this.imports;
  }

  /** The helper functions of the code. */
  helperCode(): string[] {
    return [...this.helpers.values()];
  }
}

/** A text as code. */
export function str(text: string): string {
  const escaped = text
    .replaceAll('\\', String.raw`\\`)
    .replaceAll("'", String.raw`\'`)
    .replaceAll('\n', String.raw`\n`);
  return `'${escaped}'`;
}

/** A number as code, written the shortest way that reads back exactly. */
export function num(value: number): string {
  if (Number.isNaN(value)) {
    return 'Number.NaN';
  }
  if (!Number.isFinite(value)) {
    return value > 0 ? 'Number.POSITIVE_INFINITY' : 'Number.NEGATIVE_INFINITY';
  }
  return String(value);
}

/** A color as code. */
export function rgba(color: Rgba8): string {
  return `{ r: ${String(color.r)}, g: ${String(color.g)}, b: ${String(color.b)}, a: ${String(color.a)} }`;
}

/** A name of a variable from a free text. */
export function identifier(text: string): string {
  const words = text
    .replace(/[^A-Za-z0-9]+/gu, ' ')
    .trim()
    .split(' ')
    .filter((word) => word.length > 0);
  const name = words
    .map((word, i) => (i === 0 ? word.charAt(0).toLowerCase() : word.charAt(0).toUpperCase()) + word.slice(1))
    .join('');
  return /^[A-Za-z_]/u.test(name) ? name : `data${name}`;
}

/** Lines, each with the given indent in front. */
export function indentLines(lines: readonly string[], indent: string): string {
  return lines.map((line) => indent + line).join('\n');
}

/** A part of code with its lead, such as `, 4`, when there is a part; nothing when there is none. */
export function optionalPart(lead: string, part: string | undefined): string {
  return part === undefined || part.length === 0 ? '' : lead + part;
}
