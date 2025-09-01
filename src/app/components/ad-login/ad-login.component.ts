import { Component, inject } from '@angular/core';
import { AdConnectionService } from '../../services/ad-connection.service';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { Router } from '@angular/router';
interface LoginForm {
  domain: string;
  username: string;
  password: string;
  ipAddress: string;
}

interface AuthStatus {
  type: 'success' | 'error';
  message: string;
}
@Component({
  selector: 'app-ad-login',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './ad-login.component.html',
  styleUrl: './ad-login.component.css'
})
export class AdLoginComponent {
  private adConnectionService = inject(AdConnectionService);
  private router = inject(Router);
  formData: LoginForm = {
    domain: '',
    username: '',
    password: '',
    ipAddress: ''
  };

  showPassword = false;
  isLoading = false;
  authStatus: AuthStatus | null = null;

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

// In your login component's onSubmit method, make sure you do this:

async onSubmit() {
  if (this.isLoading) return;
  
  this.isLoading = true;
  this.authStatus = null;

  try {
    const result = await this.adConnectionService.connectToAD(this.formData);
    
    console.log('AD Connection successful:', result); // You already have this
    
    if (result.success) {
      // *** CRITICAL: Store data IMMEDIATELY after success ***
      console.log('Storing connectionId:', result.connectionId); // Add this debug log
      console.log('Storing domainInfo:', result.domainInfo); // Add this debug log
      
      sessionStorage.setItem('connectionId', result.connectionId || '');
      sessionStorage.setItem('domainInfo', JSON.stringify(result.domainInfo));
      
      // *** VERIFY the data was stored ***
      const storedConnectionId = sessionStorage.getItem('connectionId');
      const storedDomainInfo = sessionStorage.getItem('domainInfo');
      console.log('Verified stored connectionId:', storedConnectionId);
      console.log('Verified stored domainInfo:', storedDomainInfo);
      
      this.authStatus = {
        type: 'success',
        message: result.message
      };

      // Navigate to dashboard with a small delay to show success message
      setTimeout(() => {
        console.log('Navigating to dashboard...'); // Add this debug log
        this.router.navigate(['/dashboard']);
      }, 1000);
    } else {
      this.authStatus = {
        type: 'error',
        message: result.message
      };
    }
  } catch (error: any) {
    console.error('Login error:', error); // Add this debug log
    this.authStatus = {
      type: 'error',
      message: error.message || 'Connection failed. Please check your credentials and try again.'
    };
  } finally {
    this.isLoading = false;
  }
}
}
