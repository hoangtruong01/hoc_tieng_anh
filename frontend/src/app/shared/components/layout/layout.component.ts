import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-layout">
      <!-- Sidebar -->
      <aside class="sidebar" [class.collapsed]="isSidebarCollapsed">
        <div class="sidebar-header">
          <div class="logo">
            <div class="logo-box">HTA</div>
            <span class="logo-text">HocTiengAnh</span>
          </div>
        </div>

        <nav class="sidebar-nav">
          <a routerLink="/dashboard" routerLinkActive="active" class="nav-item">
            <span class="icon">📊</span>
            <span class="label">Dashboard</span>
          </a>
          <a routerLink="/courses" routerLinkActive="active" class="nav-item">
            <span class="icon">📚</span>
            <span class="label">Courses</span>
          </a>
          <a routerLink="/profile" routerLinkActive="active" class="nav-item">
            <span class="icon">👤</span>
            <span class="label">Profile</span>
          </a>
          
          <div class="nav-divider" *ngIf="authService.isAdmin()"></div>
          <div class="nav-section" *ngIf="authService.isAdmin()">ADMIN</div>
          
          <a routerLink="/admin" routerLinkActive="active" class="nav-item" *ngIf="authService.isAdmin()">
            <span class="icon">🛡️</span>
            <span class="label">Admin Panel</span>
          </a>
          <a routerLink="/admin/users" routerLinkActive="active" class="nav-item" *ngIf="authService.isAdmin()">
            <span class="icon">👥</span>
            <span class="label">User Management</span>
          </a>
        </nav>

        <div class="sidebar-footer">
          <button (click)="authService.logout()" class="nav-item logout-btn">
            <span class="icon">🚪</span>
            <span class="label">Sign Out</span>
          </button>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="main-container">
        <header class="topbar">
          <div class="topbar-left">
            <button class="menu-toggle" (click)="toggleSidebar()">☰</button>
            <h2 class="page-title">Welcome, {{ authService.currentUser()?.name }}!</h2>
          </div>
          
          <div class="topbar-right">
            <div class="user-info">
              <div class="user-text">
                <span class="user-name">{{ authService.currentUser()?.name }}</span>
                <span class="user-role">{{ authService.currentUser()?.role }}</span>
              </div>
              <div class="user-avatar">
                {{ authService.currentUser()?.name?.charAt(0) }}
              </div>
            </div>
          </div>
        </header>

        <section class="content-area">
          <router-outlet />
        </section>
      </main>
    </div>
  `,
  styles: [`
    .app-layout {
      display: flex;
      height: 100vh;
      overflow: hidden;
    }

    .sidebar {
      width: var(--sidebar-w);
      background: var(--bg-card);
      border-right: 1px solid var(--border-light);
      display: flex;
      flex-direction: column;
      transition: width 0.3s ease;
      z-index: 100;

      &.collapsed {
        width: 80px;
        .logo-text, .label, .nav-section, .user-text { display: none; }
        .logo { justify-content: center; }
        .nav-item { justify-content: center; padding: 12px; }
      }
    }

    .sidebar-header {
      height: var(--navbar-h);
      display: flex;
      align-items: center;
      padding: 0 24px;
      .logo {
        display: flex;
        align-items: center;
        gap: 12px;
        .logo-box {
          background: linear-gradient(135deg, var(--primary), var(--cyan));
          color: white;
          width: 36px;
          height: 36px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-size: 0.75rem;
        }
        .logo-text {
          font-weight: 800;
          font-size: 1.1rem;
          background: linear-gradient(135deg, #fff, #94a3b8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      }
    }

    .sidebar-nav {
      flex: 1;
      padding: 20px 12px;
      display: flex;
      flex-direction: column;
      gap: 4px;

      .nav-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 16px;
        border-radius: var(--radius);
        color: var(--text-secondary);
        transition: all 0.2s ease;
        text-decoration: none;

        &:hover {
          color: var(--text-primary);
          background: var(--bg-hover);
        }

        &.active {
          color: var(--text-primary);
          background: var(--bg-hover);
          border: 1px solid var(--border);
          .icon { background: rgba(99,102,241,0.2); }
        }

        .icon {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
          font-size: 1.1rem;
        }
        
        .label {
          font-size: 0.9rem;
          font-weight: 500;
        }
      }

      .nav-divider {
        height: 1px;
        background: var(--border-light);
        margin: 16px 8px;
      }

      .nav-section {
        padding: 8px 16px;
        font-size: 0.65rem;
        font-weight: 800;
        color: var(--text-muted);
        letter-spacing: 0.1em;
      }
    }

    .sidebar-footer {
      padding: 12px;
      border-top: 1px solid var(--border-light);
      .logout-btn {
        width: 100%;
        background: transparent;
        border: none;
        cursor: pointer;
        text-align: left;
        &:hover { color: var(--error); background: rgba(239,68,68,0.1); }
      }
    }

    .main-container {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    .topbar {
      height: var(--navbar-h);
      background: var(--bg);
      border-bottom: 1px solid var(--border-light);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 32px;

      .topbar-left {
        display: flex;
        align-items: center;
        gap: 20px;
        .menu-toggle {
          background: none;
          border: none;
          color: var(--text-secondary);
          font-size: 1.5rem;
          cursor: pointer;
        }
        .page-title { font-size: 1.1rem; font-weight: 600; color: var(--text-secondary); }
      }

      .user-info {
        display: flex;
        align-items: center;
        gap: 12px;
        .user-text {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          .user-name { font-size: 0.9rem; font-weight: 600; color: var(--text-primary); }
          .user-role { font-size: 0.7rem; color: var(--text-muted); text-transform: uppercase; }
        }
        .user-avatar {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: linear-gradient(135deg, var(--primary), var(--cyan));
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          border: 2px solid var(--border-light);
        }
      }
    }

    .content-area {
      flex: 1;
      overflow-y: auto;
      padding: 32px;
      background: var(--bg);
    }
  `]
})
export class LayoutComponent {
  authService = inject(AuthService);
  isSidebarCollapsed = false;

  toggleSidebar() {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }
}
