import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { SiteDataService } from '../../core/services/site-data.service';
import { Project } from '../../core/models/models';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss',
})
export class ProjectDetailComponent implements OnInit {
  project?: Project;
  notFound = false;
  lightboxImage: string | null = null;

  constructor(private route: ActivatedRoute, private siteData: SiteDataService) {}

  ngOnInit(): void {
    this.route.paramMap
      .pipe(switchMap((params) => this.siteData.getProjectBySlug(params.get('slug') ?? '')))
      .subscribe((project) => {
        this.project = project;
        this.notFound = !project;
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
