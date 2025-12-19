import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { ICurrentUser } from '../types/CurrentUser';

export const CurrentUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.user as ICurrentUser;
  },
);