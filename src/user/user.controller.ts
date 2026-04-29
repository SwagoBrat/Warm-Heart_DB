import { Body, Controller, Get, Param, Patch, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { CartItem, productItems } from './user.model';
import { JwtAuthGuard } from 'src/guards/jwt.guard';
import { AddToCardDto } from './dto/add-to-cart.dto';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @UseGuards(JwtAuthGuard)
  @Patch('lastViewed/:userId')
  async updateUserLastviewed(
    @Param('userId') userId: string,
    @Body() dto: productItems,
  ) {
    return this.userService.updateUserLastViewed(userId, dto);
  }
  @UseGuards(JwtAuthGuard)
  @Patch('cart/:userId')
  async updateUserById(
    @Param('userId') userId: string,
    @Body() dto: AddToCardDto,
  ) {
    return this.userService.updateUserCart(userId, dto);
  }
  @UseGuards(JwtAuthGuard)
  @Patch('deletecart/:userId')
  async deleteCartById(
    @Param('userId') userId: string,
    @Body() dto: AddToCardDto,
  ) {
    return this.userService.deleteUserCart(userId, dto);
  }

  @Get('findAllUsers')
  async findAllUsers() {
    return this.userService.findAllUsers();
  }
}
