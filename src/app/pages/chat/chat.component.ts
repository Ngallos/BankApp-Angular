import { Component } from '@angular/core';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.scss']
})
export class ChatComponent {

  menu=[
    { url: '../../assets/images/Parla/phone.svg',
      option : 'Numeri utili' },
    { url: '../../assets/images/Parla/phone-share.svg',
      option : 'Condivisione schermo'},
    { url: '../../assets/images/Parla/chat-info.svg',
      option : 'Segnala anomalie'}
  ]
}
