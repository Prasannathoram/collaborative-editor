#!/bin/bash

BASE_URL="http://localhost:8080"

echo "--------------------------------"
echo "Testing Health Endpoint"
echo "--------------------------------"
curl -s $BASE_URL/health
echo
echo

echo "--------------------------------"
echo "Creating Document"
echo "--------------------------------"
DOC_RESPONSE=$(curl -s -X POST $BASE_URL/api/documents \
-H "Content-Type: application/json" \
-d '{"title":"Test Document","content":"abc"}')

echo $DOC_RESPONSE
echo

DOC_ID=$(echo $DOC_RESPONSE | sed -E 's/.*"id":"([^"]+)".*/\1/')
echo "Document ID: $DOC_ID"
echo

echo "--------------------------------"
echo "Listing Documents"
echo "--------------------------------"
curl -s $BASE_URL/api/documents
echo
echo

echo "--------------------------------"
echo "Retrieving Document"
echo "--------------------------------"
curl -s $BASE_URL/api/documents/$DOC_ID
echo
echo

echo "--------------------------------"
echo "Creating Temporary Document"
echo "--------------------------------"
TEMP_RESPONSE=$(curl -s -X POST $BASE_URL/api/documents \
-H "Content-Type: application/json" \
-d '{"title":"Temp","content":"delete"}')

echo $TEMP_RESPONSE
echo

TEMP_ID=$(echo $TEMP_RESPONSE | sed -E 's/.*"id":"([^"]+)".*/\1/')
echo "Temp Document ID: $TEMP_ID"
echo

echo "--------------------------------"
echo "Deleting Temporary Document"
echo "--------------------------------"
curl -s -X DELETE $BASE_URL/api/documents/$TEMP_ID
echo "Deleted"
echo

echo "--------------------------------"
echo "Verify Deletion"
echo "--------------------------------"
curl -s $BASE_URL/api/documents/$TEMP_ID
echo
echo

echo "--------------------------------"
echo "WebSocket Test Instructions"
echo "--------------------------------"
echo "Open TWO terminals and run:"
echo
echo "Terminal A:"
echo "wscat -c ws://localhost:8080/ws"
echo '{"type":"JOIN","documentId":"'$DOC_ID'","userId":"u1","username":"Alice"}'
echo
echo "Terminal B:"
echo "wscat -c ws://localhost:8080/ws"
echo '{"type":"JOIN","documentId":"'$DOC_ID'","userId":"u2","username":"Bob"}'
echo
echo "Then send operation from Terminal A:"
echo '{"type":"OPERATION","documentId":"'$DOC_ID'","userId":"u1","operation":{"type":"insert","position":0,"text":"X"},"clientVersion":0}'
echo

echo "--------------------------------"
echo "Test Completed"
echo "--------------------------------"