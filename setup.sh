#!/bin/bash
# Marking Scheme App Setup Script
set -e

# Backend setup
echo "Installing Python backend dependencies..."
pip3 install --break-system-packages fastapi uvicorn pydantic python-docx

# Frontend setup
if ! command -v npm &> /dev/null; then
  echo "npm not found, installing..."
  sudo apt update
  sudo apt install -y npm
fi

cd frontend
npm install
cd ..

# Start backend
nohup uvicorn backend.main:app --host 0.0.0.0 --port 8000 --reload &
BACKEND_PID=$!
echo "Backend started with PID $BACKEND_PID"

# Start frontend
cd frontend
nohup npm start &
FRONTEND_PID=$!
echo "Frontend started with PID $FRONTEND_PID"
cd ..

# Info
cat <<EOF

Marking Scheme App is running.
Backend: http://localhost:8000
Frontend: http://localhost:3000

To stop:
  kill $BACKEND_PID $FRONTEND_PID
EOF
