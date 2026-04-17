import { Body, Controller, Get, Param, Patch } from '@nestjs/common';
import { UserService } from './user.service';
import { CartItem, productItems } from './user.model';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Patch('lastViewed/:userId')
  async updateUserLastviewed(
    @Param('userId') userId: string,
    @Body() dto: productItems,
  ) {
    return this.userService.updateUserLastViewed(userId, dto);
  }
  @Patch('cart/:userId')
  async updateUserById(@Param('userId') userId: string, @Body() dto: CartItem) {
    return this.userService.updateUserCart(userId, dto);
  }

  @Patch('deletecart/:userId')
  async deleteCartById(@Param('userId') userId: string, @Body() dto: CartItem) {
    return this.userService.deleteUserCart(userId, dto);
  }

  @Get('findAllUsers')
  async findAllUsers() {
    return this.userService.findAllUsers();
  }
}
