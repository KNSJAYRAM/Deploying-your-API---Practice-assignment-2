# TaskFlow API (Kalvium Assignment)

## What this contains
A small Node/Express API that implements:
- POST /api/tasks — create a new task
- GET /api/tasks — list all tasks
- A minimal frontend served from / that shows tasks and a form to add tasks.

## Run locally
1. Install dependencies:
   bash
   npm install
   
2. Start server:
   bash
   npm start
   
   Server listens on process.env.PORT || 3000.

3. Open frontend:
   Visit http://localhost:3000 in your browser.

## Deploying to Render (step-by-step)
1. Push this repository to GitHub.
2. Go to https://render.com → New + → Web Service.
3. Connect your GitHub repository and choose the repo.
4. Configure:
   - Name: Task Management API Deployment
   - Environment: Node
   - Build Command: npm install
   - Start Command: npm start
5. Click *Create Web Service*. Wait for deployment to finish.
6. Your API URL will be .
   - Frontend will be available at the root of that domain.
   - API endpoints are under /api/tasks.

## API Endpoints
### Create task
POST /api/tasks
Body (JSON):
json
{
  "title": "Buy groceries",
  "description": "Milk, eggs",
  "priority": "high"
}

- title — required, non-empty string
- priority — required, one of: low, medium, high, urgent
Response: 201 and created task JSON.

### Get all tasks
GET /api/tasks
Response: 200 and JSON array of tasks.

## Notes & Constraints implemented
- Tasks stored in data/tasks.json.
- The API validates required fields and priority choices.
- Proper error handling for file IO is implemented; if tasks.json is missing it's created.
- CORS is enabled so you can call the API from other origins during development.

## Submission
- Include this code, a README.md, and a PDF with screenshots of your Render dashboard and API responses.
- I added a screenshots_placeholder.pdf file 

## Troubleshooting
- If you see JSON parse errors, open data/tasks.json and ensure it is a JSON array [].
- Render logs are useful for deployment errors—check the Render dashboard logs.
