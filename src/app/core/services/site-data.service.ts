import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import {
  Category,
  ContactLead,
  Project,
  SiteSettings,
  Simulation,
  Testimonial,
} from '../models/models';
import { environment } from '../../../environments/environment';

/**
 * שירות מרכזי לכל הנתונים באתר.
 *
 * מחובר עכשיו ל-Web API האמיתי (ASP.NET Core + SQL Server).
 * כתובת ה-API מגיעה מקובץ הסביבה (environment.ts בפיתוח,
 * environment.prod.ts כשבונים לפרודקשן) - כך שאין צורך לגעת בקוד הזה
 * כשעוברים מהמחשב המקומי לשרת האמיתי.
 */
@Injectable({ providedIn: 'root' })
export class SiteDataService {
  private readonly apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getSiteSettings(): Observable<SiteSettings> {
    return this.http.get<SiteSettings>(`${this.apiUrl}/sitesettings`);
  }

  getCategories(type: 'Project' | 'Simulation'): Observable<Category[]> {
    const params = new HttpParams().set('type', type);
    return this.http.get<Category[]>(`${this.apiUrl}/categories`, { params });
  }

  getFeaturedProjects(): Observable<Project[]> {
    return this.http.get<Project[]>(`${this.apiUrl}/projects/featured`);
  }

  getProjects(categoryId?: number): Observable<Project[]> {
    let params = new HttpParams();
    if (categoryId) {
      params = params.set('categoryId', categoryId);
    }
    return this.http.get<Project[]>(`${this.apiUrl}/projects`, { params });
  }

  getProjectBySlug(slug: string): Observable<Project | undefined> {
    return this.http
      .get<Project>(`${this.apiUrl}/projects/${slug}`)
      .pipe(catchError(() => of(undefined)));
  }

  getSimulations(categoryName?: string): Observable<Simulation[]> {
    let params = new HttpParams();
    if (categoryName) {
      params = params.set('categoryName', categoryName);
    }
    return this.http.get<Simulation[]>(`${this.apiUrl}/simulations`, { params });
  }

  getSimulationBySlug(slug: string): Observable<Simulation | undefined> {
    return this.http
      .get<Simulation>(`${this.apiUrl}/simulations/${slug}`)
      .pipe(catchError(() => of(undefined)));
  }

  getTestimonials(): Observable<Testimonial[]> {
    return this.http.get<Testimonial[]>(`${this.apiUrl}/testimonials`);
  }

  submitContactLead(lead: ContactLead): Observable<{ success: boolean }> {
    return this.http.post<{ success: boolean }>(`${this.apiUrl}/leads`, lead);
  }
}
