import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthserviceService } from 'src/app/authservice.service';

@Component({
  selector: 'app-other',
  templateUrl: './other.component.html',
  styleUrls: ['./other.component.scss']
})
export class OtherComponent implements OnInit {
  router = inject(Router)
  isLogged: boolean = false;

  authservice = inject(AuthserviceService)
  isAuth=true;
  
  ngOnInit(): void {
    this.isLogged = this.authservice.isAuthenticated();
  }

  logout(): void {
    this.authservice.logout();
    this.isLogged = false;
    this.router.navigate(['logout']);
  }
  topBarMenu = [
    {
      url: '../../assets/images/other/notepad.svg',
      section: 'PROMEMORIA'
    },
    {
      url: '../../assets/images/other/email.svg',
      section: 'AVVISI'
    },
    {
      url: '../../assets/images/other/document.svg',
      section: 'ARCHIVIO'
    },
    {
      url: '../../assets/images/other/cart.svg',
      section: 'CARRELLO'
    }
  ]

  name = localStorage.getItem('username');

  firstMenu = [
    {
      url: '../../assets/images/other/setting.svg',
      section: 'Impostazioni e privacy'
    },
    {
      url: '../../assets/images/other/security-shield.svg',
      section: 'Sicurezza'
    }
  ]

  secondMenu = [
    {
      url: '../../assets/images/other/ruler-and-pencil.svg',
      section: 'Finanziamenti'
    },
    {
      url: '../../assets/images/other/umbrella.svg',
      section: 'Assicurazioni'
    },
    {
      url: '../../assets/images/other/bank.svg',
      section: 'Catologo e prodotti'
    },
    {
      url: '../../assets/images/other/trophy.svg',
      section: 'Rewards'
    },
    {
      url: '../../assets/images/other/bag.svg',
      section: 'Prodotti dei partner \n a Tasso Zero'
    },
    {
      url: '../../assets/images/other/hearth.svg',
      section: 'For Funding'
    }
  ]
}


