import { Component, Output, Input, EventEmitter } from '@angular/core';

@Component({
  selector: 'bottom-bar',
  templateUrl: './bottom-bar.component.html',
  styleUrls: ['./bottom-bar.component.scss'],
})
export class BottomBarComponent {
  menuItems: any = [
    {
      name: 'Conti',
      path: 'conti',
      url: '../../assets/images/bottom-component/conti_inactive.svg',
      url1: '../../assets/images/bottom-component/conti.svg',
    },
    {
      name: 'Carte',
      path: 'carte',
      url: '../../assets/images/bottom-component/carte_inactive.svg',
      url1: '../../assets/images/bottom-component/carte.svg',
    },
    {
      name: 'Operazioni',
      path: 'operazioni',
      url: '../../assets/images/bottom-component/operazioni_inactive.svg',
      url1: '../../assets/images/bottom-component/operazioni.svg',
    },
    {
      name: 'Parla con noi',
      path: 'parlaconnoi',
      url: '../../assets/images/bottom-component/parla_con_noi_inactive.svg',
      url1: '../../assets/images/bottom-component/parla_con_noi.svg',
    },
    {
      name: 'Altro',
      path: 'altro',
      url: '../../assets/images/bottom-component/altro_inactive.svg',
      url1: '../../assets/images/bottom-component/altro.svg',
    },
  ];
}
