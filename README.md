
---

# Real-Time Collaborative Editor

## Overview

This project implements a **real-time collaborative text editor backend** using **WebSockets** and **Operational Transformation (OT)** to manage concurrent edits from multiple users.

Multiple users can connect to the same document and perform edits in real time. The server resolves concurrent operations so that all users eventually see the same document state.

The system includes:

* REST API for document management
* WebSocket server for real-time collaboration
* Operational Transformation logic for conflict resolution
* PostgreSQL database for persistence
* Docker containerization
* Automated testing script for API verification

---

# Technologies Used

* Node.js
* Express.js
* WebSockets (`ws`)
* PostgreSQL
* Docker
* Docker Compose
* UUID

---

# Project Structure

```
collaborative-editor
│
├── docker-compose.yml
├── Dockerfile
├── .env.example
├── README.md
├── test-websocket.sh
├── full-test.sh
│
├── db-init
│   └── init.sql
│
└── src
    ├── server.js
    ├── db.js
    │
    ├── routes
    │   └── documents.js
    │
    ├── models
    │   └── documentModel.js
    │
    ├── websocket
    │   ├── wsServer.js
    │   ├── sessionManager.js
    │   └── messageHandler.js
    │
    └── ot
        └── transform.js
```

---

# Prerequisites

Make sure the following tools are installed:

* Docker Desktop
* Git

Verify installation:

```
docker --version
docker-compose --version
```

---

# Environment Variables

Environment variables are documented in `.env.example`.

```
DATABASE_URL=postgresql://user:password@db:5432/collaboratordb
APP_PORT=8080
```

---

# Running the Application

## 1. Clone the Repository

```
git clone <your-repository-url>
cd collaborative-editor
```

---

## 2. Start the Application

Run:

```
docker-compose up --build
```

This will start:

* Node.js backend server
* PostgreSQL database

The database schema will automatically initialize using:

```
db-init/init.sql
```

You should see logs similar to:

```
database system is ready to accept connections
Server running on port 8080
```

---

# Verify Server Health

Open a new terminal and run:

```
curl http://localhost:8080/health
```

Expected output:

```
OK
```

---

# Automated API Testing

The repository includes **`full-test.sh`**, which automatically tests all REST API endpoints.

## Step 1 – Make the script executable

Run once:

```
chmod +x full-test.sh
```

---

## Step 2 – Run the automated test

```
./full-test.sh
```

The script automatically performs the following tests:

* Health endpoint
* Create document
* List documents
* Retrieve document
* Delete document
* Verify deletion

Example output:

```
Testing Health Endpoint
OK

Creating Document
{id: ..., title: Test Document}

Listing Documents
...

Deleting Temporary Document
Deleted
```

The script also prints instructions for testing the WebSocket collaboration.

---

# REST API Endpoints

## Create Document

POST `/api/documents`

Example:

```
curl -X POST http://localhost:8080/api/documents \
-H "Content-Type: application/json" \
-d '{"title":"Test","content":"abc"}'
```

---

## List Documents

GET `/api/documents`

```
curl http://localhost:8080/api/documents
```

---

## Retrieve Document

GET `/api/documents/{documentId}`

```
curl http://localhost:8080/api/documents/<documentId>
```

---

## Delete Document

DELETE `/api/documents/{documentId}`

```
curl -X DELETE http://localhost:8080/api/documents/<documentId>
```

---

# WebSocket Collaboration

WebSocket endpoint:

```
ws://localhost:8080/ws
```

---

# Manual WebSocket Testing

Install the WebSocket client:

```
npm install -g wscat
```

Open **two terminals**.

---

## Terminal A

```
wscat -c ws://localhost:8080/ws
```

Send:

```
{"type":"JOIN","documentId":"<documentId>","userId":"u1","username":"Alice"}
```

---

## Terminal B

```
wscat -c ws://localhost:8080/ws
```

Send:

```
{"type":"JOIN","documentId":"<documentId>","userId":"u2","username":"Bob"}
```

Terminal A should receive:

```
{"type":"USER_JOINED","userId":"u2","username":"Bob"}
```

---

# Test Real-Time Editing

Send from Terminal A:

```
{"type":"OPERATION","documentId":"<documentId>","userId":"u1","operation":{"type":"insert","position":0,"text":"X"},"clientVersion":0}
```

Terminal B should receive the broadcast operation.

---

# Stop the Application

Press **CTRL + C** in the Docker terminal.

Or run:

```
docker-compose down
```

To remove database volumes:

```
docker-compose down -v
```

---

# Summary

This project demonstrates how to build a **real-time collaborative backend system** using:

* WebSockets for real-time communication
* Operational Transformation for conflict resolution
* PostgreSQL for persistence
* Docker for containerized deployment


---


