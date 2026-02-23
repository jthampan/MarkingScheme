# Installation & Running Guide

## Backend (FastAPI)
1. Ensure Python 3.12 is installed.
2. Install required packages:
   ```bash
   pip3 install --break-system-packages fastapi uvicorn pydantic python-docx
   ```
3. Start the backend server:
   ```bash
   uvicorn backend.main:app --reload
   ```

## Frontend (React)
1. Ensure Node.js and npm are installed. Install if missing:
   ```bash
   sudo apt update
   sudo apt install nodejs npm
   ```
2. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
3. Install frontend dependencies:
   ```bash
   npm install
   ```
4. Start the frontend server:
   ```bash
   npm start
   ```

## Usage
- Open your browser at http://localhost:3000
- Enter Question, Marking Scheme, Additional Points, and Student Response
- Click "Calculate Score" to see the automatic scoring breakdown

## Troubleshooting
- If you encounter permission issues, use `pip3 install --break-system-packages ...` for Python packages
- For npm errors, ensure Node.js and npm are installed and up to date

## Optional
- For Docker usage, see `backend/Dockerfile` and `frontend/Dockerfile`
