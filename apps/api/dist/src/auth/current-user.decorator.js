import { createParamDecorator } from '@nestjs/common';
export const CurrentUser = createParamDecorator((data, context) => {
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    if (!user) {
        return undefined;
    }
    return data ? user[data] : user;
});
//# sourceMappingURL=current-user.decorator.js.map