// The example files of the showroom, written in the example worker: tens of millions of points for a file take seconds
// of computing, which on the main thread would make the page sluggish while it writes.
import { SeededRandom } from '@tachyon-charts/core';
import {
  ColumnFileWriter,
  opfsFile,
  syncHandleSink,
  writableSink,
  type ByteSink,
  type SyncAccessHandle,
} from '@tachyon-charts/large-data';

// In a worker the file takes the bytes straight, without the queue of a stream: twice as fast for hundreds of MB.
async function fileSink(handle: FileSystemFileHandle): Promise<ByteSink> {
  const sync = handle as unknown as { createSyncAccessHandle?: () => Promise<SyncAccessHandle> };
  return typeof sync.createSyncAccessHandle === 'function' && typeof document === 'undefined'
    ? syncHandleSink(await sync.createSyncAccessHandle())
    : writableSink(await handle.createWritable());
}

/** Writes the points of the example into a column file of the private files, reporting the share done. */
export async function writePointsData(path: string, count: number, progress: (share: number) => void): Promise<void> {
  const handle = await opfsFile(path, true);
  const writer = new ColumnFileWriter(await fileSink(handle), { type: 'float32', columns: 2 });
  const centers = [
    [2, 3, 0.6],
    [6, 7, 1.2],
    [7.5, 2.5, 0.35],
    [4, 5.5, 2.5],
  ] as const;
  let seed = 12_345;
  const uniform = (): number => {
    seed = (Math.imul(seed, 1_664_525) + 1_013_904_223) >>> 0;
    return seed / 4_294_967_296;
  };
  // Normal, by Box and Muller.
  const normal = (): number => Math.sqrt(-2 * Math.log(1 - uniform())) * Math.cos(2 * Math.PI * uniform());
  const chunk = new Float32Array(2 * (1 << 20));
  for (let first = 0; first < count; first += chunk.length / 2) {
    const size = Math.min(chunk.length / 2, count - first);
    for (let i = 0; i < size; i++) {
      const pick = uniform();
      if (pick < 0.15) {
        // A thin ring around the middle.
        const angle = uniform() * Math.PI * 2;
        const radius = 3.6 + normal() * 0.03;
        chunk[i * 2] = 5 + radius * Math.cos(angle);
        chunk[i * 2 + 1] = 5 + radius * Math.sin(angle);
      } else {
        const [x, y, spread] = centers[Math.floor(uniform() * centers.length)] ?? centers[0];
        chunk[i * 2] = x + normal() * spread * 0.5;
        chunk[i * 2 + 1] = y + normal() * spread * 0.5;
      }
    }
    await writer.append(size * 2 === chunk.length ? chunk : chunk.subarray(0, size * 2));
    progress((first + size) / count);
    // Synchronous writes never wait: a pause per part lets the worker answer the requests of other pages meanwhile.
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
  await writer.close();
}

/** Writes the points of the example into a column file of the private files, reporting the share done. */
export async function writeCloudData(path: string, count: number, progress: (share: number) => void): Promise<void> {
  const handle = await opfsFile(path, true);
  const writer = new ColumnFileWriter(await fileSink(handle), { type: 'float32', columns: 3 });
  const chunk = new Float32Array(3 * (1 << 20));
  const part = 1 << 20;
  for (let first = 0; first < count; first += part) {
    const size = Math.min(part, count - first);
    // Hills and ripples over -10 to 10, each part with a random generator of its own.
    const random = new SeededRandom(first / part);
    for (let i = 0; i < size; i++) {
      const a = random.nextDouble() * 2 - 1;
      const b = random.nextDouble() * 2 - 1;
      chunk[i * 3] = a * 10;
      chunk[i * 3 + 1] = b * 10;
      chunk[i * 3 + 2] =
        0.45 * Math.sin(a * 12) * Math.cos(b * 9) + 0.15 * Math.sin((a + b) * 33) + 0.02 * random.nextDouble();
    }
    await writer.append(size * 3 === chunk.length ? chunk : chunk.subarray(0, size * 3));
    progress((first + size) / count);
    // Synchronous writes never wait: a pause per part lets the worker answer the requests of other pages meanwhile.
    await new Promise((resolve) => setTimeout(resolve, 0));
  }
  await writer.close();
}

/** The files the example worker writes, by name. */
export const exampleFiles = {
  points: writePointsData,
  cloud: writeCloudData,
};

/** The name of a file the example worker writes. */
export type ExampleFileKind = keyof typeof exampleFiles;
