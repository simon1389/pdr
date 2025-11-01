import { ErrorHandler, Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root',
})
export class GlobalErrorHandlerService implements ErrorHandler {
    handleError(error: unknown): void {
        console.error('An uncatched error occurred:', error);
        console.log(JSON.stringify(error));
    }
}
