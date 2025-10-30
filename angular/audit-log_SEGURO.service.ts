// audit-log_SEGURO.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface AuditEvent {
  user: string;
  action: string;
  payload: any;
  classification: 'PUBLIC' | 'INTERNAL' | 'CONFIDENTIAL';
  timestamp: string;
}

@Injectable({ providedIn: 'root' })
export class AuditLogSeguroService {
  constructor(private http: HttpClient) {}

  private maskCard(cardNumber: string): string {
    return cardNumber.replace(/\d(?=\d{4})/g, '*');
  }

  logPayment(user: string, cardNumber: string, amount: number) {
    const event: AuditEvent = {
      user,
      action: 'PAYMENT',
      payload: {
        cardMasked: this.maskCard(cardNumber),
        amount
      },
      classification: 'CONFIDENTIAL',
      timestamp: new Date().toISOString()
    };
    // ✅ Endpoint interno controlado
    this.http.post('/internal/audit', event).subscribe();
  }
}