const express = require("express")
const app = express()
const cors = require("cors")
const router = require("./routes/router")

app.use(cors())
app.use("/api",router)


app.listen(3000,()=>{
    console.log("hola soy el servidor web")
})

