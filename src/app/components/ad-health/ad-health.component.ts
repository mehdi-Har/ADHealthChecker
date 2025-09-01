import { Component, inject } from '@angular/core';
import { AdHealthService } from '../../services/ad-health.service';
import { ACLAnalysis, KerberosAnalysis, SecurityScore, DCAnalysis } from '../../interfaces/ad-health-score.interface';
import { NgIf } from '@angular/common';
import { CommonModule } from '@angular/common'

@Component({
  selector: 'app-ad-health',
  standalone: true,
  imports: [NgIf, CommonModule],
  templateUrl: './ad-health.component.html',
  styleUrl: './ad-health.component.css'
})
export class AdHealthComponent {
  private healthService = inject(AdHealthService);

  aclAnalysis: ACLAnalysis | null = null;
  securityScore: SecurityScore | null = null;
  kerberosAnalysis: KerberosAnalysis | null = null;
  dcAnalysis: DCAnalysis | null = null;
  isLoading = false;
  error: string | null = null;

  ngOnInit() {
    this.loadHealthData();
  }

  async loadHealthData() {
    this.isLoading = true;
    this.error = null;
    
    try {
      const acl = await this.healthService.getACLAnalysis();
      const kerberos = await this.healthService.getKerberosAnalysis();
      const dc = await this.healthService.getDCAnalysis();
      const score = await this.healthService.getSecurityScore();
      
      this.aclAnalysis = acl;
      this.kerberosAnalysis = kerberos;
      this.dcAnalysis = dc;
      this.securityScore = score;

      
    } catch (error: any) {
      this.error = error.error?.error || 'Failed to load health data';
      console.error('Health data loading error:', error);
    } finally {
      this.isLoading = false;
    }
  }

  
  

  getScoreColor(score: number): string {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-danger';
  }

  getScoreBgColor(score: number): string {
    if (score >= 80) return 'bg-success';
    if (score >= 60) return 'bg-warning';
    return 'bg-danger';
  }

  getRiskBadgeClass(risk: string): string {
    switch (risk) {
      case 'high': return 'bg-danger';
      case 'medium': return 'bg-warning';
      case 'low': return 'bg-info';
      default: return 'bg-secondary';
    }
  }

  async refresh() {
    await this.loadHealthData();
  }
  
}