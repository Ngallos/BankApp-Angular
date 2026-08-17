import { UserService } from './../../user.service';
import { Component, inject } from '@angular/core';
import { TuttiIMovimentiComponent } from 'src/app/components/tutti-imovimenti/tutti-imovimenti.component';
@Component({
  selector: 'page-carte',
  templateUrl: './carte.component.html',
  styleUrls: ['./carte.component.scss']
})
export class CartePage {
  isSelected = false;
  userService = inject(UserService);
  operation: any;
randomDisponibilita = Math.floor(Math.random() * 3000) + 1

  multiplier=[{
    circle:"",
    img:'../../../assets/images/Carte/payment-method-svgrepo-com.svg',
    description:"Pagamenti digitali"
  },
  {
    circle:"",
    img:'../../../assets/images/Carte/button-electricity-charging-plug-energy-power-svgrepo-com.svg',

    description:"Sospendi"
  },
  {
    circle:"",
    img:'../../../assets/images/Carte/card-payment-ui-svgrepo-com.svg',

    description:"Carte virtuali"
  },
  {
    circle:"",
    img:'../../../assets/images/Carte/menu-horizontal-svgrepo-com.svg',
    description:"Altro"
  },
]

  cards = [
    {
      number: '',
      arrow: '../../../assets/images/Carte/arrow.svg',
      addebitare: 'Da addebitare: ',
      mese: 'Febbraio',
      addebito: '15/03',
      importo: 96
    },
    {
      number: '',
      arrow: '../../../assets/images/Carte/arrow.svg',
      addebitare: 'Addebitato: ',
      mese: 'Gennaio',
      addebito: '15/02',
      importo: 128.5
    }
  ];

  toggleSelected() {
    this.isSelected = !this.isSelected;
  }
  number = '1234 **** **** 4567';

  ngOnInit() {
    this.userService.getInfoOperations().subscribe((res) => {
      console.log(res);
      this.operation = res;
    });
  }
}
