// config_SEGURO.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface AppConfig {
  apiBaseUrl: string;
  authEndpoint?: string;
  features?: Record<string, boolean>;
}

@Injectable({ providedIn: 'root' })
export class AppConfigSeguroService {
  private config: AppConfig = { apiBaseUrl: '/api' };

  constructor(private http: HttpClient) {}

  async load(): Promise<void> {
    try {
      const cfg = await this.http.get<AppConfig>('https://config.banco-digital.local/app-config').toPromise();
      // ✅ Validar estructura mínima
      if (cfg && cfg.apiBaseUrl) {
        this.config = cfg;
      }
    } catch (e) {
      // ✅ Fallback local sin loguear secretos
      console.warn('No se pudo cargar la configuración remota, usando valores por defecto.');
    }
  }

  get(key: keyof AppConfig): any {
    return this.config[key];
  }
}