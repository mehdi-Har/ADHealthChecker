import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { AdHealth } from '../interfaces/ad-health.interface';

interface DashboardStats {
  totalComputers: number;
  totalUsers: number;
  totalGroups: number;
  totalOUs: number;
  activeUsers: number;
  disabledUsers: number;
  lastLogonUsers: number;
  domainControllers: number;
}

interface DashboardResponse {
  success: boolean;
  message: string;
  stats: DashboardStats;
}

@Injectable({
  providedIn: 'root'
})
export class AdDashboardService {
  constructor() { }
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/api/dashboard'; // ← Remove /stats from here

  async getDashboardStats(): Promise<DashboardStats> {
    try {
      const connectionId = sessionStorage.getItem('connectionId');
      console.log('this is the connectionId', connectionId);
      
      if (!connectionId) {
        throw new Error('No active AD connection found');
      }

      console.log('Making request to:', `${this.apiUrl}/stats`); // Add debug log

      const response = await firstValueFrom(
        this.http.get<DashboardResponse>(`${this.apiUrl}/stats`, { // ← This is correct now
          headers: {
            'X-Connection-ID': connectionId
          }
        })
      );

      if (!response.success) {
        throw new Error(response.message);
      }

      return response.stats;
    } catch (error: any) {
      console.error('Failed to fetch dashboard stats:', error);
      throw new Error(error.error?.message || 'Failed to fetch dashboard statistics');
    }
  }

  async getComputers(): Promise<any[]> {
    try {
      const connectionId = sessionStorage.getItem('connectionId');
      if (!connectionId) {
        throw new Error('No active AD connection found');
      }

      const response = await firstValueFrom(
        this.http.get<{ success: boolean; message: string; computers: any[] }>(
          `${this.apiUrl}/computers`,
          {
            headers: { 'X-Connection-ID': connectionId }
          }
        )
      );

      if (!response.success) {
        throw new Error(response.message);
      }

      return response.computers;
    } catch (error: any) {
      console.error('Failed to fetch computers:', error);
      throw new Error(error.error?.message || 'Failed to fetch computers');
    }
  }

  async getUsers(page = 1, pageSize = 50): Promise<{ users: any[]; total: number; page: number; pageSize: number }>{
    try {
      const connectionId = sessionStorage.getItem('connectionId');
      if (!connectionId) {
        throw new Error('No active AD connection found');
      }

      const response = await firstValueFrom(
        this.http.get<{ success: boolean; message: string; users: any[]; total: number; page: number; pageSize: number }>(
          `${this.apiUrl}/users`,
          {
            headers: { 'X-Connection-ID': connectionId },
            params: { page: String(page), pageSize: String(pageSize) }
          }
        )
      );

      if (!response.success) {
        throw new Error(response.message);
      }

      return { users: response.users, total: response.total, page: response.page, pageSize: response.pageSize };
    } catch (error: any) {
      console.error('Failed to fetch users:', error);
      throw new Error(error.error?.message || 'Failed to fetch users');
    }
  }

  async getGroups(page = 1, pageSize = 50): Promise<{ groups: any[]; total: number; page: number; pageSize: number }>{
    try {
      const connectionId = sessionStorage.getItem('connectionId');
      if (!connectionId) {
        throw new Error('No active AD connection found');
      }

      const response = await firstValueFrom(
        this.http.get<{ success: boolean; message: string; groups: any[]; total: number; page: number; pageSize: number }>(
          `${this.apiUrl}/groups`,
          {
            headers: { 'X-Connection-ID': connectionId },
            params: { page: String(page), pageSize: String(pageSize) }
          }
        )
      );

      if (!response.success) {
        throw new Error(response.message);
      }

      return { groups: response.groups, total: response.total, page: response.page, pageSize: response.pageSize };
    } catch (error: any) {
      console.error('Failed to fetch groups:', error);
      throw new Error(error.error?.message || 'Failed to fetch groups');
    }
  }

  async getOUs(page = 1, pageSize = 50): Promise<{ ous: any[]; total: number; page: number; pageSize: number }>{
    try {
      const connectionId = sessionStorage.getItem('connectionId');
      if (!connectionId) {
        throw new Error('No active AD connection found');
      }

      const response = await firstValueFrom(
        this.http.get<{ success: boolean; message: string; ous: any[]; total: number; page: number; pageSize: number }>(
          `${this.apiUrl}/ous`,
          {
            headers: { 'X-Connection-ID': connectionId },
            params: { page: String(page), pageSize: String(pageSize) }
          }
        )
      );

      if (!response.success) {
        throw new Error(response.message);
      }

      return { ous: response.ous, total: response.total, page: response.page, pageSize: response.pageSize };
    } catch (error: any) {
      console.error('Failed to fetch OUs:', error);
      throw new Error(error.error?.message || 'Failed to fetch OUs');
    }
  }

  async getGPOs(page = 1, pageSize = 50): Promise<{ gpos: any[]; total: number; page: number; pageSize: number }>{
    try {
      const connectionId = sessionStorage.getItem('connectionId');
      if (!connectionId) {
        throw new Error('No active AD connection found');
      }

      const response = await firstValueFrom(
        this.http.get<{ success: boolean; message: string; gpos: any[]; total: number; page: number; pageSize: number }>(
          `${this.apiUrl}/gpos`,
          {
            headers: { 'X-Connection-ID': connectionId },
            params: { page: String(page), pageSize: String(pageSize) }
          }
        )
      );

      if (!response.success) {
        throw new Error(response.message);
      }

      return { gpos: response.gpos, total: response.total, page: response.page, pageSize: response.pageSize };
    } catch (error: any) {
      console.error('Failed to fetch GPOs:', error);
      throw new Error(error.error?.message || 'Failed to fetch GPOs');
    }
  }

  async refreshConnection(): Promise<boolean> {
    try {
      const connectionId = sessionStorage.getItem('connectionId');
      if (!connectionId) {
        return false;
      }

      const response = await firstValueFrom(
        this.http.post<{success: boolean}>(`${this.apiUrl}/refresh`, {}, {
          headers: {
            'X-Connection-ID': connectionId
          }
        })
      );

      return response.success;
    } catch (error) {
      console.error('Failed to refresh connection:', error);
      return false;
    }
  }
  async getHealth(): Promise<AdHealth> {
    const connectionId = sessionStorage.getItem('connectionId');
    if (!connectionId) throw new Error('No active AD connection found');
  
    const res = await firstValueFrom(
      this.http.get<{ success: boolean; health: AdHealth; message?: string }>(
        `${this.apiUrl}/health`,
        { headers: { 'X-Connection-ID': connectionId } }
      )
    );
    if (!res.success) throw new Error(res.message || 'Failed to fetch health');
    return res.health;
  }
}
