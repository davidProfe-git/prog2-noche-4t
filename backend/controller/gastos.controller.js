const modelo = require("../model/gastos.model")

class GastosController{

    static async obtenerGastos(request, response){
        const datos = await modelo.obtenerGastos()
        response.json({
            datos
        })

    }
}
