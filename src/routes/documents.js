const express = require("express")
const router = express.Router()
const { v4: uuidv4 } = require("uuid")

const {
  createDocument,
  getAllDocuments,
  getDocumentById,
  deleteDocument
} = require("../models/documentModel")


router.post("/", async (req, res) => {

  const { title, content } = req.body
  const id = uuidv4()

  const doc = await createDocument(id, title, content)

  res.status(201).json(doc)

})


router.get("/", async (req, res) => {

  const docs = await getAllDocuments()

  res.json(docs)

})


router.get("/:id", async (req, res) => {

  const doc = await getDocumentById(req.params.id)

  if (!doc) {
    return res.status(404).send()
  }

  res.json(doc)

})


router.delete("/:id", async (req, res) => {

  await deleteDocument(req.params.id)

  res.status(204).send()

})

module.exports = router