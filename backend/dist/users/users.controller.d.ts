import { UsersService } from './users.service';
import { User } from './entities/user.entity';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getProfile(user: User): Promise<User>;
    updateProfile(user: User, updateData: Partial<User>): Promise<User>;
    findOne(id: string): Promise<User>;
}
