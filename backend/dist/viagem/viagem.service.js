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
exports.ViagemService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const viagem_schema_1 = require("./schemas/viagem.schema");
let ViagemService = class ViagemService {
    viagemModel;
    ViagemService;
    constructor(viagemModel) {
        this.viagemModel = viagemModel;
    }
    async create(createViagemDto) {
        const createdViagem = new this.viagemModel(createViagemDto);
        return createdViagem.save();
    }
    async findAll() {
        return this.viagemModel.find().exec();
    }
    async getViagem(ViagemId) {
        const existingViagem = await this.viagemModel.findById(ViagemId).exec();
        if (!existingViagem) {
            throw new common_1.NotFoundException(`Viagem #${ViagemId} não encontrado`);
        }
        return existingViagem;
    }
    async addDestinoViagem(viagemId, destinoId) {
        const viagem = await this.viagemModel.findById(viagemId);
        return this.getViagem(viagemId);
    }
    async removeDestinoViagem(viagemId, destinoId) {
        const viagem = await this.viagemModel.findById(viagemId);
        return this.getViagem(viagemId);
    }
    async updateViagem(ViagemId, updateViagemDto) {
        const existingViagem = await this.viagemModel.findByIdAndUpdate(ViagemId, updateViagemDto, { new: true });
        if (!existingViagem) {
            throw new common_1.NotFoundException(`Viagem #${ViagemId} não encontrado`);
        }
        return existingViagem;
    }
    async deleteViagem(ViagemId) {
        const deletedViagem = await this.viagemModel.findByIdAndDelete(ViagemId);
        if (!deletedViagem) {
            throw new common_1.NotFoundException(`Viagem #${ViagemId} não encontrado`);
        }
        return deletedViagem;
    }
};
exports.ViagemService = ViagemService;
exports.ViagemService = ViagemService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(viagem_schema_1.Viagem.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], ViagemService);
//# sourceMappingURL=viagem.service.js.map