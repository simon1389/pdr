import { Component, computed, inject, resource, signal } from '@angular/core';
import {
    MAT_DIALOG_DATA,
    MatDialogRef,
    MatDialogTitle,
} from '@angular/material/dialog';
import { UsersApi } from '../../services/users-api';
import { User, UserRoles, UserSchema } from '@pdr-task/shared';
import {
    FormBuilder,
    FormControl,
    FormGroup,
    ReactiveFormsModule,
} from '@angular/forms';
import {
    MatError,
    MatFormField,
    MatHint,
    MatLabel,
} from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { formValidator } from '../../../shared/services/zod-validator';
import { MatSelect, MatOption } from '@angular/material/select';
import { TranslatePipe } from '@ngx-translate/core';
import { MatButton } from '@angular/material/button';
import { NotificationToastService } from '../../../shared/services/notification-toast.service';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { HttpErrorResponse } from '@angular/common/http';

type UserForm = {
    id: FormControl<number | null>;
    firstName: FormControl<string | null>;
    lastName: FormControl<string | null>;
    email: FormControl<string | null>;
    phoneNumber: FormControl<string | null>;
    birthDate: FormControl<string | null>;
    role: FormControl<UserRoles | null>;
};

@Component({
    selector: 'app-user-details',
    imports: [
        ReactiveFormsModule,
        MatFormField,
        MatLabel,
        MatInput,
        MatDialogTitle,
        MatError,
        MatSelect,
        MatOption,
        TranslatePipe,
        MatHint,
        MatButton,
        MatProgressSpinner,
    ],
    templateUrl: './user-details.html',
    styleUrl: './user-details.scss',
    host: { '[class.view-mode]': 'viewMode()' },
})
export class UserDetails {
    readonly userIdToLoad = inject<number>(MAT_DIALOG_DATA);
    private userApi = inject(UsersApi);
    private fb = inject(FormBuilder);
    private notificationToastService = inject(NotificationToastService);
    private matRef = inject(MatDialogRef);

    protected readonly availableRoles = Object.values(UserRoles);
    protected readonly UserRoles = UserRoles;

    viewMode = signal(true);
    tabIndex = computed(() => (this.viewMode() ? -1 : 1));

    saveInProgress = signal(false);

    userResource = resource({
        loader: () => {
            if (this.userIdToLoad !== null && this.userIdToLoad !== undefined) {
                this.viewMode.set(true);
                return this.userApi.getUserById(this.userIdToLoad);
            } else {
                this.viewMode.set(false);
                this.userForm.setValidators([formValidator(UserSchema)]);
                return Promise.resolve(undefined);
            }
        },
        defaultValue: undefined,
    });

    loadedUser = computed(() => {
        let user: User | undefined;
        try {
            user = this.userResource.value();
        } catch (e) {
            user = undefined;
        }
        if (user !== undefined) {
            this.userForm.patchValue(user);
        }
        return user;
    });

    userForm: FormGroup<UserForm> = this.fb.group<UserForm>({
        id: new FormControl(null),
        firstName: new FormControl(''),
        lastName: new FormControl(''),
        email: new FormControl(''),
        phoneNumber: new FormControl(''),
        birthDate: new FormControl(''),
        role: new FormControl(UserRoles.VIEWER),
    });

    async saveUser() {
        if (this.viewMode()) return;

        if (this.userForm.valid) {
            const userData: User = this.userForm.value as User;
            this.saveInProgress.set(true);
            try {
                await this.userApi.createUser(userData);
                await this.notificationToastService.showSuccess(
                    'users.details.user-created-successfully'
                );
                this.matRef.close(true);
            } catch (error: unknown) {
                console.error(error);
                if (error instanceof HttpErrorResponse) {
                    await this.notificationToastService.showErrorMessage(
                        error?.error?.message || error.message
                    );
                }
            }

            this.saveInProgress.set(false);
        } else {
            this.userForm.markAllAsTouched();
            this.userForm.updateValueAndValidity();
            await this.notificationToastService.showErrorMessage(
                'users.details.form-invalid',
                5000
            );
        }
    }
}
