import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'component-carte',
  templateUrl: './carte.component.html',
  styleUrls: ['./carte.component.scss']
})
export class CarteComponent implements OnInit {
  @Input('datiDiCarte') datiDiCarte: any;

  iban = 'IT45N0300203280163517427954';
  isSelected = false;
  isActive = true;
  isShow = true;

  ngOnInit(): void {
  }

  toggleActive(): void {
    this.isActive = !this.isActive;
  }

  toggleSelected(): void {
    this.isSelected = !this.isSelected;
  }

  buttonShow(): void {
    this.isShow = false;
  }

  onShare(event: Event): void {
    event.preventDefault();

    if (!navigator.share) {
      return;
    }

    navigator.share({
      title: this.iban,
      text: 'Questo è il mio iban: ' + this.iban,
    }).then((res: any) => {
      console.log(res);
    }).catch((error: any) => {
      console.warn('Condivisione annullata', error);
    });
  }
}
