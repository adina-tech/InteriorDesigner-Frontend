import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { ProjectDetailComponent } from './pages/project-detail/project-detail.component';
import { SimulationsComponent } from './pages/simulations/simulations.component';
import { SimulationDetailComponent } from './pages/simulation-detail/simulation-detail.component';
import { PrivacyPolicyComponent } from './pages/privacy-policy/privacy-policy.component';
import { LoginComponent } from './pages/login/login.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'נחמי וייס | עיצוב פנים לדירות ועסקים' },
  { path: 'projects', component: ProjectsComponent, title: 'הפרויקטים שלי' },
  { path: 'projects/:slug', component: ProjectDetailComponent, title: 'פרויקט' },
  { path: 'simulations', component: SimulationsComponent, title: 'הדמיות' },
  { path: 'simulations/:slug', component: SimulationDetailComponent, title: 'הדמיה' },
  { path: 'privacy-policy', component: PrivacyPolicyComponent, title: 'מדיניות פרטיות' },
  { path: 'login', component: LoginComponent, title: 'התחברות' },
  { path: 'admin', component: AdminDashboardComponent, title: 'פאנל ניהול', canActivate: [authGuard] },
  { path: '**', redirectTo: '' },
];
