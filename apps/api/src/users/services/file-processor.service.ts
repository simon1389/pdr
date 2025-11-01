import { Injectable, Logger } from '@nestjs/common';
import Queue from 'queue';
import { User, UserSchema } from '@pdr-task/shared';
import { lock } from 'proper-lockfile';
import fs from 'fs';
import { USER_FILE_PATH } from '../repositories/user.repository';
import { AppLogger } from '../../shared/logger/app-logger.service';

@Injectable()
export class FileProcessorService {
    private readonly writeToFileQueue: Queue;

    constructor(private logger: AppLogger) {
        this.writeToFileQueue = new Queue({ autostart: true, concurrency: 1 });
    }

    /**
     * Enqueue a task to write users to the file.
     * There will always be only one task in the queue, so if multiple calls are made in quick succession,
     * only the last one will be executed as it contains the most up-to-date user data.
     */
    enqueueWriteUsersToFileTask(users: Map<number, User>) {
        this.writeToFileQueue.splice(0, this.writeToFileQueue.length, (cb) => {
            this.writeToFileWithLock(Array.from(users.values())).then(() =>
                cb()
            );
        });
    }

    private async writeToFileWithLock(users: User[]) {
        return lock(USER_FILE_PATH, { stale: 5000 })
            .then((release) => {
                // When writing to file, always merge with existing data to avoid loosing changes from maybe another process
                const fileUserData: User[] = this.readUsersFileContent();
                const mergedData = new Map(
                    [...fileUserData, ...users].map((user) => [user.id, user])
                );

                fs.writeFileSync(
                    USER_FILE_PATH,
                    JSON.stringify(Array.from(mergedData.values()))
                );
                release().then();
            })
            .then(() => {
                this.logger.log(`Users file written successfully`);
            })
            .catch((e) => {
                this.logger.error(`Could not acquire lock to write users file`);
            });
    }

    /**
     * Reads and parses the users file content.
     * Error during parsing are logged and invalid entries are skipped with a log entry.
     */
    public readUsersFileContent(): User[] {
        const userFileData = fs.readFileSync(USER_FILE_PATH);
        const users = JSON.parse(userFileData.toString());
        return users
            .map((user: unknown) => {
                const parsedUser = UserSchema.safeParse(user);
                if (parsedUser.success) {
                    return parsedUser.data;
                } else {
                    this.logger.error(`Error parsing user from file`, {
                        inputData: user,
                        error: JSON.parse(parsedUser.error.message),
                    });
                }
            })
            .filter(Boolean);
    }
}
