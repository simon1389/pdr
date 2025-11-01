import * as z from 'zod';
import { ApiProperty } from '@nestjs/swagger';
import { isValidPhoneNumber } from 'libphonenumber-js';

export enum UserRoles {
    ADMIN = 'admin',
    EDITOR = 'editor',
    VIEWER = 'viewer',
}

export const UserSchema = z
    .object({
        id: z
            .number({ coerce: true, message: 'id-must-be-positive' })
            .positive('id-must-be-positive'),
        firstName: z.string().nonempty('firstname-required'),
        lastName: z.string().nonempty('lastname-required'),
        email: z
            .string()
            .email('invalid-email-format')
            .nonempty('email-required'),
        phoneNumber: z
            .string()
            .transform((v) => (v.trim() === '' ? undefined : v.trim()))
            .nullish(),
        birthDate: z
            .string()
            .date('invalid-date-format')
            .or(z.string().max(0))
            .transform((v) => (v.trim() === '' ? undefined : v.trim()))
            .nullish(),
        role: z.nativeEnum(UserRoles, { message: 'invalid-role' }),
    })
    .superRefine((data, ctx) => {
        switch (data.role) {
            case 'admin':
                if (isEmpty(data.phoneNumber) || isEmpty(data.birthDate)) {
                    if (isEmpty(data.phoneNumber)) {
                        ctx.addIssue({
                            code: 'unrecognized_keys',
                            message: 'admin-phone-required',
                            keys: ['phoneNumber'],
                            path: ['phoneNumber'],
                        });
                    }
                    if (isEmpty(data.birthDate)) {
                        ctx.addIssue({
                            code: 'unrecognized_keys',
                            message: 'admin-birthdate-required',
                            keys: ['birthDate'],
                            path: ['birthDate'],
                        });
                    }
                }
                break;
            case 'editor':
                if (isEmpty(data.phoneNumber)) {
                    ctx.addIssue({
                        code: 'unrecognized_keys',
                        message: 'editor-phone-required',
                        keys: ['phoneNumber'],
                        path: ['phoneNumber'],
                    });
                }
                break;
            case 'viewer':
                break;
            default:
                break;
        }

        if (
            data.phoneNumber !== undefined &&
            data.phoneNumber !== null &&
            data.phoneNumber !== '' &&
            !isValidPhoneNumber(data.phoneNumber)
        ) {
            ctx.addIssue({
                code: 'invalid_literal',
                message: 'phone-invalid-format',
                expected: 'valid phone number',
                received: data.phoneNumber,
                path: ['phoneNumber'],
            });
        }
    });

export type User = z.infer<typeof UserSchema>;

const isEmpty = (value: string | null | undefined): boolean => {
    return value === null || value === undefined || value.trim() === '';
};
