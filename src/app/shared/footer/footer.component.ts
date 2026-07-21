import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SiteDataService } from '../../core/services/site-data.service';
import { SiteSettings } from '../../core/models/models';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent implements OnInit {
  settings?: SiteSettings;
  currentYear = new Date().getFullYear();

  constructor(private siteData: SiteDataService) {}

  ngOnInit(): void {
    this.siteData.getSiteSettings().subscribe((s) => (this.settings = s));
  }
}
