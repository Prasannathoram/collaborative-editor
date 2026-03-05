const pool = require("../db")

// Create a new document
async function createDocument(id, title, content) {

  const result = await pool.query(
    "INSERT INTO documents(id, title, content, version) VALUES($1,$2,$3,0) RETURNING *",
    [id, title, content]
  )

  return result.rows[0]
}


// List all documents
async function getAllDocuments() {

  const result = await pool.query(
    "SELECT id, title FROM documents"
  )

  return result.rows
}


// Get document by ID
async function getDocumentById(id) {

  const result = await pool.query(
    "SELECT * FROM documents WHERE id=$1",
    [id]
  )

  return result.rows[0]
}


// Delete document
async function deleteDocument(id) {

  await pool.query(
    "DELETE FROM documents WHERE id=$1",
    [id]
  )

}


// Update document content and version (for WebSocket operations)
async function updateDocumentContent(id, content, version) {

  await pool.query(
    "UPDATE documents SET content=$1, version=$2 WHERE id=$3",
    [content, version, id]
  )

}

module.exports = {
  createDocument,
  getAllDocuments,
  getDocumentById,
  deleteDocument,
  updateDocumentContent
}