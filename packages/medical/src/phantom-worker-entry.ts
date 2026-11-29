// The module of the phantom worker: builds the head and the chest of MedicalPhantoms away from the page.
import { createHead, createThorax } from './phantoms';

const scope = globalThis as unknown as Worker;

scope.addEventListener('message', (event: MessageEvent<{ head: boolean; thorax: boolean }>) => {
  try {
    const head = event.data.head ? createHead() : new Uint16Array(0);
    const thorax = event.data.thorax ? createThorax() : new Uint16Array(0);
    scope.postMessage({ head, thorax }, [head.buffer, thorax.buffer]);
  } catch (error) {
    scope.postMessage({ error: error instanceof Error ? error.message : String(error) });
  }
});
