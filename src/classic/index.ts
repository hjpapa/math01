import type { Drive } from '../game/drive';
import type { Trip } from '../game/trip';
import type { View } from '../world/stage';
import { createStage } from './stage.js';

/** The original stylised theme loops, kept as a light alternative to the surveyed courses. */
export class ClassicStage {
  private stage?: ReturnType<typeof createStage>;
  private high = true;
  busy = false;

  constructor(private container: HTMLElement) {}

  needsBuild(trip: Trip) {
    return !this.stage || !trip.classic;
  }

  async configure(trip: Trip, tier: string) {
    this.high = tier !== 'low';
    if (this.stage) this.stage.configure(trip);
    else this.stage = createStage(this.container, trip as never);
    this.resize();
  }

  resize() {
    this.stage?.resize(this.high);
  }

  draw(drive: Drive, dt: number, view: View) {
    this.stage?.draw(drive, dt, view.intro, 1, view.mode === 'hood', view.look);
  }

  settle() {}
  cut() {}

  dispose() {
    this.stage?.dispose();
    this.stage = undefined;
  }
}
