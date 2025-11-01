import { Component, inject, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatToolbar } from '@angular/material/toolbar';
import { Language, TranslatePipe, TranslateService } from '@ngx-translate/core';
import { MatButton } from '@angular/material/button';
import { MatOption, MatSelect } from '@angular/material/select';
import { UpperCasePipe } from '@angular/common';

@Component({
    imports: [
        RouterModule,
        MatToolbar,
        TranslatePipe,
        MatButton,
        MatSelect,
        MatOption,
        UpperCasePipe,
    ],
    selector: 'app-root',
    templateUrl: './app.html',
    styleUrl: './app.scss',
})
export class App implements OnInit {
    private translate = inject(TranslateService);

    darkModeLabel = 'Light';

    currentLanguage: Language = '';
    readonly availableLanguages = ['de', 'en'] as const;

    ngOnInit(): void {
        this.currentLanguage = this.translate.getCurrentLang();
    }

    toggleDarkMode() {
        document.documentElement.classList.toggle('light');
        document.documentElement.classList.toggle('dark');
        this.darkModeLabel = document.documentElement.classList.contains('dark')
            ? 'Dark'
            : 'Light';
    }

    switchLanguage(language: string) {
        this.translate.addLangs([language]);
        this.translate.use(language);
    }
}
