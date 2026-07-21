import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { LoginRequest, LoginResponse } from '../models/models';
import { environment } from '../../../environments/environment';

const TOKEN_KEY = 'interior_design_admin_token';
const NAME_KEY = 'interior_design_admin_name';

/**
 * שירות התחברות לפאנל הניהול.
 * שומר את הטוקן ב-localStorage כדי שהמנהלת תישאר מחוברת גם אחרי רענון דף.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiUrl = environment.apiUrl;

  // signal שקומפוננטות יכולות "להאזין" לו כדי לדעת אם יש משתמשת מחוברת
  currentAdminName = signal<string | null>(localStorage.getItem(NAME_KEY));

  constructor(private http: HttpClient) {}

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/auth/login`, credentials).pipe(
      tap((response) => {
        localStorage.setItem(TOKEN_KEY, response.token);
        localStorage.setItem(NAME_KEY, response.fullName);
        this.currentAdminName.set(response.fullName);
      })
    );
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(NAME_KEY);
    this.currentAdminName.set(null);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
