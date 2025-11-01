import { ConsoleLogger, Injectable } from '@nestjs/common';

@Injectable()
export class AppLogger extends ConsoleLogger {
    error(message: string, data?: any, stackOrContext?: string) {
        super.error(`${message} ${JSON.stringify(data)}`, stackOrContext);
    }
}
