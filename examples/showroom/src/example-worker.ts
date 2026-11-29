// The example worker: computes the data of large examples away from the page and hands back its arrays without a copy.
import { exampleGenerators, type ExampleKind } from './example-data';
import { exampleFiles, type ExampleFileKind } from './example-files';

interface Request {
  readonly id: number;
  readonly kind: ExampleKind;
  readonly sizes: readonly number[];
}

// The buffers of a result: a typed array, or an object of typed arrays.
function buffers(result: unknown): ArrayBuffer[] {
  if (ArrayBuffer.isView(result)) {
    return [result.buffer as ArrayBuffer];
  }
  return Object.values(result as Record<string, unknown>)
    .filter((value) => ArrayBuffer.isView(value))
    .map((value) => value.buffer as ArrayBuffer);
}

interface FileRequest {
  readonly id: number;
  readonly file: ExampleFileKind;
  readonly path: string;
  readonly count: number;
}

// A file written here, with its progress on the way and its end or failure.
function writeFile(request: FileRequest): void {
  exampleFiles[request.file](request.path, request.count, (share) => {
    self.postMessage({ id: request.id, progress: share });
  }).then(
    () => {
      self.postMessage({ id: request.id, result: true });
    },
    (error: unknown) => {
      self.postMessage({
        id: request.id,
        error: error instanceof Error ? error.message : String(error),
        quota: error instanceof DOMException && error.name === 'QuotaExceededError',
      });
    },
  );
}

self.onmessage = (event: MessageEvent<Request | FileRequest>) => {
  if ('file' in event.data) {
    writeFile(event.data);
    return;
  }
  const { id, kind, sizes } = event.data;
  try {
    const generate = exampleGenerators[kind] as (...values: readonly number[]) => unknown;
    const result = generate(...sizes);
    self.postMessage({ id, result }, { transfer: buffers(result) });
  } catch (error) {
    self.postMessage({ id, error: error instanceof Error ? error.message : String(error) });
  }
};
