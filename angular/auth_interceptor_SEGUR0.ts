// auth_interceptor_SEGUR0.ts
import { Injectable } from '@angular/core';
import {
  HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable()
export class AuthInterceptorSeguro implements HttpInterceptor {

  private getToken(): string | null {
    const raw = sessionStorage.getItem('session_token');
    if (!raw) return null;
    try {
      const payload = JSON.parse(atob(raw));
      if (payload.exp < Math.floor(Date.now() / 1000)) return null; // expirado
      return payload.token;
    } catch (e) {
      return null;
    }
  }

  private isApiCall(req: HttpRequest<any>): boolean {
    // ✅ Aplica solo a APIs del banco
    return req.url.startsWith('/api') || req.url.includes('banco-digital.local');
  }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    let authReq = req;
    const token = this.getToken();

    if (token && this.isApiCall(req)) {
      authReq = req.clone({
        setHeaders: { Authorization: `Bearer ${token}` }
      });
    }

    return next.handle(authReq).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401 || error.status === 403) {
          // ✅ Aquí puede implementarse lógica de refresh o logout
          console.warn('Token inválido o expirado.');
        }
        return throwError(() => error);
      })
    );
  }
}