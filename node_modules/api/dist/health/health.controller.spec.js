"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const health_controller_1 = require("./health.controller");
describe('HealthController', () => {
    it('should return ok status', async () => {
        const moduleRef = await testing_1.Test.createTestingModule({
            controllers: [health_controller_1.HealthController],
        }).compile();
        const controller = moduleRef.get(health_controller_1.HealthController);
        const res = controller.getHealth();
        expect(res.status).toBe('ok');
    });
});
//# sourceMappingURL=health.controller.spec.js.map