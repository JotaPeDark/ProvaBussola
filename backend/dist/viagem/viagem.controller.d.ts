import { ViagemService } from './viagem.service';
import { CreateViagemDto } from './dto/create-viagem.dto';
import { UpdateViagemDto } from './dto/update-viagem.dto';
export declare class ViagemController {
    private readonly viagemService;
    constructor(viagemService: ViagemService);
    create(createViagemDto: CreateViagemDto): Promise<import("./schemas/viagem.schema").Viagem>;
    addDestino(id: number, body: any): Promise<import("./schemas/viagem.schema").Viagem>;
    findAll(): Promise<import("./schemas/viagem.schema").Viagem[]>;
    findOne(id: string): Promise<import("./schemas/viagem.schema").Viagem>;
    update(id: string, updateViagemDto: UpdateViagemDto): Promise<import("./schemas/viagem.schema").Viagem>;
    remove(id: string): Promise<import("./schemas/viagem.schema").Viagem>;
}
