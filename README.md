# SunoNote

SunoNote backend.

Frontend: https://sunonote.netlify.app

TinyASR runs on-device for speech recognition.

## Backend

This repository contains the Netlify Functions backend for SunoNote.

- `netlify.toml` redirects `/api/*` to `/.netlify/functions/api/:splat`
- `netlify/functions/api.js` is the API handler

## API

- `GET /api/health` - JSON health check
- `GET /api/notes` - list notes (in memory)
- `POST /api/notes` - create a note (in memory), JSON body such as `{"title":"Hello","text":"Note text"}`

CORS is enabled with `Access-Control-Allow-Origin: *`.

## Deploy

Deploy this repository on Netlify. The frontend is at https://sunonote.netlify.app and TinyASR is on-device.
