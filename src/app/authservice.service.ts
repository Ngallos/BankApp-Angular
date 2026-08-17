import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthserviceService {
  private readonly subjectState = new BehaviorSubject<boolean>(this.isAuthenticated());

  subject = this.subjectState.asObservable();

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  setAuth(isAuthenticated: boolean): void {
    if (isAuthenticated) {
      localStorage.setItem('token', 'si');
    } else {
      localStorage.removeItem('token');
    }

    this.subjectState.next(this.isAuthenticated());
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    this.subjectState.next(false);
  }
}
