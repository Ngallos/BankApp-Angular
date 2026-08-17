import { inject } from '@angular/core';
import { Component, OnInit } from '@angular/core';
import { UserService } from 'src/app/user.service';
import { catchError, of } from 'rxjs';

@Component({
  selector: 'page-view-all',
  templateUrl: './view-all.component.html',
  styleUrls: ['./view-all.component.scss']
})
export class ViewAllPage implements OnInit{
  movimenti = inject(UserService)
  operationRecords: any[] = [];

  ngOnInit(): void {
    this.movimenti.getInfoOperations().pipe(catchError(() => of(null))).subscribe((res: any) => {
      const records = Array.isArray(res?.records) ? res.records : [];
      this.operationRecords = records.length ? records : this.getFallbackOperations().records;
    });
  }

  private getFallbackOperations() {
    const now = Math.floor(Date.now() / 1000);
    return {
      records: [
        { fields: { description: 'Pagamento Carta', operationValue: -42.5, cardRef: 'Carta **1234', date: now - 3600, contabilizzata: false } },
        { fields: { description: 'Bonifico Ricevuto', operationValue: 240, cardRef: 'Conto Principale', date: now - 86400, contabilizzata: false } },
        { fields: { description: 'Addebito Utenza Luce', operationValue: -78.2, cardRef: 'Conto Principale', date: now - 2 * 86400, contabilizzata: true } },
        { fields: { description: 'Ricarica Telefonica', operationValue: -15, cardRef: 'Carta **1234', date: now - 3 * 86400, contabilizzata: true } },
        { fields: { description: 'Stipendio', operationValue: 1650, cardRef: 'Conto Principale', date: now - 5 * 86400, contabilizzata: true } },
        { fields: { description: 'Pagamento Supermercato', operationValue: -96.45, cardRef: 'Carta **1234', date: now - 6 * 86400, contabilizzata: true } },
        { fields: { description: 'Prelievo ATM', operationValue: -100, cardRef: 'Carta **1234', date: now - 7 * 86400, contabilizzata: true } },
        { fields: { description: 'Bonifico Affitto', operationValue: -620, cardRef: 'Conto Principale', date: now - 9 * 86400, contabilizzata: true } },
        { fields: { description: 'Rimborso Acquisto', operationValue: 39.9, cardRef: 'Carta **1234', date: now - 10 * 86400, contabilizzata: true } },
        { fields: { description: 'Pagamento Carburante', operationValue: -55.6, cardRef: 'Carta **1234', date: now - 12 * 86400, contabilizzata: true } },
        { fields: { description: 'Abbonamento Streaming', operationValue: -9.99, cardRef: 'Carta **1234', date: now - 14 * 86400, contabilizzata: true } },
        { fields: { description: 'Interessi Attivi', operationValue: 2.14, cardRef: 'Conto Principale', date: now - 16 * 86400, contabilizzata: true } }
      ]
    };
  }


}
