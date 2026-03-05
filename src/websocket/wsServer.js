const WebSocket = require("ws")
const handleMessage = require("./messageHandler")

function initWebSocket(server){

 const wss = new WebSocket.Server({server})

 wss.on("connection",(ws)=>{

 ws.on("message",(message)=>{

 const data = JSON.parse(message)

 handleMessage(ws,data)

 })

 })

}

module.exports = initWebSocket