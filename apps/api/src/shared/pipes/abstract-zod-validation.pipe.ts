import {
    ArgumentMetadata,
    BadRequestException,
    PipeTransform,
} from '@nestjs/common';
import { ZodType } from 'zod';
import { AppLogger } from '../logger/app-logger.service';
export abstract class AbstractZodValidationPipe implements PipeTransform {
    protected constructor(private schema: ZodType, private logger: AppLogger) {}

    transform(value: unknown, metadata: ArgumentMetadata) {
        try {
            return this.schema.parse(value);
        } catch (error) {
            this.logger.error(error);
            throw new BadRequestException(error);
        }
    }
}
