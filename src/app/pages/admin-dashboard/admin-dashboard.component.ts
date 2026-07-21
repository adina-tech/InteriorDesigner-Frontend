import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../../core/services/auth.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss',
})
export class AdminDashboardComponent implements OnInit {
  protectedCheckResult = '';

  constructor(public auth: AuthService, private router: Router, private http: HttpClient) {}

  ngOnInit(): void {
    // קריאה למקטע מוגן (api/auth/me) - כדי שנוכל להוכיח בעצמנו שההגנה פועלת
    this.http.get<{ userName: string; email: string }>(`${environment.apiUrl}/auth/me`).subscribe({
      next: (res) => (this.protectedCheckResult = `מחוברת בהצלחה כ-${res.userName} (${res.email})`),
      error: () => (this.protectedCheckResult = 'שגיאה באימות מול השרת'),
    });
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
