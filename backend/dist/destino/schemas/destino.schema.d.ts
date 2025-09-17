import { HydratedDocument } from 'mongoose';
export type DestinoDocument = HydratedDocument<Destino>;
export declare class Destino {
    nome: string;
}
export declare const DestinoSchema: import("mongoose").Schema<Destino, import("mongoose").Model<Destino, any, any, any, import("mongoose").Document<unknown, any, Destino, any, {}> & Destino & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Destino, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Destino>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Destino> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
