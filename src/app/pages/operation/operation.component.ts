import { Component } from '@angular/core';

@Component({
  selector: 'app-operation',
  templateUrl: './operation.component.html',
  styleUrls: ['./operation.component.scss']
})
export class OperationComponent {

  menu = [
    {option : 'Prelievo cardless'},
    {option : 'Bonifico Italia'},
    {option : 'Bonifico Estero'}
  ]

  menu2 = [
    {option : 'Bonifici Italia'},
    {option : 'Bonifico Estero'},
    {option : 'Bonifico XME Banks'},
    {option : 'Bonifico per agevolazioni fiscali'},
  ];

  menu3 = [
    {option : 'Scambio denaro'},
    {option : 'Paga in negozi'},
    {option : 'Addebiti diretti'},
    {option : 'Bonifico per frignanesi'},

  ]
}
