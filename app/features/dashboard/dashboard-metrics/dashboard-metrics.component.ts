import { Component, OnInit, Input } from '@angular/core';
import { DashboardSection } from './../../../shared/models/dashboard-section.interface';

@Component({
  selector: 'app-dashboard-metrics',
  templateUrl: './dashboard-metrics.component.html',
  styleUrls: ['./dashboard-metrics.component.scss']
})
export class DashboardMetricsComponent implements OnInit {

  @Input() section: DashboardSection;

  constructor() { }

  ngOnInit(): void {
  }

}
