import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
interface ADCredentials {
  domain: string;
  username: string;
  password: string;
}

interface ADConnectionResult {
  success: boolean;
  message: string;
  connectionId?: string;
  domainInfo?: any;
}
@Injectable({
  providedIn: 'root'
})
export class AdConnectionService {

  constructor() { }
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/api/auth'; // Your Flask backend URL

  async connectToAD(credentials: ADCredentials): Promise<ADConnectionResult> {
    try {
      const response = await firstValueFrom(
        this.http.post<ADConnectionResult>(`${this.apiUrl}/connect`, credentials)
      );
      return response;
    } catch (error: any) {
      throw new Error(error.error?.message || 'Failed to connect to Active Directory');
    }
  }
}
