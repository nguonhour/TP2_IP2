import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const contextType = context.getType<'http' | 'graphql'>();
    const gqlContext =
      contextType === 'graphql' ? GqlExecutionContext.create(context) : null;
    const req = contextType === 'http' ? context.switchToHttp().getRequest() : null;

    const method = req?.method ?? 'GRAPHQL';
    const url = req?.url ?? gqlContext?.getInfo().fieldName ?? 'unknown';

    const start = Date.now();
    return next.handle().pipe(
      tap(() => {
        const ms = Date.now() - start;
        console.log(`[HTTP] ${method} ${url} - ${ms}ms`);
      }),
    );
  }
}
