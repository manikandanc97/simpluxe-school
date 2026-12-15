import { createParamDecorator } from '@nestjs/common';
export const CurrentTenant = createParamDecorator((data, context) => {
    const request = context
        .switchToHttp()
        .getRequest();
    const tenant = request.tenant;
    if (!tenant) {
        return undefined;
    }
    return data ? tenant[data] : tenant;
});
//# sourceMappingURL=current-tenant.decorator.js.map