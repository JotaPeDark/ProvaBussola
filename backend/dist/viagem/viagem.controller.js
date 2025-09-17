"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ViagemController = void 0;
const common_1 = require("@nestjs/common");
const viagem_service_1 = require("./viagem.service");
const create_viagem_dto_1 = require("./dto/create-viagem.dto");
const update_viagem_dto_1 = require("./dto/update-viagem.dto");
let ViagemController = class ViagemController {
    viagemService;
    constructor(viagemService) {
        this.viagemService = viagemService;
    }
    create(createViagemDto) {
        return this.viagemService.create(createViagemDto);
    }
    addDestino(id, body) {
        return this.viagemService.addDestinoViagem(id.toString(), body.destinoId);
    }
    findAll() {
        return this.viagemService.findAll();
    }
    findOne(id) {
        return this.viagemService.getViagem(id);
    }
    update(id, updateViagemDto) {
        return this.viagemService.updateViagem(id, updateViagemDto);
    }
    remove(id) {
        return this.viagemService.deleteViagem(id);
    }
};
exports.ViagemController = ViagemController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_viagem_dto_1.CreateViagemDto]),
    __metadata("design:returntype", void 0)
], ViagemController.prototype, "create", null);
__decorate([
    (0, common_1.Post)(':id/destinos'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], ViagemController.prototype, "addDestino", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ViagemController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ViagemController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_viagem_dto_1.UpdateViagemDto]),
    __metadata("design:returntype", void 0)
], ViagemController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ViagemController.prototype, "remove", null);
exports.ViagemController = ViagemController = __decorate([
    (0, common_1.Controller)('viagem'),
    __metadata("design:paramtypes", [viagem_service_1.ViagemService])
], ViagemController);
//# sourceMappingURL=viagem.controller.js.map