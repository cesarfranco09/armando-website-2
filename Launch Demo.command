#!/bin/bash
# Heaven Sweets — double-click to launch the demo site
cd "$(dirname "$0")"
PORT=5173
echo "🎀 Starting Heaven Sweets on http://localhost:$PORT ..."
( sleep 3 && open "http://localhost:$PORT" ) &
npm run dev -- --port $PORT
