import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { AdDashboardService } from '../../services/ad-dashboard.service';

interface AdGroup {
  cn: string;
  samAccountName: string;
  description: string;
  groupType: number;
  memberCount: number;
  whenCreated: string | null;
  whenChanged: string | null;
  distinguishedName: string;
}

@Component({
  selector: 'app-groups',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './groups.component.html',
  styleUrl: './groups.component.css'
})
export class GroupsComponent implements OnInit {
  private dashboardService = inject(AdDashboardService);

  isLoading = false;
  groups: AdGroup[] = [];
  total = 0;
  page = 1;
  pageSize = 50;

  async ngOnInit() {
    await this.loadPage(1);
  }

  async loadPage(page: number) {
    this.isLoading = true;
    try {
      const res = await this.dashboardService.getGroups(page, this.pageSize);
      this.groups = res.groups as AdGroup[];
      this.total = res.total;
      this.page = res.page;
      this.pageSize = res.pageSize;
    } catch (e) {
      console.error(e);
      this.groups = [];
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