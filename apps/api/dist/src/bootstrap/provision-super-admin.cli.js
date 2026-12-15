import 'dotenv/config';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { stdin, stdout } from 'node:process';
import { createInterface } from 'node:readline';
import { AppModule } from '../app.module.js';
import { createBootstrapClients, provisionSuperAdmin, } from './provision-super-admin.js';
async function promptVisible(question) {
    const rl = createInterface({ input: stdin, output: stdout });
    return new Promise((resolve) => {
        rl.question(question, (answer) => {
            rl.close();
            resolve(answer.trim());
        });
    });
}
async function promptHidden(question) {
    return new Promise((resolve, reject) => {
        if (!stdin.isTTY) {
            reject(new Error('Interactive TTY is required for secure password input'));
            return;
        }
        stdout.write(question);
        const wasRaw = stdin.isRaw;
        stdin.setRawMode(true);
        stdin.resume();
        let value = '';
        const onData = (chunk) => {
            const str = chunk.toString('utf8');
            for (const ch of str) {
                if (ch === '\r' || ch === '\n') {
                    stdin.setRawMode(Boolean(wasRaw));
                    stdin.pause();
                    stdin.removeListener('data', onData);
                    stdout.write('\n');
                    resolve(value);
                    return;
                }
                if (ch === '\u0003') {
                    stdin.setRawMode(Boolean(wasRaw));
                    stdin.pause();
                    stdin.removeListener('data', onData);
                    stdout.write('\n');
                    reject(new Error('Aborted by user'));
                    return;
                }
                if (ch === '\u007f' || ch === '\b') {
                    if (value.length > 0) {
                        value = value.slice(0, -1);
                    }
                    continue;
                }
                value += ch;
            }
        };
        stdin.on('data', onData);
    });
}
async function verifyThroughLoginAndSession(email, password) {
    const app = await NestFactory.create(AppModule, { logger: false });
    app.useGlobalPipes(new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    await app.listen(0, '127.0.0.1');
    try {
        const address = app.getHttpServer().address();
        if (!address || typeof address === 'string') {
            throw new Error('Failed to bind verification server');
        }
        const baseUrl = `http://127.0.0.1:${address.port}`;
        const loginRes = await fetch(`${baseUrl}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });
        if (!loginRes.ok) {
            throw new Error(`Login verification failed with status ${loginRes.status}`);
        }
        const loginBody = (await loginRes.json());
        if (!loginBody.accessToken || !loginBody.tenant?.isSuperAdmin) {
            throw new Error('Login response did not confirm Super Admin context');
        }
        const sessionRes = await fetch(`${baseUrl}/auth/session`, {
            method: 'GET',
            headers: {
                Authorization: `Bearer ${loginBody.accessToken}`,
            },
        });
        if (!sessionRes.ok) {
            throw new Error(`Session verification failed with status ${sessionRes.status}`);
        }
        const sessionBody = (await sessionRes.json());
        if (!sessionBody.tenant?.isSuperAdmin ||
            sessionBody.tenant?.user?.status !== 'ACTIVE') {
            throw new Error('Session response did not confirm active Super Admin');
        }
        await fetch(`${baseUrl}/auth/logout`, {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${loginBody.accessToken}`,
            },
        });
    }
    finally {
        await app.close();
    }
}
async function main() {
    const email = await promptVisible('Super Admin email: ');
    const fullName = await promptVisible('Super Admin full name [Platform Super Admin]: ');
    const password = await promptHidden('Super Admin password (min 8 chars): ');
    const confirmPassword = await promptHidden('Confirm password: ');
    if (password !== confirmPassword) {
        throw new Error('Passwords do not match');
    }
    const deps = createBootstrapClients(process.env);
    await deps.prisma.$connect();
    try {
        const result = await provisionSuperAdmin({ email, password, fullName }, deps);
        await verifyThroughLoginAndSession(email, password);
        stdout.write(`Provisioned and verified Super Admin (userId=${result.userId}, createdAuth=${result.createdAuthUser}, createdAppUser=${result.createdAppUser})\n`);
    }
    finally {
        await deps.prisma.$disconnect();
    }
}
main().catch((error) => {
    const message = error instanceof Error ? error.message : 'Provisioning failed';
    process.stderr.write(`Error: ${message}\n`);
    process.exit(1);
});
//# sourceMappingURL=provision-super-admin.cli.js.map