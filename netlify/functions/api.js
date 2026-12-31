// SunoNote backend - Netlify Function
// Routes (via /api/* redirect): GET /api/health, GET /api/notes, POST /api/notes
const notes = [];
const corsHeaders = {
"Access-Control-Allow-Origin": "*",
"Access-Control-Allow-Headers": "Content-Type, Authorization",
"Access-Control-Allow-Methods": "GET, POST, OPTIONS",
"Content-Type": "application/json"
};
function json(statusCode, body) {
return { statusCode, headers: corsHeaders, body: JSON.stringify(body) };
}
function routePath(event) {
let path = event.path || "/";
path = path.replace(/^\/.netlify\/functions\/api/, "");
path = path.replace(/^\/api/, "");
if (!path) path = "/";
if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
return path;
}
exports.handler = async (event) => {
if (event.httpMethod === "OPTIONS") {
return { statusCode: 204, headers: corsHeaders, body: "" };
}
const path = routePath(event);
if (event.httpMethod === "GET" && (path === "/health" || path === "/")) {
return json(200, { ok: true, status: "ok", service: "sunonote-backend", timestamp: new Date().toISOString() });
}
if (event.httpMethod === "GET" && path === "/notes") {
return json(200, { ok: true, notes });
}
if (event.httpMethod === "POST" && path === "/notes") {
let data = {};
try { data = event.body ? JSON.parse(event.body) : {}; } catch (e) { return json(400, { ok: false, error: "Invalid JSON" }); }
const note = {
id: Date.now().toString(),
title: data.title || "Untitled",
text: data.text || data.content || data.body || "",
createdAt: new Date().toISOString()
};
notes.unshift(note);
return json(201, { ok: true, note });
}
return json(404, { ok: false, error: "Not found", path });
};
