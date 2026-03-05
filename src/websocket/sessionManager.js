const sessions = {}

function getSession(docId){

 if(!sessions[docId]){

 sessions[docId]={
  content:"",
  version:0,
  users:{},
  sockets:[]
 }

 }

 return sessions[docId]
}

module.exports = {getSession}