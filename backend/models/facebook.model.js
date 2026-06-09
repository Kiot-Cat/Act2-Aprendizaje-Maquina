import { Schema,model } from "mongoose";
const Esqueleto_Tabla = new Schema({
    usuario:String,
    id_comendatrio:Number,
    comentario:String
})

export const Tabla = new model("Tabla de comentarios", Esqueleto_Tabla)