import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { Point2D } from '@dataset-visualization/types';
import { VisualizerComponent } from './components/visualizer/visualizer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [VisualizerComponent],
  templateUrl: './app.html',
})
export class App implements OnInit {
  readonly httpClient = inject(HttpClient);

  points: Point2D[] = [];

  ngOnInit(): void {
    this.fetchPoints();
  }

  fetchPoints() {
    this.httpClient.get<Point2D[]>('/api/points').subscribe((res) => {
      this.points = res;
    });
  }
}
