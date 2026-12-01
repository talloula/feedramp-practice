import http from "node:http";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { createTodoStore } from "./todos.js";

const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

export function createServer(store = createTodoStore()) {
  return http.createServer(async (req, res) => {
    const send = (status, body) => {
      res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify(body));
    };

    // GET /health
    // Liveness check. Always answers 200 with { "ok": true }.
    if (req.method === "GET" && req.url === "/health") return send(200, { ok: true });

    // GET /ver
    // Read-only. Returns the current API version (from package.json): { "version": "0.1.0" }
    if (req.method === "GET" && req.url === "/ver") return send(200, { version });

    // GET /bonjour
    // French hello world: { "message": "Bonjour le monde !", "timestamp": ISO-8601 }
    if (req.method === "GET" && req.url === "/bonjour") {
      return send(200, { message: "Bonjour le monde !", timestamp: new Date().toISOString() });
    }

    // GET /bonjouno
    // Italian hello world: { "message": "Ciao mondo!", "timestamp": ISO-8601 }
    if (req.method === "GET" && req.url === "/bonjouno") {
      return send(200, { message: "Ciao mondo!", timestamp: new Date().toISOString() });
    }

    // GET /marhaba
    // Arabic hello world: { "message": "مرحبا بالعالم!", "timestamp": ISO-8601 }
    if (req.method === "GET" && req.url === "/marhaba") {
      return send(200, { message: "مرحبا بالعالم!", timestamp: new Date().toISOString() });
    }

    // GET /multiply?a=2&b=3
    // Multiplies two numbers: { "result": 6 }
    //   400 -> { "error": "..." } if a or b is missing or not a finite number
    if (req.method === "GET" && /^\/multiply(\?|$)/.test(req.url)) {
      const params = new URL(req.url, "http://localhost").searchParams;
      const [a, b] = ["a", "b"].map((k) => (params.get(k)?.trim() ? Number(params.get(k)) : NaN));
      if (!Number.isFinite(a) || !Number.isFinite(b)) {
        return send(400, { error: "query parameters a and b must be numbers" });
      }
      return send(200, { result: a * b });
    }

    // GET /todos
    // Returns every to-do as a JSON array (200).
    if (req.method === "GET" && req.url === "/todos") return send(200, store.list());

    // POST /todos
    // Creates a to-do. Send a JSON body like { "title": "Buy milk" }.
    //   201 -> the newly created to-do: { "id": 1, "title": "Buy milk", "done": false }
    //   400 -> { "error": "..." } if the body is not valid JSON or the title
    //          is rejected by the store (e.g. missing or empty)
    if (req.method === "POST" && req.url === "/todos") {
      let raw = "";
      for await (const chunk of req) raw += chunk;
      try {
        const { title } = JSON.parse(raw || "{}");
        return send(201, store.add(title));
      } catch (err) {
        return send(400, { error: err.message });
      }
    }
    const match = req.method === "DELETE" && /^\/todos\/(\d+)$/.exec(req.url);
    if (match) {
      if (!store.remove(Number(match[1]))) return send(404, { error: "not found" });
      res.writeHead(204);
      return res.end();
    }
    return send(404, { error: "not found" });
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT ?? 3000);
  createServer().listen(port, () => console.log(`listening on ${port}`));
}
