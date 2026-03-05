const {getSession} = require("./sessionManager")
const {applyOperation} = require("../ot/transform")

function broadcastOthers(session, sender, message){

 session.sockets.forEach(socket=>{
 if(socket!==sender){
 socket.send(JSON.stringify(message))
 }
 })

}

function handleMessage(ws,msg){

 if(msg.type==="JOIN"){

 const session = getSession(msg.documentId)

 session.users[msg.userId]=msg.username
 session.sockets.push(ws)

 ws.send(JSON.stringify({
 type:"INIT",
 content:session.content,
 version:session.version,
 users:Object.entries(session.users).map(([id,name])=>({
 userId:id,
 username:name
 }))
 }))

 broadcastOthers(session,ws,{
 type:"USER_JOINED",
 userId:msg.userId,
 username:msg.username
 })

 }

 if(msg.type==="OPERATION"){

 const session = getSession(msg.documentId)

 const op = msg.operation

 session.content = applyOperation(session.content,op)

 session.version++

 broadcastOthers(session,ws,{
 type:"OPERATION",
 userId:msg.userId,
 operation:op,
 serverVersion:session.version
 })

 }

}

module.exports = handleMessage