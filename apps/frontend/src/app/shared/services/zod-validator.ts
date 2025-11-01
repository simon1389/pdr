import { AbstractControl, FormGroup, ValidationErrors } from '@angular/forms';
import { z } from 'zod';

export function formValidator(schema: z.ZodType) {
    return (ctrl: AbstractControl): ValidationErrors | null => {
        const formGroup = ctrl as FormGroup;
        const result = schema.safeParse(formGroup.value);
        if (!result.success) {
            const errors: ValidationErrors = {};
            result.error.issues.forEach((issue) => {
                const controlName = issue.path[0];
                errors[controlName] = issue.message;
                formGroup.controls[controlName]?.setErrors({
                    [controlName]: issue.message,
                });
            });
            return Object.keys(errors).length > 0 ? errors : null;
        }

        return null;
    };
}
