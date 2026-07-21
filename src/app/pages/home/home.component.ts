import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SiteDataService } from '../../core/services/site-data.service';
import { Project, SiteSettings, Testimonial } from '../../core/models/models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit, OnDestroy {
  settings?: SiteSettings;
  featuredProjects: Project[] = [];
  testimonials: Testimonial[] = [];

  // תמונות רקע למחזור אוטומטי בקטע ה-Hero - כרגע תמונות דמה בנושא עיצוב פנים,
  // יוחלפו בתמונות אמיתיות מהפרויקטים כשיהיו זמינות
  heroImages: string[] = [
    'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=1920&h=1200&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1764526624453-db32c24eca55?w=1920&h=1200&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1668089677938-b52086753f77?w=1920&h=1200&q=80&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1777106322601-578dc9213ace?w=1920&h=1200&q=80&auto=format&fit=crop',
  ];
  activeHeroImage = 0;
  private heroInterval?: ReturnType<typeof setInterval>;

  formSubmitted = false;
  formSuccess = false;

  contactForm: ReturnType<FormBuilder['group']>;

  constructor(private siteData: SiteDataService, private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.required, Validators.pattern(/^0\d{1,2}-?\d{7}$/)]],
      email: ['', [Validators.required, Validators.email]],
      reason: ['', Validators.required],
      message: [''],
      privacyConsent: [false, Validators.requiredTrue],
    });
  }

  ngOnInit(): void {
    this.siteData.getSiteSettings().subscribe((s) => (this.settings = s));
    this.siteData.getFeaturedProjects().subscribe((p) => (this.featuredProjects = p));
    this.siteData.getTestimonials().subscribe((t) => (this.testimonials = t));

    this.heroInterval = setInterval(() => {
      this.activeHeroImage = (this.activeHeroImage + 1) % this.heroImages.length;
    }, 5000);
  }

  ngOnDestroy(): void {
    if (this.heroInterval) {
      clearInterval(this.heroInterval);
    }
  }

  get f() {
    return this.contactForm.controls;
  }

  onSubmit(): void {
    this.formSubmitted = true;
    if (this.contactForm.invalid) {
      return;
    }
    const value = this.contactForm.getRawValue();
    this.siteData
      .submitContactLead({
        fullName: value.fullName!,
        phone: value.phone!,
        email: value.email!,
        reason: value.reason!,
        message: value.message || '',
        source: 'ContactForm',
      })
      .subscribe(() => {
        this.formSuccess = true;
        this.contactForm.reset();
        this.formSubmitted = false;
      });
  }
}
