# Emperor Norton Chatbot

A full-stack interactive chatbot application that brings Emperor Norton back to life.

---

## Historical Context

**Joshua Abraham Norton (1818–1880)**, famously known as **Emperor Norton I**, was an eccentric and beloved resident of 19th-century San Francisco. After losing his fortune in a failed rice import venture in the 1850s, Norton declared himself *"Emperor of these United States"* in 1859 (and later *"Protector of Mexico"*).

Despite having no formal political power, he became a celebrated local figure in San Francisco:
* **Imperial Decrees:** He regularly issued proclamations in local newspapers, including abolishing the U.S. Congress and famously calling for a suspension bridge to be built connecting San Francisco and Oakland—a vision later realised with the Bay Bridge.
* **Norton Currency:** He printed his own currency, which was accepted as legal tender at many San Francisco restaurants and businesses.
* **Loyal Companions:** He was frequently seen inspecting the streets of San Francisco in a worn military uniform accompanied by two stray dogs, **Bummer and Lazarus**.

---

## Project Structure

- `client/` — React + Vite single-page frontend (`CLIENT_README.md`)
- `server/` — Node.js + Express REST API (`SERVER_README.md`)
- `planning/` — Wireframes and design documentation
- `testing/` — Automated test traceability matrix (`automated-test-coverage.md`) and manual test log (`manual-test-log.md`)

## Quick Start

1. **Start the Express Backend** (runs on `http://localhost:5001`):
   ```bash
   cd server
   npm install
   npm start
   ```

2. **Start the React Frontend** (runs on `http://localhost:5173`):
   ```bash
   cd client
   npm install
   npm run dev
   ```

3. Open `http://localhost:5173` in your browser.
