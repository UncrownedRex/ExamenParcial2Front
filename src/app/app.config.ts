import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient()
    // ...aquí van tus demás providers si ya tenías otros (router, etc.)
  ]
};
