import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit,
  OnDestroy,
  input,
  effect,
  EffectRef,
} from '@angular/core';
import { Application, Graphics } from 'pixi.js';
import type { Point2D } from '@dataset-visualization/types';

@Component({
  selector: 'app-visualizer',
  standalone: true,
  templateUrl: './visualizer.component.html',
  styleUrls: ['./visualizer.component.scss'],
})
export class VisualizerComponent implements AfterViewInit, OnDestroy {
  @ViewChild('pixiContainer', { static: true })
  pixiContainer!: ElementRef<HTMLDivElement>;

  points = input<Point2D[]>([]);
  private app: Application | null = null;
  private graphics: Graphics | null = null;
  private cleanup: EffectRef;

  constructor() {
    this.cleanup = effect(() => {
      if (!this.graphics || !this.points().length) {
        return;
      }
      this.drawPoints(this.points());
    });
  }

  async ngAfterViewInit(): Promise<void> {
    this.app = new Application();
    await this.app.init({
      resizeTo: this.pixiContainer.nativeElement,
      background: 0xffffff,
      antialias: true,
    });

    this.pixiContainer.nativeElement.appendChild(this.app.canvas);

    this.graphics = new Graphics();
    this.app.stage.addChild(this.graphics);
  }

  private drawPoints(points: Point2D[]): void {
    if (!this.graphics || !this.app) return;

    const { width, height } = this.app.renderer;
    const cx = width / 2;
    const cy = height / 2;
    const scale = 2.5;

    this.graphics.clear();
    this.graphics.fillStyle = {
      color: 0xff3333,
      alpha: 1,
    };

    for (const { x, y } of points) {
      this.graphics.circle(cx + x * scale, cy + y * scale, 1.5);
    }

    this.graphics.fill();
  }

  ngOnDestroy(): void {
    this.app?.destroy(true);
    this.cleanup?.destroy();
  }
}
