import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UserService } from './services/user.service';
import { UserRepository } from './repositories/user.repository';
import { FileProcessorService } from './services/file-processor.service';
import { AppLoggerModule } from '../shared/logger/app-logger.module';

@Module({
    controllers: [UsersController],
    imports: [AppLoggerModule],
    providers: [UserService, UserRepository, FileProcessorService],
})
export class UsersModule {}
