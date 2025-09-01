import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ACLAnalysis, KerberosAnalysis, SecurityScore, DCAnalysis } from '../interfaces/ad-health-score.interface';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdHealthService {
  private apiUrl = 'http://localhost:5000/api/health';

  constructor(private http: HttpClient) {}

  async getACLAnalysis(): Promise<ACLAnalysis> {
    try {
      const connectionId = sessionStorage.getItem('connectionId');
      if (!connectionId) {
        throw new Error('No active AD connection found');
      }

      const result = await firstValueFrom(
        this.http.get<ACLAnalysis>(`${this.apiUrl}/acl-analysis`, {
          headers: { 'X-Connection-ID': connectionId }
        })
      );
      return result;
    } catch (error: any) {
      console.error('Failed to fetch ACL analysis:', error);
      throw new Error(error.error?.error || 'Failed to fetch ACL analysis');
    }
  }

  async getSecurityScore(): Promise<SecurityScore> {
    try {
      const connectionId = sessionStorage.getItem('connectionId');
      if (!connectionId) {
        throw new Error('No active AD connection found');
      }

      const result = await firstValueFrom(
        this.http.get<SecurityScore>(`${this.apiUrl}/security-score`, {
          headers: { 'X-Connection-ID': connectionId }
        })
      );
      return result;
    } catch (error: any) {
      console.error('Failed to fetch security score:', error);
      throw new Error(error.error?.error || 'Failed to fetch security score');
    }
  }

  async getKerberosAnalysis(): Promise<KerberosAnalysis> {
    try {
      const connectionId = sessionStorage.getItem('connectionId');
      if (!connectionId) {
        throw new Error('No active AD connection found');
      }
  
      const result = await firstValueFrom(
        this.http.get<KerberosAnalysis>(`${this.apiUrl}/kerberos-analysis`, {
          headers: { 'X-Connection-ID': connectionId }
        })
      );
      return result;
    } catch (error: any) {
      console.error('Failed to fetch Kerberos analysis:', error);
      throw new Error(error.error?.error || 'Failed to fetch Kerberos analysis');
    }
  }

  async getDCAnalysis(): Promise<DCAnalysis> {
    try {
      const connectionId = sessionStorage.getItem('connectionId');
      if (!connectionId) {
        throw new Error('No active AD connection found');
      }
  
      const result = await firstValueFrom(
        this.http.get<DCAnalysis>(`${this.apiUrl}/dc-analysis`, {
          headers: { 'X-Connection-ID': connectionId }
        })
      );
      return result;
    } catch (error: any) {
      console.error('Failed to fetch DC analysis:', error);
      throw new Error(error.error?.error || 'Failed to fetch DC analysis');
    }
  }
}