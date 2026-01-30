import { Injectable, InjectionToken, Inject, Optional } from '@angular/core';
import { environment } from '../../environments/environment';

export type EnvName = 'LOCAL' | 'RC' | 'PROD' | string;

export interface AppEnv {
  env: EnvName;
  apiUrl: string;
  [key: string]: any;
}

export const ENV_DATA = new InjectionToken<AppEnv>('ENV_DATA');

@Injectable({ providedIn: 'root' })
export class ConfigService {
  private config: AppEnv | null = null;

  constructor(@Optional() @Inject(ENV_DATA) private envData?: AppEnv) { }

  async load(): Promise<void> {
    // If server provided the env via DI, use it (SSR/prerender safe)
    if (this.envData) {
      this.config = this.envData;
      return;
    }

    // If running on server (no window) and no envData, avoid fetch and fallback to environment
    if (typeof window === 'undefined') {
      console.warn('[ConfigService] Execução server sem ENV_DATA, usando environment file');
      this.config = {
        env: environment.env as EnvName,
        apiUrl: environment.apiUrl
      } as AppEnv;
      return;
    }

    try {
      // Tenta carregar env.json primeiro (permite mudanças sem rebuild)
      const res = await fetch('/env.json', { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      this.config = await res.json();
      console.log('[ConfigService] Configuração carregada de /env.json:', this.config);
    } catch (err) {
      // Fallback para o environment file do Angular
      console.warn('[ConfigService] Falha ao carregar /env.json, usando environment file', err);
      this.config = {
        env: environment.env as EnvName,
        apiUrl: environment.apiUrl
      } as AppEnv;
      console.log('[ConfigService] Configuração carregada do environment:', this.config);
    }
  }

  get<T extends keyof AppEnv>(key: T): AppEnv[T] | undefined {
    return this.config ? this.config[key] : undefined;
  }

  getAll(): AppEnv | null {
    return this.config;
  }
}
