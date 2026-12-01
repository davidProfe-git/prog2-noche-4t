const database = require("../config/conexion-db")

class GastosModel{
    
    //CRUD
    //Read
    static async obtenerGastos(){
        
        const [resultado] = await database.query("SELECT * FROM transacciones")
        //[datos][metadatos]
        return resultado

    }
      static async obtenerCategorias(){
        
        const [resultado] = await database.query("SELECT * FROM categoria")
        //[datos][metadatos]
        return resultado

    }

}

module.exports = GastosModel

