import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SiteDataService } from '../../core/services/site-data.service';

@Component({
  selector: 'app-whatsapp-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './whatsapp-button.component.html',
  styleUrl: './whatsapp-button.component.scss',
})
export class WhatsappButtonComponent implements OnInit {
  whatsappUrl = '';

  constructor(private siteData: SiteDataService) {}

  ngOnInit(): void {
    this.siteData.getSiteSettings().subscribe((s) => {
      this.whatsappUrl = `https://wa.me/${s.whatsapp}`;
    });
  }
}
