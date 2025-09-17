import { HydratedDocument, Types } from 'mongoose';
import { Destino } from 'src/destino/schemas/destino.schema';
export type ViagemDocument = HydratedDocument<Viagem>;
export declare class Viagem {
    id: number;
    dataSaida: Date;
    dataChegada: Date;
    valor: number;
    destinos: Destino[];
}
export declare const ViagemSchema: import("mongoose").Schema<Viagem, import("mongoose").Model<Viagem, any, any, any, import("mongoose").Document<unknown, any, Viagem, any, {}> & Viagem & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Viagem, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Viagem>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Viagem> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
