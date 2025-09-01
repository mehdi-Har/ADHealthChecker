import { CommonModule, DatePipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { AdDashboardService } from '../../services/ad-dashboard.service';
import { AdUser } from '../../interfaces/ad-user.interface';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent implements OnInit {
  private dashboardService = inject(AdDashboardService);

  isLoading = false;
  users: AdUser[] = [];
  total = 0;
  page = 1;
  pageSize = 50;

  async ngOnInit() {
    await this.loadPage(1);
  }

  async loadPage(page: number) {
    this.isLoading = true;
    try {
      const res = await this.dashboardService.getUsers(page, this.pageSize);
      this.users = res.users as AdUser[];
      this.total = res.total;
      this.page = res.page;
      this.pageSize = res.pageSize;
    } catch (e) {
      console.error(e);
      this.users = [];
      this.total = 0;
    } finally {
      this.isLoading = false;
    }
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.total / this.pageSize));
  }

  async nextPage() {
    if (this.page < this.totalPages) {
      await this.loadPage(this.page + 1);
    }
  }

  async prevPage() {
    if (this.page > 1) {
      await this.loadPage(this.page - 1);
    }
  }
}