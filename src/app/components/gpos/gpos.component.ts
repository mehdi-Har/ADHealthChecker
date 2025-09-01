import { CommonModule, DatePipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { AdDashboardService } from '../../services/ad-dashboard.service';

interface AdGpo {
  displayName: string;
  name: string;
  versionNumber: number;
  flags: number;
  gpcPath: string;
  machineExtensions: string;
  userExtensions: string;
  whenCreated: string | null;
  whenChanged: string | null;
  distinguishedName: string;
}

@Component({
  selector: 'app-gpos',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './gpos.component.html',
  styleUrl: './gpos.component.css'
})
export class GposComponent implements OnInit {
  private dashboardService = inject(AdDashboardService);

  isLoading = false;
  gpos: AdGpo[] = [];
  total = 0;
  page = 1;
  pageSize = 50;

  async ngOnInit() {
    await this.loadPage(1);
  }

  async loadPage(page: number) {
    this.isLoading = true;
    try {
      const res = await this.dashboardService.getGPOs(page, this.pageSize);
      this.gpos = res.gpos as AdGpo[];
      this.total = res.total;
      this.page = res.page;
      this.pageSize = res.pageSize;
    } catch (e) {
      console.error(e);
      this.gpos = [];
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