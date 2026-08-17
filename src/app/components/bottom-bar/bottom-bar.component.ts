import { Component, Output, Input, EventEmitter } from '@angular/core';

@Component({
  selector: 'bottom-bar',
  templateUrl: './bottom-bar.component.html',
  styleUrls: ['./bottom-bar.component.scss'],
})
export class BottomBarComponent {
  menuItems: any = [
    {
      name: 'conti',
      url: '../../assets/images/bottom-component/conti_inactive.svg',
      url1: '../../assets/images/bottom-component/conti.svg',
    },
    {
      name: 'carte',
      url: '../../assets/images/bottom-component/carte_inactive.svg',
      url1: '../../assets/images/bottom-component/carte.svg',
    },
    {
      name: 'operazioni',
      url: '../../assets/images/bottom-component/operazioni_inactive.svg',
      url1: '../../assets/images/bottom-component/operazioni.svg',
    },
    {
      name: 'parla con noi',
      url: '../../assets/images/bottom-component/parla_con_noi_inactive.svg',
      url1: '../../assets/images/bottom-component/parla_con_noi.svg',
    },
    {
      name: 'altro',
      url: '../../assets/images/bottom-component/altro_inactive.svg',
      url1: '../../assets/images/bottom-component/altro.svg',
    },
  ];
}
