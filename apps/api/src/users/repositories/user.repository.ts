import { BadRequestException, Injectable, Logger } from '@nestjs/common';
import { User } from '@pdr-task/shared';
import { FileProcessorService } from '../services/file-processor.service';
import { AppLogger } from '../../shared/logger/app-logger.service';

export const USER_FILE_PATH = 'apps/api/data/users.json';

@Injectable()
export class UserRepository {
    private users = new Map<number, User>();

    /**
     * When the repository is instantiated, the initial users are loaded from the file.
     */
    constructor(
        private fileWriteProcessor: FileProcessorService,
        private logger: AppLogger
    ) {
        const users = this.fileWriteProcessor.readUsersFileContent();
        users.forEach((user) => {
            this.users.set(user.id, user);
        });

        this.logger.log(`Loaded ${this.users.size} initial users from file`);
    }

    findAll(): User[] {
        return Array.from(this.users.values());
    }

    findById(id: number): User | undefined {
        return this.users.get(id);
    }

    async create(user: User): Promise<User> {
        if (this.users.has(user.id)) {
            throw new BadRequestException('user-id-already-exists');
        }

        this.users.set(user.id, user);

        this.fileWriteProcessor.enqueueWriteUsersToFileTask(this.users);

        return user;
    }
}
