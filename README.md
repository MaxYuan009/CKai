# Planion

Planion is a starter project for a web app that helps you plan your schedule and manage your time. It uses HTML, CSS, and JavaScript for the planner and Python for the server.

## Run locally

From the project folder, start the server with Python 3. No dependencies need to be installed.

```sh
python backend/server.py
```

Open [Planion in your browser](http://127.0.0.1:8000). The current week shows sample events. Use the arrows to change weeks and **Today** to return.

## Project layout

| Path | Purpose |
| --- | --- |
| `frontend/index.html` | Planner page |
| `frontend/styles.css` | Planner layout and styling |
| `frontend/app.js` | Browser behavior and sample planner data |
| `backend/server.py` | Python server for the frontend and JSON API |

## API

| Endpoint | Response |
| --- | --- |
| `GET /api/health` | `{"status":"ok"}` |
| `GET /api/events` | `{"events":[]}` for now |

## GitHub

The CKai repository contains the Planion source. The Python server runs the frontend and API locally. Deploying the full app requires a host that can run Python because GitHub Pages serves static files. [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
