import {
    Component,
    computed,
    inject,
    resource,
    ViewChild,
} from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { TranslatePipe } from '@ngx-translate/core';
import {
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatHeaderCell,
    MatHeaderCellDef,
    MatHeaderRow,
    MatHeaderRowDef,
    MatNoDataRow,
    MatRow,
    MatRowDef,
    MatTable,
    MatTableDataSource,
} from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort, MatSortHeader } from '@angular/material/sort';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { User } from '@pdr-task/shared';
import { UsersApi } from '../../services/users-api';
import { MatDialog } from '@angular/material/dialog';
import { UserDetails } from '../user-details/user-details';
import { MatButton } from '@angular/material/button';

@Component({
    selector: 'app-user-list',
    imports: [
        MatToolbar,
        TranslatePipe,
        MatTable,
        MatColumnDef,
        MatHeaderCell,
        MatCell,
        MatCellDef,
        MatHeaderCellDef,
        MatPaginator,
        MatHeaderRow,
        MatRow,
        MatHeaderRowDef,
        MatRowDef,
        MatSortHeader,
        MatSort,
        MatNoDataRow,
        MatProgressSpinner,
        MatFormField,
        MatLabel,
        MatInput,
        MatButton,
    ],
    templateUrl: './user-list.html',
    styleUrl: './user-list.scss',
})
export class UserList {
    private userApi = inject(UsersApi);
    private dialog = inject(MatDialog);

    @ViewChild(MatPaginator) paginator!: MatPaginator;
    @ViewChild(MatSort) sort!: MatSort;
    shownColumns = ['id', 'lastName', 'email', 'role'];

    dataSource = computed(() => {
        let users: User[];
        try {
            users = this.userListResource.value();
        } catch (e) {
            users = [];
        }
        const table = new MatTableDataSource(users);
        table.paginator = this.paginator;
        table.sort = this.sort;
        table.filterPredicate = (user: User, filter: string) =>
            `${user?.firstName} ${user?.lastName}`
                .toLowerCase()
                .includes(filter.toLowerCase());
        return table;
    });

    userListResource = resource({
        loader: () => this.userApi.getAllUsers(),
        defaultValue: [],
    });

    applyFilter(event: Event) {
        const filterValue = (event.target as HTMLInputElement).value;
        this.dataSource().filter = filterValue.trim().toLowerCase();
    }

    showUserDataInDialog(user: User) {
        this.dialog.open<UserDetails, number>(UserDetails, {
            data: user.id,
        });
    }

    showNewUserDialog() {
        const dialogRef = this.dialog.open<UserDetails, number, boolean>(
            UserDetails,
            {
                data: null,
            }
        );

        /**
         * After the dialog is closed, reload the user list if a new user was created
         */
        dialogRef.afterClosed().subscribe((result) => {
            if (result === true) {
                this.userListResource.reload();
            }
        });
    }
}
