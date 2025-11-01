import { Injectable } from '@nestjs/common';
import { AppLogger } from '../logger/app-logger.service';
import { UserSchema } from '@pdr-task/shared';
import { AbstractZodValidationPipe } from './abstract-zod-validation.pipe';

@Injectable()
export class UserValidationPipe extends AbstractZodValidationPipe {
    constructor(logger: AppLogger) {
        super(UserSchema, logger);
    }
}
