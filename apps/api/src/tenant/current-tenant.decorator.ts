import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type {
  TenantAuthenticatedRequest,
  TenantContext,
} from './tenant.types.js';

export const CurrentTenant = createParamDecorator(
  (
    data: keyof TenantContext | undefined,
    context: ExecutionContext,
  ): TenantContext | TenantContext[keyof TenantContext] | undefined => {
    const request = context
      .switchToHttp()
      .getRequest<TenantAuthenticatedRequest>();
    const tenant = request.tenant;
    if (!tenant) {
      return undefined;
    }

    return data ? tenant[data] : tenant;
  },
);
