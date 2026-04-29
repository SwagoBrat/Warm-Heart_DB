import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class ImageUrlInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const baseUrl = `${req.protocol}://${req.headers.host}`;
    return next.handle().pipe(
      map((data) => {
        if (data && data.data && Array.isArray(data.data)) {
          return {
            ...data,
            data: data.data.map((item) => this.addUrls(item, baseUrl)),
          };
        }
        return this.addUrls(data, baseUrl);
      }),
    );
  }

  private addUrls(product: any, baseUrl: string) {
    if (!product) return product;

    const productObj = product.toObject ? product.toObject() : product;

    return {
      ...productObj,
      images:
        productObj.images?.map(
          (path: string) => `${baseUrl}/uploads/${path}`,
        ) || [],
    };
  }
}
