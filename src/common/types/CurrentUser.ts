import { UserRole } from '../enums/user-role.enum';

export interface ICurrentUser {
  userId: number;
  username: string;
  roles: UserRole[];
  userType: 'admin' | 'user';
  hotelId: number;
}
