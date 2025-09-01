import { Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { RouterModule } from '@angular/router';
import { filter } from 'rxjs';
import { NgIf } from '@angular/common';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet , HeaderComponent , NgIf],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'frontend';
  showHeader = false;
  private router = inject(Router);

  ngOnInit() {
    // Check initial login status
    this.checkLoginStatus();
    
    
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.checkLoginStatus();
    });
  }

  private checkLoginStatus() {
    const domainInfo = sessionStorage.getItem('domainInfo');
    const connectionId = sessionStorage.getItem('connectionId');
    
    // Show header only if user is logged in (has domain info and connection)
    this.showHeader = !!(domainInfo && connectionId);
  }
}
