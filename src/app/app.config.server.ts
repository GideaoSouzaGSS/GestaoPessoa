import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';
import { ENV_DATA } from './services/config.service';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),
    {
      provide: ENV_DATA,
      useValue: {
        env: process.env['APP_ENV'] || process.env['NODE_ENV'] || 'LOCAL',
        apiUrl: process.env['API_URL'] || '/api',
      }
    }
  ]
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
