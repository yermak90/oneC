"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    const tenant = await prisma.tenant.upsert({
        where: { id: 'seed-tenant' },
        update: {},
        create: { id: 'seed-tenant', name: 'Default Tenant' },
    });
    await prisma.company.upsert({
        where: { id: 'seed-company' },
        update: {},
        create: { id: 'seed-company', name: 'ООО Демокомпания', tenantId: tenant.id },
    });
    await prisma.user.upsert({
        where: { email: 'admin@local' },
        update: {},
        create: {
            email: 'admin@local',
            passwordHash: 'admin123',
            role: 'admin',
            tenantId: tenant.id,
        },
    });
}
main()
    .then(async () => {
    await prisma.$disconnect();
})
    .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
});
//# sourceMappingURL=seed.js.map