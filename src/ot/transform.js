function applyOperation(content,op){

 if(op.type==="insert"){

 return content.slice(0,op.position)
 + op.text
 + content.slice(op.position)

 }

 if(op.type==="delete"){

 return content.slice(0,op.position)
 + content.slice(op.position+op.length)

 }

}

module.exports = {applyOperation}