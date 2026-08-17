import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthserviceService } from 'src/app/authservice.service';

@Component({
  selector: 'logout-page',
  templateUrl: './logout-page.component.html',
  styleUrls: ['./logout-page.component.scss']
})
export class LogoutPage implements OnInit {
  authservice = inject(AuthserviceService);
  isAuth = false;
  router = inject(Router);
  isLogged = false;

  ngOnInit(): void {
    this.isLogged = this.authservice.isAuthenticated();
  }

  logout(): void {
    this.authservice.logout();
    this.isLogged = false;
    this.router.navigate(['login']);
  }
}
