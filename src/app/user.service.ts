import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor() { }
  http = inject(HttpClient);
  private readonly airtableToken = '';

  getUsers() {
      return this.http.get('https://jsonplaceholder.typicode.com/users') //esempio di chiamata clasica
  }

  getInfoConti() {
      if (!this.airtableToken.trim()) {
        return of({ records: [] });
      }

      return this.http.get('https://api.airtable.com/v0/apphskLv9DD0siSm9/conti?maxRecords=10',
          {
              headers: {
                  'Authorization': `Bearer ${this.airtableToken}`
              }
          })
  }

  getInfoOperations() {
      if (!this.airtableToken.trim()) {
        return of({ records: [] });
      }

      return this.http.get('https://api.airtable.com/v0/apphskLv9DD0siSm9/operations?maxRecords=10',
          { headers: { 'Authorization': `Bearer ${this.airtableToken}` } })
  }


}
