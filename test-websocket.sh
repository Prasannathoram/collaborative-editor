#!/bin/bash

echo "Creating document..."

curl -X POST http://localhost:8080/api/documents \
-H "Content-Type: application/json" \
-d '{"title":"Test","content":"abc"}'

echo "Open two terminals and run:"
echo "wscat -c ws://localhost:8080/ws"