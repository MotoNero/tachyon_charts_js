// Real CT and MRI volumes of public archives, as MedicalSampleDataset of the .NET version: downloaded only when an
// application asks, checked against a SHA-256 checksum and kept in the storage of the browser (the origin private file
// system), so that a second visit reads them from there. Without that storage, as in Node.js, they stay in memory.
import { DicomReader, DicomSeriesReader } from './dicom';
import { sampleDatasetEntries, type SampleDatasetEntry } from './generated/sample-datasets';
import type { MedicalVolume } from './medical-image';
import { NiftiImageReader } from './nifti';

/** How far a download is. */
export interface MedicalDownloadProgress {
  /** The bytes received. */
  readonly bytes: number;
  /** The share from 0 to 1, when the server names the size. */
  readonly share: number | undefined;
}

/** What a download of a {@link MedicalSampleDataset} listens to. */
export interface MedicalDownloadOptions {
  /** Receives how far the download is. */
  readonly onProgress?: (progress: MedicalDownloadProgress) => void;
  /** Stops the download. */
  readonly signal?: AbortSignal;
}

// The folder of the storage the datasets land in, one folder each.
const storageFolder = 'tachyon-sample-data';
const checksumFile = '.sha256';

// The files of datasets kept in memory where the browser offers no storage, and of those read in this page.
const memory = new Map<string, Map<string, Uint8Array>>();

/**
 * A real dataset to show beside the synthetic phantoms: a chest CT from The Cancer Imaging Archive or a head MRI from
 * OpenNeuro. Show {@link MedicalSampleDataset.license}, {@link MedicalSampleDataset.citation} and, where given,
 * {@link MedicalSampleDataset.termsUri} to the user before the download,
 * as the licenses ask for attribution.
 */
export class MedicalSampleDataset {
  /** The chest CT LIDC-IDRI-0001 of The Cancer Imaging Archive, a DICOM series of about 35 MB (CC BY 3.0). */
  static readonly thoraxCt = new MedicalSampleDataset(sampleDatasetEntries.ThoraxCt as SampleDatasetEntry);
  /** The head MRI T1 of subject 01 of OpenNeuro ds000001, a NIfTI file of about 6 MB (CC0). */
  static readonly headMri = new MedicalSampleDataset(sampleDatasetEntries.HeadMri as SampleDatasetEntry);
  /** All sample datasets. */
  static readonly all: readonly MedicalSampleDataset[] = [MedicalSampleDataset.thoraxCt, MedicalSampleDataset.headMri];

  /** The name. */
  readonly name: string;
  /** The license, such as CC BY 3.0. */
  readonly license: string;
  /** The text of the license. */
  readonly licenseUri: string;
  /** How to cite the dataset. */
  readonly citation: string;
  /** The page of the dataset. */
  readonly sourceUri: string;
  /** Rules of the archive beyond the license, if any. */
  readonly termsUri: string | undefined;
  /** Where the dataset is downloaded from. */
  readonly downloadUri: string;
  /** The SHA-256 checksum; of a ZIP archive over the names and contents of its files in order of their names. */
  readonly sha256: string;
  /** The size of the download in bytes. */
  readonly size: number;
  private readonly folder: string;
  private readonly isZip: boolean;

  private constructor(entry: SampleDatasetEntry) {
    this.name = entry.name;
    this.license = entry.license;
    this.licenseUri = entry.licenseUri;
    this.citation = entry.citation;
    this.sourceUri = entry.sourceUri;
    this.termsUri = entry.termsUri ?? undefined;
    this.downloadUri = entry.downloadUri;
    this.sha256 = entry.sha256;
    this.size = entry.size;
    this.folder = entry.folderName;
    this.isZip = entry.isZip;
  }

  /** Whether the dataset is there, checked, without a download. */
  async isDownloaded(): Promise<boolean> {
    return (await this.stored()) !== undefined;
  }

  /**
   * Downloads the dataset when it is not there yet, checks it and keeps it.
   * @throws Error when the server cannot be reached or the download does not match its checksum.
   */
  async download(options: MedicalDownloadOptions = {}): Promise<void> {
    if ((await this.stored()) !== undefined) {
      return;
    }
    const bytes = await this.fetchAll(options);
    const files = this.isZip ? await unzip(bytes) : new Map([[fileName(this.downloadUri), bytes]]);
    const checksum = this.isZip ? await zipChecksum(files) : await hex(bytes);
    if (checksum !== this.sha256) {
      throw new Error(
        `The download of ${this.name} does not match its checksum: ${checksum} instead of ${this.sha256}.`,
      );
    }
    memory.set(this.folder, files);
    await keep(this.folder, files, this.sha256);
  }

  /**
   * Downloads the dataset when needed and reads it.
   * @throws Error when the download fails or the files cannot be read.
   */
  async load(options: MedicalDownloadOptions = {}): Promise<MedicalVolume> {
    await this.download(options);
    const files = (await this.stored()) as Map<string, Uint8Array>;
    if (this.isZip) {
      const images = [...files.entries()]
        .filter(([name]) => name.toLowerCase().endsWith('.dcm'))
        .map(([, bytes]) => DicomReader.read(bytes));
      return DicomSeriesReader.build(images);
    }
    return NiftiImageReader.read(files.get(fileName(this.downloadUri)) as Uint8Array);
  }

  /** The name. */
  toString(): string {
    return this.name;
  }

  // The files of the dataset, from memory or from the storage of the browser, when checked before.
  private async stored(): Promise<Map<string, Uint8Array> | undefined> {
    const held = memory.get(this.folder);
    if (held) {
      return held;
    }
    const files = await restore(this.folder, this.sha256);
    if (files) {
      memory.set(this.folder, files);
    }
    return files;
  }

  private async fetchAll(options: MedicalDownloadOptions): Promise<Uint8Array> {
    const response = await fetch(this.downloadUri, { signal: options.signal ?? null });
    if (!response.ok || !response.body) {
      throw new Error(`The server of ${this.name} answered ${String(response.status)} ${response.statusText}.`);
    }
    const header = Number(response.headers.get('content-length'));
    const total = Number.isFinite(header) && header > 0 ? header : undefined;
    const reader = response.body.getReader();
    const parts: Uint8Array[] = [];
    let received = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) {
        break;
      }
      parts.push(value);
      received += value.length;
      options.onProgress?.({ bytes: received, share: total === undefined ? undefined : Math.min(1, received / total) });
    }
    const bytes = new Uint8Array(received);
    let at = 0;
    for (const part of parts) {
      bytes.set(part, at);
      at += part.length;
    }
    return bytes;
  }
}

function fileName(uri: string): string {
  return new URL(uri).pathname.split('/').pop() ?? 'data';
}

async function hex(bytes: Uint8Array): Promise<string> {
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes as Uint8Array<ArrayBuffer>));
  return Array.from(digest, (byte) => byte.toString(16).padStart(2, '0')).join('');
}

// The checksum of an archive covers its entries, not the packing: name and content of each file in order of the names.
async function zipChecksum(files: Map<string, Uint8Array>): Promise<string> {
  const names = [...files.keys()].sort((a, b) => (a < b ? -1 : Number(a > b)));
  const encoder = new TextEncoder();
  const pieces = names.flatMap((name) => [encoder.encode(name), files.get(name) as Uint8Array]);
  const all = new Uint8Array(pieces.reduce((sum, piece) => sum + piece.length, 0));
  let at = 0;
  for (const piece of pieces) {
    all.set(piece, at);
    at += piece.length;
  }
  return hex(all);
}

/**
 * @internal The plain files of a ZIP archive by their full names; folders are left out. Stored and deflated entries are
 * read, as archives of DICOM series hold.
 */
export async function unzip(bytes: Uint8Array): Promise<Map<string, Uint8Array>> {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let end = -1;
  for (let at = bytes.length - 22; at >= Math.max(0, bytes.length - 65_557); at--) {
    if (view.getUint32(at, true) === 0x06054b50) {
      end = at;
      break;
    }
  }
  if (end < 0) {
    throw new Error('The download is no ZIP archive.');
  }
  const count = view.getUint16(end + 10, true);
  let at = view.getUint32(end + 16, true);
  const decoder = new TextDecoder();
  const files = new Map<string, Uint8Array>();
  for (let i = 0; i < count; i++) {
    if (view.getUint32(at, true) !== 0x02014b50) {
      throw new Error('The directory of the ZIP archive is damaged.');
    }
    const method = view.getUint16(at + 10, true);
    const packed = view.getUint32(at + 20, true);
    const nameLength = view.getUint16(at + 28, true);
    const extraLength = view.getUint16(at + 30, true);
    const commentLength = view.getUint16(at + 32, true);
    const local = view.getUint32(at + 42, true);
    const name = decoder.decode(bytes.subarray(at + 46, at + 46 + nameLength));
    at += 46 + nameLength + extraLength + commentLength;
    if (name.endsWith('/')) {
      continue;
    }
    const start = local + 30 + view.getUint16(local + 26, true) + view.getUint16(local + 28, true);
    const data = bytes.subarray(start, start + packed);
    if (method === 0) {
      files.set(name, data.slice());
    } else if (method === 8) {
      const stream = new Blob([data.slice()]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      files.set(name, new Uint8Array(await new Response(stream).arrayBuffer()));
    } else {
      throw new Error(`The ZIP archive packs ${name} in a way that is not read (method ${String(method)}).`);
    }
  }
  return files;
}

// The folder of the datasets in the storage of the browser, if it offers one.
async function storage(create: boolean): Promise<FileSystemDirectoryHandle | undefined> {
  try {
    // Node.js has a navigator without storage.
    if (typeof navigator === 'undefined' || !('storage' in navigator)) {
      return undefined;
    }
    const root = await navigator.storage.getDirectory();
    return await root.getDirectoryHandle(storageFolder, { create });
  } catch {
    return undefined;
  }
}

// Keeps the files of a dataset; the checksum comes last, so that a folder without it counts as not there.
async function keep(folder: string, files: Map<string, Uint8Array>, sha256: string): Promise<void> {
  const root = await storage(true);
  if (!root) {
    return;
  }
  try {
    await root.removeEntry(folder, { recursive: true }).catch(() => undefined);
    const target = await root.getDirectoryHandle(folder, { create: true });
    const write = async (name: string, content: Uint8Array | string): Promise<void> => {
      const writable = await (await target.getFileHandle(name, { create: true })).createWritable();
      await writable.write(content as Uint8Array<ArrayBuffer> | string);
      await writable.close();
    };
    for (const [name, bytes] of files) {
      await write(flatName(name), bytes);
    }
    await write(checksumFile, sha256);
  } catch {
    // A full storage only means that the next visit downloads again.
  }
}

// The files of a dataset kept before with the expected checksum.
async function restore(folder: string, sha256: string): Promise<Map<string, Uint8Array> | undefined> {
  const root = await storage(false);
  if (!root) {
    return undefined;
  }
  try {
    const source = await root.getDirectoryHandle(folder);
    const mark = await (await source.getFileHandle(checksumFile)).getFile();
    if ((await mark.text()) !== sha256) {
      return undefined;
    }
    const files = new Map<string, Uint8Array>();
    for await (const [name, handle] of source as unknown as AsyncIterable<[string, FileSystemHandle]>) {
      if (name !== checksumFile && handle.kind === 'file') {
        files.set(name, new Uint8Array(await (await (handle as FileSystemFileHandle).getFile()).arrayBuffer()));
      }
    }
    return files;
  } catch {
    return undefined;
  }
}

// Files of an archive land flat, by the last part of their names, as in the .NET version.
function flatName(name: string): string {
  return name.split('/').pop() ?? name;
}
