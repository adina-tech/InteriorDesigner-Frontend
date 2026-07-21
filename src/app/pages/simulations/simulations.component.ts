import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SiteDataService } from '../../core/services/site-data.service';
import { Simulation } from '../../core/models/models';

@Component({
  selector: 'app-simulations',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './simulations.component.html',
  styleUrl: './simulations.component.scss',
})
export class SimulationsComponent implements OnInit {
  simulations: Simulation[] = [];

  constructor(private siteData: SiteDataService) {}

  ngOnInit(): void {
    this.siteData.getSimulations().subscribe((s) => (this.simulations = s));
  }
}
