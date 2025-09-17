import { DestinoService } from './destino.service';
import { CreateDestinoDto } from './dto/create-destino.dto';
import { UpdateDestinoDto } from './dto/update-destino.dto';
export declare class DestinoController {
    private readonly destinoService;
    constructor(destinoService: DestinoService);
    create(createDestinoDto: CreateDestinoDto): Promise<import("./schemas/destino.schema").Destino>;
    findAll(): Promise<import("./schemas/destino.schema").Destino[]>;
    findOne(id: string): Promise<import("./schemas/destino.schema").Destino>;
    update(id: string, updateDestinoDto: UpdateDestinoDto): Promise<import("./schemas/destino.schema").Destino>;
    remove(id: string): Promise<import("./schemas/destino.schema").Destino>;
}
