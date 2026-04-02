#!/bin/bash
# Run backend and frontend concurrently

echo "Starting HRIS Leave Management..."
echo ""

# Start Flask backend
cd "$(dirname "$0")/backend"
pip install -r requirements.txt -q
python app.py &
BACKEND_PID=$!
echo "✅ Backend started on http://localhost:5000 (PID $BACKEND_PID)"

# Start React frontend
cd "$(dirname "$0")/frontend"
npm install --silent
npm run dev &
FRONTEND_PID=$!
echo "✅ Frontend started on http://localhost:3000 (PID $FRONTEND_PID)"

echo ""
echo "Open http://localhost:3000 in your browser"
echo "Press Ctrl+C to stop both servers"

# Stop both on Ctrl+C
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; echo 'Stopped.'" SIGINT SIGTERM
wait
