// One animation frame loop for all charts of a page, as the render thread of a device in the .NET version: each frame
// it lets every chart draw what changed, and charts of a render worker go to the worker as one batch. A worker that is
// two batches behind skips a frame for all its charts alike, so that no chart starves while others draw. After a
// second without a frame the loop looks only ten times a second, until input or a new frame wakes it again.
// The charts that draw on the main thread share a budget of time per frame: once it is spent, the others draw in the
// next frame, starting where this one stopped. So many charts that draw on the main thread, such as with Canvas 2D when the browser
// has no graphics card for the page, draw less often instead of freezing the page.
import { RemoteRenderDevice, type RenderDevice } from '@tachyon-charts/core';

/** A chart in the loop: it draws when it changed, on its device. */
export interface LoopMember {
  /** Draws a frame when the chart changed; returns whether it drew. */
  draw(): boolean;
  /** The device the chart draws on, once it has one. */
  device(): RenderDevice | undefined;
}

// Frames without a change before the loop slows down, and the pause between looks then.
const idleFrames = 60;
const idlePause = 100;

// The time of a frame the charts may take on the main thread, in milliseconds; the rest stays for input and the page.
const frameBudget = 8;

const members: LoopMember[] = [];
// The member that draws first in the next frame, so that the charts take turns when the budget runs out.
let first = 0;
const held = new Set<RemoteRenderDevice>();
const behind = new Set<RemoteRenderDevice>();
let frame = 0;
let timer: ReturnType<typeof setTimeout> | undefined;
let quietFrames = 0;

function tick(): void {
  frame = 0;
  timer = undefined;
  holdRemoteDevices();
  const drew = drawMembers() || behind.size > 0;
  for (const device of held) {
    device.release();
  }
  held.clear();
  behind.clear();
  quietFrames = drew ? 0 : quietFrames + 1;
  schedule();
}

// Holds the frames of the render workers until all charts have drawn; a worker that is behind skips this frame.
function holdRemoteDevices(): void {
  for (const member of members) {
    const device = member.device();
    if (device instanceof RemoteRenderDevice && !held.has(device) && !behind.has(device)) {
      if (device.pendingBatches > 1) {
        behind.add(device);
      } else {
        device.hold();
        held.add(device);
      }
    }
  }
}

// Draws the charts in turn within the budget of a frame; true when any drew or waits for the next frame.
function drawMembers(): boolean {
  let drew = false;
  const start = performance.now();
  const count = members.length;
  let drewHere = false;
  let skipped = false;
  for (let n = 0; n < count; n++) {
    const index = (first + n) % count;
    const member = members[index] as LoopMember;
    const device = member.device();
    const remote = device instanceof RemoteRenderDevice;
    if (!remote && drewHere && performance.now() - start > frameBudget) {
      // The budget is spent: the charts that draw here draw first in the next frame. Charts of a render worker only
      // hand over their frame, which is quick, and keep drawing.
      if (!skipped) {
        first = index;
        skipped = true;
      }
      drew = true;
      continue;
    }
    if (!(remote && behind.has(device)) && member.draw()) {
      drew = true;
      drewHere ||= !remote;
    }
  }
  return drew;
}

function schedule(): void {
  if (members.length === 0 || frame !== 0 || timer !== undefined) {
    return;
  }
  if (quietFrames < idleFrames) {
    frame = requestAnimationFrame(tick);
  } else {
    timer = setTimeout(tick, idlePause);
  }
}

/** Adds a chart to the loop; the loop runs while it has charts. */
export function joinFrameLoop(member: LoopMember): void {
  if (!members.includes(member)) {
    members.push(member);
  }
  wakeFrameLoop();
}

/** Takes a chart out of the loop. */
export function leaveFrameLoop(member: LoopMember): void {
  const index = members.indexOf(member);
  if (index >= 0) {
    members.splice(index, 1);
    first = index < first ? first - 1 : first;
    first = members.length === 0 ? 0 : first % members.length;
  }
  if (members.length === 0) {
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    frame = 0;
    timer = undefined;
  }
}

/** Draws at the next animation frame again, such as after input or a change the loop cannot see coming. */
export function wakeFrameLoop(): void {
  quietFrames = 0;
  if (timer !== undefined) {
    clearTimeout(timer);
    timer = undefined;
  }
  schedule();
}
