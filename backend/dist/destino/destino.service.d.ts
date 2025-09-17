import { CreateDestinoDto } from './dto/create-destino.dto';
import { UpdateDestinoDto } from './dto/update-destino.dto';
import { Destino } from './schemas/destino.schema';
import { Model } from 'mongoose';
export declare class DestinoService {
    private destinoModel;
    private readonly destinoService;
    constructor(destinoModel: Model<Destino>);
    create(createDestinoDto: CreateDestinoDto): Promise<Destino>;
    findAll(): Promise<Destino[]>;
    getDestino(DestinoId: string): Promise<Destino>;
    updateDestino(DestinoId: string, updateDestinoDto: UpdateDestinoDto): Promise<Destino>;
    deleteDestino(DestinoId: string): Promise<Destino>;
}
