import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
  UseGuards,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import {
  CartItem,
  productItems,
  UserModel,
  UserModelDocument,
} from './user.model';
import { Model, Types } from 'mongoose';
import { compare, genSalt, hash } from 'bcryptjs';
import { CreateUserDto } from './dto/create-user.dto';
import { JwtAuthGuard } from 'src/guards/jwt.guard';
import { AddToCardDto } from './dto/add-to-cart.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(UserModel.name)
    private readonly userModel: Model<UserModelDocument>,
  ) {}

  async create(dto: CreateUserDto) {
    const salt = await genSalt(10);
    const newUser = new this.userModel({
      email: dto.email,
      passwordHash: await hash(dto.password, salt),
      role: 'user',
      cart: [],
    });
    const savedUser = await newUser.save();

    const { passwordHash, ...userWithoutPassword } = savedUser.toObject();
    return userWithoutPassword;
  }

  async findUser(email: string) {
    return this.userModel.findOne({ email }).exec();
  }

  async validateUser(
    email: string,
    password: string,
  ): Promise<UserModelDocument> {
    const user = await this.findUser(email);
    if (!user) {
      throw new UnauthorizedException('User with this email not found');
    }
    const isCorrect = await compare(password, user.passwordHash);
    if (!isCorrect) {
      throw new UnauthorizedException('Wrong password');
    }
    return user;
  }

  async findAllUsers(): Promise<UserModelDocument[]> {
    return this.userModel.find();
  }

  async deleteUserById(id: string): Promise<UserModelDocument | null> {
    return this.userModel.findByIdAndDelete(id).exec();
  }

  async updateUserLastViewed(id: string, dto: productItems) {
    const user = await this.userModel.findById(id);

    if (!user) {
      throw new NotFoundException('Користувача не знайдено');
    }

    const productObjectId = new Types.ObjectId(dto.productId);

    const existingItem = user.lastViewed.find((item) =>
      item.productId?.equals(productObjectId),
    );

    if (existingItem) {
      return user;
    }

    user.lastViewed.unshift({
      ...dto,
      productId: productObjectId,
    });

    if (user.lastViewed.length > 4) {
      user.lastViewed.pop();
    }

    await user.save();
    return user;
  }

  async updateUserCart(id: string, dto: AddToCardDto) {
    const user = await this.userModel.findById(id);

    if (!user) {
      throw new NotFoundException('Користувача не знайдено');
    }

    const existingItem = user.cart.find(
      (item) => item.productId?.toString() === dto.productId.toString(),
    );

    if (existingItem) {
      existingItem.count = dto.count;
    } else {
      user.cart.unshift({
        ...dto,
        productId: dto.productId,
      });
    }

    await user.save();
    return user;
  }

  async deleteUserCart(userId: string, dto: AddToCardDto) {
    const updatedUser = await this.userModel.findByIdAndUpdate(
      userId,
      {
        $pull: {
          cart: { productId: dto.productId },
        },
      },
      { returnDocument: 'after' },
    );

    if (!updatedUser) {
      throw new NotFoundException('Користувача не знайдено');
    }

    return updatedUser;
  }
}
