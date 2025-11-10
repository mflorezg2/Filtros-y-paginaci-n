/* eslint-disable prettier/prettier */
import { CallHandler, ExecutionContext, HttpException, HttpStatus, Injectable, NestInterceptor } from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { BusinessError, BusinessLogicException } from '../../errors/business-errors';

@Injectable()
export class BusinessErrorsInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      catchError((err: unknown) => {

        if (err instanceof BusinessLogicException) {
          const status =
            err.type === BusinessError.NOT_FOUND
              ? HttpStatus.NOT_FOUND
              : err.type === BusinessError.PRECONDITION_FAILED
              ? HttpStatus.PRECONDITION_FAILED
              : HttpStatus.BAD_REQUEST;

          return throwError(() => new HttpException(err.message, status));
        }


        return throwError(() => err);
      }),
    );
  }
}