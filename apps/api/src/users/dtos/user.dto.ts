import { ApiProperty } from '@nestjs/swagger';
import { User, UserRoles } from '@pdr-task/shared';

export class UserDto implements User {
    @ApiProperty({
        description: 'Unique identifier of the user',
    })
    id!: number;

    @ApiProperty({
        description: 'First name of the user',
    })
    firstName!: string;

    @ApiProperty({
        description: 'Last name of the user',
    })
    lastName!: string;

    @ApiProperty({
        description: 'Email address of the user',
    })
    email!: string;

    @ApiProperty({
        description:
            'Phone number of the user. Required for admin and editor roles',
        required: false,
    })
    phoneNumber?: string;

    @ApiProperty({
        description: 'Birth date of the user. Required for admin role',
        required: false,
    })
    birthDate?: string;

    @ApiProperty({
        description: 'Role of the user in the system',
        enum: UserRoles,
    })
    role!: UserRoles;
}
