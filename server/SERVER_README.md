# Express Backend (`server/`)

Layered Node.js and Express REST API powering Emperor Norton I's deterministic rule engine, favour/currency progression, contextual prompt suggestions, and optional GroqCloud LLM fallback.

## Setup & Running

1. Install dependencies:
   ```bash
   npm install
   ```
2. Ensure `.env` is present in `server/` (included in submission):
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   PORT=5001
   ```
   *(Note: If `GROQ_API_KEY` is omitted, the server still runs fully using deterministic fallback replies.)*
3. Start the server:
   ```bash
   npm start
   ```

## Automated Tests

Run the 36-test backend suite via Node's native test runner:
```bash
npm test
```

## API Endpoints & Folder Structure

- `GET /` — Health check (`{ status: "online" }`)
- `GET /api/suggestions` — Returns starter prompt chips
- `POST /api/chat` — Evaluates player input, updates Imperial Favour & Norton Dollars, and returns reply + follow-up prompts
- `routes/` — Express route definitions (`chatRoutes.js`)
- `controllers/` — Request validation and HTTP error boundaries (`chatController.js`)
- `services/` — Core chat engine (`chatEngine.js`) and GroqCloud integration (`groqService.js`)
- `data/` — Topic rules (`court.js`, `lore.js`, `offences.js`) and contextual prompts (`suggestions.js`)
