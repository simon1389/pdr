import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module';
import { AppLoggerModule } from '../shared/logger/app-logger.module';

@Module({
    imports: [UsersModule, AppLoggerModule],
})
export class AppModule {}
