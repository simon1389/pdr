import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from '@pdr-task/shared';
import { UserRepository } from '../repositories/user.repository';

@Injectable()
export class UserService {
    constructor(private readonly userRepo: UserRepository) {}

    getUserById(id: number): User {
        const user = this.userRepo.findById(id);
        if (!user) {
            throw new NotFoundException('user-not-found');
        }

        return user;
    }

    getAllUsers(): User[] {
        return this.userRepo.findAll();
    }

    createUser(user: User): Promise<User> {
        return this.userRepo.create(user);
    }
}
