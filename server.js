const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  const path = new URL(req.url, "http://localhost").pathname;

  if (req.method === "GET" && path === "/") {
    res.writeHead(200);
    return res.end(JSON.stringify({
      app: "Nahid AI Trading Pro 3.0",
      status: "Online",
      message: "AI Backend Connected"
    }));
  }

  if (req.method === "POST" && path === "/api/analyze") {
    let body = "";

    req.on("data", chunk => {
      body += chunk;
      if (body.length > 100000) {
        req.destroy();
      }
    });

    req.on("end", () => {
      try {
        const data = JSON.parse(body || "{}");

        res.writeHead(200);
        res.end(JSON.stringify({
          success: true,
          market: data.market || "Unknown",
          signal: "WAIT",
          confidence: 0,
          message: "AI analysis is not configured yet."
        }));
      } catch (error) {
        res.writeHead(400);
        res.end(JSON.stringify({
          success: false,
          message: "Invalid JSON"
        }));
      }
    });

    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({
    success: false,
    message: "API Not Found",
    path: path
  }));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("Nahid AI Trading Pro 3.0 running on port " + PORT);
});
