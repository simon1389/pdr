import { inject, Injectable, NgZone } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
    providedIn: 'root',
})
export class NotificationToastService {
    private snackBar = inject(MatSnackBar);
    private translate = inject(TranslateService);

    async showSuccess(message: string, duration = 5000): Promise<void> {
        this.openSnackbar(message, ['success'], duration);
    }

    async showMessage(message: string, duration = 5000): Promise<void> {
        this.openSnackbar(message, ['info'], duration);
    }

    async showErrorMessage(message: string, duration = 5000) {
        this.openSnackbar(
            this.getTranslatedOrFallback(`errors.${message}`, message),
            ['error'],
            duration
        );
    }

    private openSnackbar(
        message: string,
        panelClass: string[],
        duration: number
    ) {
        this.snackBar.open(this.translate.instant(message), 'X', {
            panelClass,
            duration,
        });
    }

    private getTranslatedOrFallback(message: string, fallback: string): string {
        const translated = this.translate.instant(message);
        return translated === message ? fallback : translated;
    }
}
