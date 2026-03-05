require("dotenv").config()

const express = require("express")
const http = require("http")
const cors = require("cors")

const documentRoutes = require("./routes/documents")
const initWebSocket = require("./websocket/wsServer")

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/documents", documentRoutes)

app.get("/health",(req,res)=>{
 res.send("OK")
})

const server = http.createServer(app)

initWebSocket(server)

const PORT = process.env.APP_PORT || 8080

server.listen(PORT,()=>{
 console.log("Server running on port",PORT)
})