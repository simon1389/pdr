import {
    Body,
    Controller,
    Get,
    Param,
    ParseIntPipe,
    Post,
    UsePipes,
} from '@nestjs/common';
import { User } from '@pdr-task/shared';
import { UserService } from './services/user.service';
import {
    ApiBadRequestResponse,
    ApiCreatedResponse,
    ApiNotFoundResponse,
    ApiResponse,
} from '@nestjs/swagger';
import { UserValidationPipe } from '../shared/pipes/user-validation.pipe';
import { UserDto } from './dtos/user.dto';

@Controller('users')
export class UsersController {
    constructor(private readonly userService: UserService) {}

    @Get()
    @ApiResponse({
        status: 200,
        description: 'Returns a list of all users',
        isArray: true,
        type: UserDto,
    })
    getAllUsers(): User[] {
        return this.userService.getAllUsers();
    }

    @Post()
    @UsePipes(UserValidationPipe)
    @ApiCreatedResponse({ description: 'Creates a new user', type: UserDto })
    @ApiBadRequestResponse({ description: 'User with this ID already exists' })
    createUser(@Body() createUserDto: User): Promise<User> {
        return this.userService.createUser(createUserDto);
    }

    @Get(':id')
    @ApiResponse({
        status: 200,
        description: 'Returns one specific user by ID',
        type: UserDto,
    })
    @ApiNotFoundResponse({ description: 'User not found' })
    getUserById(@Param('id', new ParseIntPipe()) id: number): User {
        return this.userService.getUserById(id);
    }
}
