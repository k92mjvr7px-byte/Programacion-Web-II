
// bootstrapApplication() inicia el componente raíz (AppComponent)
// usando la configuración definida en app.config.ts
 
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
