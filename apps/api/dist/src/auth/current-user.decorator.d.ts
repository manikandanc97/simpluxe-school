import type { AuthenticatedUser } from './auth.types.js';
export declare const CurrentUser: (...dataOrPipes: (import("@nestjs/common").ParameterDecoratorOptions | keyof AuthenticatedUser | import("@nestjs/common").PipeTransform<any, any> | import("@nestjs/common").Type<import("@nestjs/common").PipeTransform<any, any>> | undefined)[]) => ParameterDecorator;
