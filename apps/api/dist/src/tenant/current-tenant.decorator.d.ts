import type { TenantContext } from './tenant.types.js';
export declare const CurrentTenant: (...dataOrPipes: (keyof TenantContext | import("@nestjs/common").ParameterDecoratorOptions | import("@nestjs/common").PipeTransform<any, any> | import("@nestjs/common").Type<import("@nestjs/common").PipeTransform<any, any>> | undefined)[]) => ParameterDecorator;
