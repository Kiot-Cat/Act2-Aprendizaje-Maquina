import { Tabla } from "../models/facebook.model.js";
Tabla.create(
    {
        usuario : "Pepito123",
        idComentario : 1,
        comentario : "Jajaja equisde"
    }
)
export const test = () => console.log("Llamando controlador de app")