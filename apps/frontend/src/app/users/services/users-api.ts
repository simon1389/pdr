import { Injectable, inject } from '@angular/core';
import { HttpAbstractService } from '../../shared/services/http-abstract.service';
import { User } from '@pdr-task/shared';
import { delay, lastValueFrom, Observable, of, switchMap } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class UsersApi extends HttpAbstractService<User> {
    constructor() {
        super('users');
    }

    getAllUsers() {
        // Simulate network delay of 3 seconds
        return lastValueFrom(
            of(1).pipe(
                delay(2000),
                switchMap(() => this.get<User[]>(''))
            )
        );
    }

    getUserById(id: number) {
        return lastValueFrom(
            of(1).pipe(
                delay(2000),
                switchMap(() => this.get<User>(`/${id}`))
            )
        );
    }

    createUser(user: User) {
        return lastValueFrom(
            of(1).pipe(
                delay(2000),
                switchMap(() => this.post<User, User>('', user))
            )
        );
    }
}
