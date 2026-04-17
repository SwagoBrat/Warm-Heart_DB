import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';

@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user) {
      throw new ForbiddenException('Користувач не авторизований');
    }

    if (user.role !== 'admin') {
      throw new ForbiddenException(
        'Доступ заборонено. Потрібні права адміністратора',
      );
    }

    return true;
  }
}
