import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '@core/services/admin.service';
import { User } from '@shared/interfaces/models';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="admin-page fade-in">
      <div class="page-header">
        <h1>User <span class="gradient-text">Management</span></h1>
        <p>Manage user accounts and permissions</p>
      </div>

      <div class="card">
        <div class="user-table-wrap" *ngIf="!loading; else loadingTpl">
          <table class="user-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let u of users">
                <td>
                  <div class="user-cell">
                    <div class="avatar-sm">{{ u.name.charAt(0) }}</div>
                    <div class="user-info-text">
                      <div class="name">{{ u.name }}</div>
                      <div class="email">{{ u.email }}</div>
                    </div>
                  </div>
                </td>
                <td><span class="badge" [class.badge-primary]="u.role === 'ADMIN'">{{ u.role }}</span></td>
                <td>
                  <span class="badge" [class.badge-success]="u.isActive" [class.badge-error]="!u.isActive">
                    {{ u.isActive ? 'Active' : 'Disabled' }}
                  </span>
                </td>
                <td>
                  <button (click)="toggleActive(u)" class="btn btn-ghost btn-sm" [class.text-error]="u.isActive">
                    {{ u.isActive ? 'Disable' : 'Enable' }}
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <ng-template #loadingTpl>
          <div class="loading"><div class="spinner"></div></div>
        </ng-template>
      </div>
    </div>
  `,
  styles: [`
    .user-table-wrap { overflow-x: auto; }
    .user-table {
      width: 100%; border-collapse: collapse; text-align: left;
      th { padding: 12px 16px; font-size: 0.75rem; color: var(--text-muted); border-bottom: 1px solid var(--border-light); }
      td { padding: 16px; border-bottom: 1px solid var(--border-light); }
    }
    .user-cell { display: flex; align-items: center; gap: 12px; }
    .avatar-sm { width: 36px; height: 36px; border-radius: 10px; background: var(--bg-hover); display: flex; align-items: center; justify-content: center; font-weight: 700; color: var(--primary-light); }
    .user-info-text .name { font-weight: 600; font-size: 0.95rem; }
    .user-info-text .email { font-size: 0.8rem; color: var(--text-muted); }
    .text-error { color: var(--error); }
  `]
})
export class AdminUsersComponent implements OnInit {
  private adminService = inject(AdminService);
  users: User[] = [];
  loading = true;

  ngOnInit() {
    this.adminService.getUsers().subscribe(res => {
      this.users = res.users;
      this.loading = false;
    });
  }

  toggleActive(user: User) {
    this.adminService.toggleUserActive(user.id).subscribe(res => {
      user.isActive = res.isActive;
    });
  }
}
