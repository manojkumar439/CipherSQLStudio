# CipherSQLStudio

Browser-based SQL learning platform with real-time execution and intelligent hints.
Built for the CipherSchools assignment.

## Tech Stack
- **Frontend**: React.js (Vite), Mobile-first Vanilla SCSS (BEM naming convention), Monaco Editor
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Persistence - Assignments), PostgreSQL (Sandbox - Query Execution)
- **AI Integration**: Google GenAI API (Gemini models) for intelligent pedagogical hints

## Data-Flow Diagram
*(Place your hand-drawn diagram image here according to the project requirements)*

**Flow overview:**
1. User clicks "Execute Query" -> Frontend sends `POST /api/execute`
2. Express Server (`executionController`) receives input -> sanitizes (ensures it's a `SELECT` statement).
3. Express Server sends query to local PostgreSQL sandbox using `pg-pool`.
4. PostgreSQL executes query -> Returns Rows/Columns back to Express.
5. Express maps the data and sends a JSON response to the Frontend.
6. React state updates -> The Results Grid UI rerenders with the new data.

## Setup Instructions

### 1. Prerequisites
- Node.js (v18+)
- MongoDB running locally or on Atlas.
- PostgreSQL running locally or in the cloud.
- Gemini API Key

### 2. Environment Variables
Create `.env` files in both `frontend/` and `backend/` directories referring to the `.env.example` templates provided.

**Backend `.env`:**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ciphersqlstudio
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=ciphersandbox
GEMINI_API_KEY=your_gemini_api_key_here
```

**Frontend `.env`:**
```
VITE_API_BASE_URL=http://localhost:5000/api
```

### 3. Installation & Seeding
In the `backend` directory:
```bash
cd backend
npm install

# Run the seeding script to populate MongoDB and Postgres tables
npm run seed  # note: you may need to run `node seed.js` directly
```

In the `frontend` directory:
```bash
cd frontend
npm install
```

### 4. Running the App
Start the Backend:
```bash
cd backend
npm run dev
```

Start the Frontend:
```bash
cd frontend
npm run dev
```

The app will be available at `http://localhost:5173`.
