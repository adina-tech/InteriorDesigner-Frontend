import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SiteDataService } from '../../core/services/site-data.service';
import { Category, Project } from '../../core/models/models';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent implements OnInit {
  allProjects: Project[] = [];
  filteredProjects: Project[] = [];
  categories: Category[] = [];
  activeCategoryId: number | null = null;

  constructor(private siteData: SiteDataService) {}

  ngOnInit(): void {
    this.siteData.getCategories('Project').subscribe((c) => (this.categories = c));
    this.siteData.getProjects().subscribe((p) => {
      this.allProjects = p;
      this.filteredProjects = p;
    });
  }

  filterByCategory(categoryId: number | null): void {
    this.activeCategoryId = categoryId;
    this.filteredProjects = categoryId
      ? this.allProjects.filter((p) => p.categoryId === categoryId)
      : this.allProjects;
  }
}
