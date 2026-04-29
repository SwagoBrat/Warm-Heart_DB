import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async createUser(dto: CreateUserDto) {
    const user = await this.userService.create(dto);
    const payload = {
      sub: user._id,
      email: user.email,
      role: user.role,
    };

    const access_token = await this.jwtService.signAsync(payload);

    return {
      access_token,
      user,
    };
  }

  async login(email: string, password: string) {
    const user = await this.userService.validateUser(email, password);

    const payload = {
      sub: user._id,
      email: user.email,
      role: user.role,
    };

    const access_token = await this.jwtService.signAsync(payload);

    const { passwordHash, ...userWithoutPassword } = user.toObject();

    return {
      access_token,
      user: userWithoutPassword,
    };
  }
}
