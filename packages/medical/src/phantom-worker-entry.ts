// The module of the phantom worker: builds the head or the chest of MedicalPhantoms away from the page.
import { createHead, createThorax } from './phantoms';

const scope = globalThis as unknown as Worker;

scope.addEventListener('message', (event: MessageEvent<{ kind: 'head' | 'thorax' }>) => {
  try {
    const values = event.data.kind === 'head' ? createHead() : createThorax();
    scope.postMessage({ values }, [values.buffer]);
  } catch (error) {
    scope.postMessage({ error: error instanceof Error ? error.message : String(error) });
  }
});
