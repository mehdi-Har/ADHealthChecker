import { Component, inject, OnInit } from '@angular/core';
import { AdConnectionService } from '../../services/ad-connection.service';
import { AdDashboardService } from '../../services/ad-dashboard.service';
import { DomainInfo } from '../../interfaces/domain-info.interface';
import { DashboardStats } from '../../interfaces/dashboard-stats.interface';
import { CommonModule, NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { AdHealth } from '../../interfaces/ad-health.interface';
import { AdReportService } from '../../services/ad-report.service';

@Component({
  selector: 'app-ad-dashboard',
  standalone: true,
  imports: [CommonModule, NgIf],
  templateUrl: './ad-dashboard.component.html',
  styleUrl: './ad-dashboard.component.css'
})
export class AdDashboardComponent implements OnInit {
  private reportService = inject(AdReportService);
isGeneratingReport = false;

// Add this method
async exportReport() {
  this.isGeneratingReport = true;
  try {
    await this.reportService.generateHealthReport();
  } catch (error) {
    console.error('Failed to generate report:', error);
    // You might want to add a toast notification here
  } finally {
    this.isGeneratingReport = false;
  }
}
  private adConnectionService = inject(AdConnectionService);
  private dashboardService = inject(AdDashboardService);
  private router = inject(Router);
  health: AdHealth | null = null;

  domainInfo: DomainInfo | null = null;
  dashboardStats: DashboardStats | null = null;
  isLoadingStats = false;
  currentTime = new Date();

  ngOnInit() {
    this.loadDomainInfo();
    this.loadDashboardStats();
    this.loadHealth();
    // Update current time every minute
    setInterval(() => {
      this.currentTime = new Date();
    }, 60000);
  }

  private loadDomainInfo() {
    // Get domain info from session storage or service
    const savedDomainInfo = sessionStorage.getItem('domainInfo');
    if (savedDomainInfo) {
      this.domainInfo = JSON.parse(savedDomainInfo);
    }
  }

  private async loadDashboardStats() {
    this.isLoadingStats = true;
    try {
      this.dashboardStats = await this.dashboardService.getDashboardStats();
    } catch (error) {
      console.error('Failed to load dashboard statistics:', error);
      // Set default values on error
      this.dashboardStats = {
        totalComputers: 0,
        totalUsers: 0,
        totalGroups: 0,
        totalOUs: 0,
        activeUsers: 0,
        disabledUsers: 0,
        lastLogonUsers: 0,
        domainControllers: 1
      };
    } finally {
      this.isLoadingStats = false;
    }
  }

  async refreshStats() {
    await this.loadDashboardStats();
  }

  goToComputers() {
    this.router.navigate(['/computers']);
  }

  goToUsers() {
    this.router.navigate(['/users']);
  }

  goToGroups() {
    this.router.navigate(['/groups']);
  }

  goToOUs() {
    this.router.navigate(['/ous']);
  }
  goToGPOs() {
    this.router.navigate(['/gpos']);
  }
  private async loadHealth() {
    try { this.health = await this.dashboardService.getHealth(); } catch {}
  }
  goToHealth(){
    this.router.navigate(['/health'])
  }
}