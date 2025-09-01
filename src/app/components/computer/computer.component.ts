import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdDashboardService } from '../../services/ad-dashboard.service';

@Component({
  selector: 'app-computer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './computer.component.html',
  styleUrl: './computer.component.css'
})
export class ComputerComponent implements OnInit {
  private dashboardService = inject(AdDashboardService);

  isLoading = false;
  computers: any[] = [];

  async ngOnInit() {
    this.isLoading = true;
    try {
      this.computers = await this.dashboardService.getComputers();
    } catch (e) {
      console.error(e);
    } finally {
      this.isLoading = false;
    }
  }
}
