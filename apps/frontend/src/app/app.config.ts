import {
    ApplicationConfig,
    ErrorHandler,
    InjectionToken,
    provideBrowserGlobalErrorListeners,
    provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { appRoutes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { GlobalErrorHandlerService } from './shared/services/global-error-handler.service';

export const appConfig: ApplicationConfig = {
    providers: [
        provideBrowserGlobalErrorListeners(),
        provideZoneChangeDetection({ eventCoalescing: true }),
        provideHttpClient(),
        { provide: ErrorHandler, useClass: GlobalErrorHandlerService },
        provideTranslateService({
            loader: provideTranslateHttpLoader({
                prefix: '../assets/i18n/',
                suffix: '.json',
            }),
            fallbackLang: 'de',
            lang: 'de',
        }),
        provideRouter(appRoutes),
    ],
};
