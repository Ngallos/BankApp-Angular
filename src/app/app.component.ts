import { Component, OnInit, inject } from '@angular/core';
import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router } from '@angular/router';
import { AuthserviceService } from './authservice.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  authservice = inject(AuthserviceService);
  router = inject(Router);
  isAuth = true;
  isLoading = false;
  private hideLoaderTimeout?: ReturnType<typeof setTimeout>;
  private routeLoadingStartedAt = 0;
  private readonly minRouteLoaderMs = 1000;

  ngOnInit(): void {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        if (this.hideLoaderTimeout) {
          clearTimeout(this.hideLoaderTimeout);
        }
        this.routeLoadingStartedAt = Date.now();
        this.isLoading = true;
        return;
      }

      if (event instanceof NavigationEnd || event instanceof NavigationCancel || event instanceof NavigationError) {
        const elapsed = Date.now() - this.routeLoadingStartedAt;
        const remaining = Math.max(0, this.minRouteLoaderMs - elapsed);
        this.hideLoaderTimeout = setTimeout(() => {
          this.isLoading = false;
        }, remaining);
      }
    });
  }
}