import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-movimenti',
  templateUrl: './movimenti.component.html',
  styleUrls: ['./movimenti.component.scss']
})
export class MovimentiComponent implements OnInit {
  @Input('datiMovimenti') datiMovimenti: any;
  @Input('convertoData') convertoData: any;

  readonly fallbackIcon = '../../../assets/images/Carte/payment-method-svgrepo-com.svg';

  ngOnInit(): void {
  }

  dati: any;
  rotate = false;

  rotateToggle(): void {
    this.rotate = !this.rotate;
  }

  convertDate(date?: number): string {
    if (!date) {
      return 'ora';
    }

    const nowInSeconds = Math.floor(Date.now() / 1000);
    const diffInSeconds = Math.max(0, nowInSeconds - date);

    const units = [
      { limit: 60, divisor: 1, singular: 'secondo', plural: 'secondi' },
      { limit: 3600, divisor: 60, singular: 'minuto', plural: 'minuti' },
      { limit: 86400, divisor: 3600, singular: 'ora', plural: 'ore' },
      { limit: 2592000, divisor: 86400, singular: 'giorno', plural: 'giorni' },
      { limit: 31536000, divisor: 2592000, singular: 'mese', plural: 'mesi' },
      { limit: Number.POSITIVE_INFINITY, divisor: 31536000, singular: 'anno', plural: 'anni' }
    ];

    for (const unit of units) {
      if (diffInSeconds < unit.limit) {
        const value = Math.max(1, Math.round(diffInSeconds / unit.divisor));
        const label = value === 1 ? unit.singular : unit.plural;
        return `${value} ${label} fa`;
      }
    }

    return 'ora';
  }

  private normalizeIcon(raw: any): string | null {
    if (typeof raw !== 'string') {
      return null;
    }

    const cleaned = raw.trim().replace(/^['"]+|['"]+$/g, '');
    if (!cleaned || cleaned === 'null' || cleaned === 'undefined' || cleaned === "''") {
      return null;
    }

    return cleaned;
  }

  getOperationIcon(operation: any): string {
    const raw = this.normalizeIcon(operation?.img)
      ?? this.normalizeIcon(operation?.fields?.img)
      ?? this.normalizeIcon(operation?.fields?.icon)
      ?? this.normalizeIcon(operation?.icon);

    if (raw) {
      return raw;
    }

    const description = (operation?.fields?.description || '').toLowerCase();

    if (/carbur|riforn|benz|gas/.test(description)) {
      return '../../../assets/images/Carte/payment-method-svgrepo-com.svg';
    }

    if (/pagament|pos|carta|effettuat|addebito/.test(description)) {
      return '../../../assets/images/Carte/debit-card.svg';
    }

    if (/rateal|rate|finanzi|prest/.test(description)) {
      return '../../../assets/images/Carte/credit-card-6379.svg';
    }

    if (/bonific|trasfer|versam|ricev/.test(description)) {
      return '../../../assets/images/Carte/arrow.svg';
    }

    if (/preliev|contanti|cash/.test(description)) {
      return '../../../assets/images/Carte/menu-horizontal-svgrepo-com.svg';
    }

    return this.fallbackIcon;
  }

  getInitialColor(text?: string): string {
    const palette = ['#e8f5e9', '#e3f2fd', '#fff3e0', '#f3e5f5', '#e0f2f1', '#fde7e9'];
    const index = (text || 'M').split('').reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % palette.length;
    return palette[index];
  }
}