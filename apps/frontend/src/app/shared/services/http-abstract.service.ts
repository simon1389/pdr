import { inject, Injectable } from '@angular/core';
import {
    HttpClient,
    HttpErrorResponse,
    HttpHeaders,
} from '@angular/common/http';
import { catchError, Observable, ObservableInput, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NotificationToastService } from './notification-toast.service';

@Injectable({
    providedIn: 'root',
})
export abstract class HttpAbstractService<T> {
    private readonly BASE_URL: string;
    private readonly domainURL: string;
    private http = inject(HttpClient);
    private notificationToastService = inject(NotificationToastService);

    protected constructor(domain: string) {
        this.domainURL = domain;
        this.BASE_URL = environment.API_ENDPOINT;
    }

    getApiEndpoint() {
        return `${this.BASE_URL}${this.domainURL}`;
    }

    get<S>(urlSuffix: string, responseType?: string): Observable<S>;
    get(urlSuffix = '', responseType: 'json' = 'json'): Observable<T> {
        return this.http
            .get<T>(`${this.getApiEndpoint()}${urlSuffix}`, {
                ...(responseType && { responseType }),
            })
            .pipe(catchError(this.handleError.bind(this)));
    }

    post<S, T>(
        urlSuffix: string,
        data: S,
        responseType?: string
    ): Observable<T>;
    post<S, T>(
        urlSuffix = '',
        data: S,
        responseType: 'json' = 'json'
    ): Observable<T> {
        return this.http.post<T>(`${this.getApiEndpoint()}${urlSuffix}`, data, {
            ...(responseType && { responseType }),
        });
    }

    private handleError(error: HttpErrorResponse): ObservableInput<never> {
        let errorMessage = '';
        if (error.status === 0) {
            console.error('An error occurred:', error);
            errorMessage = error.message ?? 'Unknown error occurred';
        } else {
            console.error(
                `Backend returned code ${error.status}, body was: `,
                error.error
            );
            errorMessage = `[${error.status}] ${
                error.error?.message || error.message
            }`;
        }
        this.notificationToastService.showErrorMessage(errorMessage, 5000);
        return throwError(() => new Error(errorMessage));
    }
}
