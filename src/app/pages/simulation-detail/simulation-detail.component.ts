import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { SiteDataService } from '../../core/services/site-data.service';
import { Simulation } from '../../core/models/models';

@Component({
  selector: 'app-simulation-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './simulation-detail.component.html',
  styleUrl: './simulation-detail.component.scss',
})
export class SimulationDetailComponent implements OnInit {
  simulation?: Simulation;
  notFound = false;
  lightboxImage: string | null = null;

  constructor(private route: ActivatedRoute, private siteData: SiteDataService) {}

  ngOnInit(): void {
    this.route.paramMap
      .pipe(switchMap((params) => this.siteData.getSimulationBySlug(params.get('slug') ?? '')))
      .subscribe((sim) => {
        this.simulation = sim;
        this.notFound = !sim;
        window.scrollTo({ top: 0 });
      });
  }

  openLightbox(url: string): void {
    this.lightboxImage = url;
  }

  closeLightbox(): void {
    this.lightboxImage = null;
  }
}
