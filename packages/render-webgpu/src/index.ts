/** Version of the package `@tachyon-charts/render-webgpu`. */
export const version = '1.1.1';

export { createWebGpuDevice, WebGpuDevice, type WebGpuDeviceOptions } from './device';
export { canRenderInWorker, createWebGpuWorkerDevice, type WebGpuWorkerDeviceOptions } from './worker-device';
