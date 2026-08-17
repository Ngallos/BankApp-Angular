import { Router } from '@angular/router';
import { AuthserviceService } from 'src/app/authservice.service';
import { UserService } from 'src/app/user.service';
import { Component, inject, OnInit } from '@angular/core';
import { catchError, finalize, forkJoin, of } from 'rxjs';


@Component({
  selector: 'app-conti',
  templateUrl: './conti.component.html',
  styleUrls: ['./conti.component.scss']
})
export class ContiComponent implements OnInit{
  router = inject(Router)
  isSelected = false;
  isActive = true;
  isShow = true;
  loading=true;
  authservice= inject(AuthserviceService)

  iban: any
  userService = inject(UserService);
  users: any ;
  operation: any;
  operationRecords: any[] = [];
  private loadingStartedAt = 0;
  private readonly minLoadingMs = 800;


  ngOnInit(): void {
    if (!this.authservice.isAuthenticated()) {
      this.router.navigate(['login']);
      return;
    }

    this.loadingStartedAt = Date.now();

    forkJoin({
      conti: this.userService.getInfoConti().pipe(catchError(() => of(null))),
      operations: this.userService.getInfoOperations().pipe(catchError(() => of(null)))
    })
      .pipe(finalize(() => {
        const elapsed = Date.now() - this.loadingStartedAt;
        const remaining = Math.max(0, this.minLoadingMs - elapsed);
        setTimeout(() => (this.loading = false), remaining);
      }))
      .subscribe(({ conti, operations }) => {
        this.users = this.hasRecords(conti) ? conti : this.getFallbackConti();
        this.operation = this.hasRecords(operations) ? operations : this.getFallbackOperations();
        this.operationRecords = this.operation.records;
      });
  }

  private hasRecords(payload: any): boolean {
    return Array.isArray(payload?.records) && payload.records.length > 0;
  }

  private getFallbackConti() {
    return {
      records: [
        {
          fields: {
            numero: '12345678',
            saldo: 1842.37,
            iban: 'IT45N0300203280163517427954'
          }
        }
      ]
    };
  }

  private getFallbackOperations() {
    const now = Math.floor(Date.now() / 1000);

    return {
      records: [
        {
          fields: {
            description: 'Pagamento Carta',
            operationValue: -42.5,
            cardRef: 'Carta **1234',
            date: now - 3600,
            contabilizzata: false
          }
        },
        {
          fields: {
            description: 'Bonifico Ricevuto',
            operationValue: 240,
            cardRef: 'Conto Principale',
            date: now - 86400,
            contabilizzata: false
          }
        },
        {
          fields: {
            description: 'Addebito Utenza Luce',
            operationValue: -78.2,
            cardRef: 'Conto Principale',
            date: now - 2 * 86400,
            contabilizzata: true
          }
        },
        {
          fields: {
            description: 'Ricarica Telefonica',
            operationValue: -15,
            cardRef: 'Carta **1234',
            date: now - 3 * 86400,
            contabilizzata: true
          }
        },
        {
          fields: {
            description: 'Stipendio',
            operationValue: 1650,
            cardRef: 'Conto Principale',
            date: now - 5 * 86400,
            contabilizzata: true
          }
        },
        {
          fields: {
            description: 'Pagamento Supermercato',
            operationValue: -96.45,
            cardRef: 'Carta **1234',
            date: now - 6 * 86400,
            contabilizzata: true
          }
        },
        {
          fields: {
            description: 'Prelievo ATM',
            operationValue: -100,
            cardRef: 'Carta **1234',
            date: now - 7 * 86400,
            contabilizzata: true
          }
        },
        {
          fields: {
            description: 'Bonifico Affitto',
            operationValue: -620,
            cardRef: 'Conto Principale',
            date: now - 9 * 86400,
            contabilizzata: true
          }
        },
        {
          fields: {
            description: 'Rimborso Acquisto',
            operationValue: 39.9,
            cardRef: 'Carta **1234',
            date: now - 10 * 86400,
            contabilizzata: true
          }
        },
        {
          fields: {
            description: 'Pagamento Carburante',
            operationValue: -55.6,
            cardRef: 'Carta **1234',
            date: now - 12 * 86400,
            contabilizzata: true
          }
        },
        {
          fields: {
            description: 'Abbonamento Streaming',
            operationValue: -9.99,
            cardRef: 'Carta **1234',
            date: now - 14 * 86400,
            contabilizzata: true
          }
        },
        {
          fields: {
            description: 'Interessi Attivi',
            operationValue: 2.14,
            cardRef: 'Conto Principale',
            date: now - 16 * 86400,
            contabilizzata: true
          }
        }
      ]
    };
  }
  randomPrice(max: any) {
    return Math.floor(Math.random() * max);
  }

  toggleActive(): void {
    this.isActive = !this.isActive;
  }

  toggleSelected() {
    this.isSelected = !this.isSelected;
  }

  buttonShow() {
    this.isShow = false;
  }

  onShare(e: any) {
    navigator.share({
      title: this.iban,
      url: 'iban'
    }).then((res: any) => {
      console.log(res)
    })
  }

}
