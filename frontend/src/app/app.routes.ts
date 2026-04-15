import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { adminGuard } from './core/guards/admin.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },

  // Auth (public)
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent),
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent),
  },

  // Main layout (protected)
  {
    path: '',
    loadComponent: () => import('./shared/components/layout/layout.component').then(m => m.LayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent),
      },
      {
        path: 'courses',
        loadComponent: () => import('./features/courses/courses-list/courses-list.component').then(m => m.CoursesListComponent),
      },
      {
        path: 'courses/:id',
        loadComponent: () => import('./features/courses/course-detail/course-detail.component').then(m => m.CourseDetailComponent),
      },
      {
        path: 'lessons/:id',
        loadComponent: () => import('./features/lessons/lesson-detail/lesson-detail.component').then(m => m.LessonDetailComponent),
      },
      {
        path: 'vocabulary/:lessonId',
        loadComponent: () => import('./features/vocabulary/vocabulary.component').then(m => m.VocabularyComponent),
      },
      {
        path: 'flashcards/:lessonId',
        loadComponent: () => import('./features/flashcards/flashcards.component').then(m => m.FlashcardsComponent),
      },
      {
        path: 'quiz/:lessonId',
        loadComponent: () => import('./features/quiz/quiz.component').then(m => m.QuizComponent),
      },
      {
        path: 'profile',
        loadComponent: () => import('./features/profile/profile.component').then(m => m.ProfileComponent),
      },
      {
        path: 'admin',
        canActivate: [adminGuard],
        loadComponent: () => import('./features/admin/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent),
      },
      {
        path: 'admin/users',
        canActivate: [adminGuard],
        loadComponent: () => import('./features/admin/admin-users/admin-users.component').then(m => m.AdminUsersComponent),
      },
    ],
  },

  { path: '**', redirectTo: '/dashboard' },
];
