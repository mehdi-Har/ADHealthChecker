import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  private router = inject(Router);
  
  domainInfo: any = null;

  ngOnInit() {
    this.loadDomainInfo();
  }

  private loadDomainInfo() {
    const savedDomainInfo = sessionStorage.getItem('domainInfo');
    if (savedDomainInfo) {
      this.domainInfo = JSON.parse(savedDomainInfo);
    }
  }

  logout() {
    // Clear session data
    sessionStorage.removeItem('domainInfo');
    sessionStorage.removeItem('connectionId');
    
    // Navigate back to login
    this.router.navigate(['/']);
  }
}
