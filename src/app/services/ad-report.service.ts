import { Injectable, inject } from '@angular/core';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { AdHealthService } from './ad-health.service';
import { AdDashboardService } from './ad-dashboard.service';
import { SecurityScore, ACLAnalysis, KerberosAnalysis, DCAnalysis } from '../interfaces/ad-health-score.interface';

@Injectable({
  providedIn: 'root'
})
export class AdReportService {
  private healthService = inject(AdHealthService);
  private dashboardService = inject(AdDashboardService);

  async generateHealthReport(): Promise<void> {
    try {
      // Fetch all health data
      const [securityScore, aclAnalysis, kerberosAnalysis, dcAnalysis, dashboardStats] = await Promise.all([
        this.healthService.getSecurityScore(),
        this.healthService.getACLAnalysis(),
        this.healthService.getKerberosAnalysis(),
        this.healthService.getDCAnalysis(),
        this.dashboardService.getDashboardStats()
      ]);

      // Create PDF
      const pdf = new jsPDF();
      let yPosition = 20;

      // Header
      pdf.setFontSize(20);
      pdf.text('Active Directory Health Report', 20, yPosition);
      yPosition += 15;

      // Domain info
      const domainInfo = JSON.parse(sessionStorage.getItem('domainInfo') || '{}');
      pdf.setFontSize(12);
      pdf.text(`Domain: ${domainInfo.domain || 'N/A'}`, 20, yPosition);
      yPosition += 8;
      pdf.text(`Generated: ${new Date().toLocaleString()}`, 20, yPosition);
      yPosition += 20;

      // Executive Summary
      pdf.setFontSize(16);
      pdf.text('Executive Summary', 20, yPosition);
      yPosition += 15;

      pdf.setFontSize(12);
      pdf.text(`Overall Security Score: ${securityScore.overallScore}/100`, 20, yPosition);
      yPosition += 8;
      
      const scoreStatus = securityScore.overallScore >= 80 ? 'Excellent' : 
                         securityScore.overallScore >= 60 ? 'Good' : 'Needs Attention';
      pdf.text(`Security Status: ${scoreStatus}`, 20, yPosition);
      yPosition += 15;

      // Domain Scores Table
      pdf.setFontSize(14);
      pdf.text('Security Domain Breakdown', 20, yPosition);
      yPosition += 10;

      const domainScoresData = [
        ['Domain', 'Score', 'Issues', 'Status'],
        ['Access Controls & Permissions', `${aclAnalysis.aclScore}/100`, aclAnalysis.issues.length.toString(), this.getScoreStatus(aclAnalysis.aclScore)],
        ['Kerberos Security', `${kerberosAnalysis.kerberosScore}/100`, kerberosAnalysis.issues.length.toString(), this.getScoreStatus(kerberosAnalysis.kerberosScore)],
        ['Domain Controller Security', `${dcAnalysis.dcScore}/100`, dcAnalysis.issues.length.toString(), this.getScoreStatus(dcAnalysis.dcScore)]
      ];

      autoTable(pdf, {
        head: [domainScoresData[0]],
        body: domainScoresData.slice(1),
        startY: yPosition,
        theme: 'grid',
        headStyles: { fillColor: [41, 128, 185] },
      });

      yPosition = (pdf as any).lastAutoTable.finalY + 20;

      // Statistics Summary
      if (yPosition > 250) {
        pdf.addPage();
        yPosition = 20;
      }

      pdf.setFontSize(14);
      pdf.text('Infrastructure Statistics', 20, yPosition);
      yPosition += 10;

      const statsData = [
        ['Metric', 'Count'],
        ['Total Users', dashboardStats.totalUsers.toString()],
        ['Active Users', dashboardStats.activeUsers.toString()],
        ['Disabled Users', dashboardStats.disabledUsers.toString()],
        ['Total Computers', dashboardStats.totalComputers.toString()],
        ['Total Groups', dashboardStats.totalGroups.toString()],
        ['Organizational Units', dashboardStats.totalOUs.toString()],
        ['Domain Controllers', dashboardStats.domainControllers.toString()]
      ];

      autoTable(pdf, {
        head: [statsData[0]],
        body: statsData.slice(1),
        startY: yPosition,
        theme: 'striped',
        headStyles: { fillColor: [52, 152, 219] },
      });

      yPosition = (pdf as any).lastAutoTable.finalY + 20;

      // Critical Issues Section
      if (yPosition > 250) {
        pdf.addPage();
        yPosition = 20;
      }

      pdf.setFontSize(16);
      pdf.text('Critical Issues', 20, yPosition);
      yPosition += 15;

      // ACL Issues
      if (aclAnalysis.issues.length > 0) {
        pdf.setFontSize(14);
        pdf.text('Access Control Issues:', 20, yPosition);
        yPosition += 10;

        aclAnalysis.issues.forEach((issue, index) => {
          if (yPosition > 270) {
            pdf.addPage();
            yPosition = 20;
          }
          
          pdf.setFontSize(10);
          const splitText = pdf.splitTextToSize(`• ${issue}`, 170);
          pdf.text(splitText, 25, yPosition);
          yPosition += (splitText.length * 5) + 3;
        });
        yPosition += 10;
      }

      // Kerberos Issues
      if (kerberosAnalysis.issues.length > 0) {
        if (yPosition > 250) {
          pdf.addPage();
          yPosition = 20;
        }
        
        pdf.setFontSize(14);
        pdf.text('Kerberos Security Issues:', 20, yPosition);
        yPosition += 10;

        kerberosAnalysis.issues.forEach((issue) => {
          if (yPosition > 270) {
            pdf.addPage();
            yPosition = 20;
          }
          
          pdf.setFontSize(10);
          const splitText = pdf.splitTextToSize(`• ${issue}`, 170);
          pdf.text(splitText, 25, yPosition);
          yPosition += (splitText.length * 5) + 3;
        });
        yPosition += 10;
      }

      // DC Issues
      if (dcAnalysis.issues.length > 0) {
        if (yPosition > 250) {
          pdf.addPage();
          yPosition = 20;
        }
        
        pdf.setFontSize(14);
        pdf.text('Domain Controller Issues:', 20, yPosition);
        yPosition += 10;

        dcAnalysis.issues.forEach((issue) => {
          if (yPosition > 270) {
            pdf.addPage();
            yPosition = 20;
          }
          
          pdf.setFontSize(10);
          const splitText = pdf.splitTextToSize(`• ${issue}`, 170);
          pdf.text(splitText, 25, yPosition);
          yPosition += (splitText.length * 5) + 3;
        });
      }

      // Recommendations Section
      pdf.addPage();
      yPosition = 20;

      pdf.setFontSize(16);
      pdf.text('Recommendations', 20, yPosition);
      yPosition += 15;

      // Combine all recommendations
      const allRecommendations = [
        ...aclAnalysis.recommendations.map(r => `ACL: ${r}`),
        ...kerberosAnalysis.recommendations.map(r => `Kerberos: ${r}`),
        ...dcAnalysis.recommendations.map(r => `DC: ${r}`)
      ];

      allRecommendations.forEach((rec, index) => {
        if (yPosition > 270) {
          pdf.addPage();
          yPosition = 20;
        }
        
        pdf.setFontSize(10);
        const splitText = pdf.splitTextToSize(`${index + 1}. ${rec}`, 170);
        pdf.text(splitText, 20, yPosition);
        yPosition += (splitText.length * 5) + 5;
      });

      // Save the PDF
      const fileName = `AD_Health_Report_${domainInfo.domain || 'Unknown'}_${new Date().toISOString().split('T')[0]}.pdf`;
      pdf.save(fileName);

    } catch (error) {
      console.error('Error generating report:', error);
      throw new Error('Failed to generate health report');
    }
  }

  private getScoreStatus(score: number): string {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    return 'Needs Attention';
  }
}