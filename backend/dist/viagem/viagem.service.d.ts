import { CreateViagemDto } from './dto/create-viagem.dto';
import { UpdateViagemDto } from './dto/update-viagem.dto';
import { Model } from 'mongoose';
import { Viagem } from './schemas/viagem.schema';
export declare class ViagemService {
    private viagemModel;
    private readonly ViagemService;
    constructor(viagemModel: Model<Viagem>);
    create(createViagemDto: CreateViagemDto): Promise<Viagem>;
    findAll(): Promise<Viagem[]>;
    getViagem(ViagemId: string): Promise<Viagem>;
    addDestinoViagem(viagemId: string, destinoId: string): Promise<Viagem>;
    removeDestinoViagem(viagemId: string, destinoId: string): Promise<Viagem>;
    updateViagem(ViagemId: string, updateViagemDto: UpdateViagemDto): Promise<Viagem>;
    deleteViagem(ViagemId: string): Promise<Viagem>;
}
