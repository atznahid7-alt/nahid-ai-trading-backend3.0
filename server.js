const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  if (req.url === "/health" && req.method === "GET") {
    res.writeHead(200);
    return res.end(JSON.stringify({
      status: "online",
      app: "Nahid AI Trading Pro 3.0"
    }));
  }

  if (req.url === "/analyze" && req.method === "POST") {
    let body = "";

    req.on("data", chunk => {
      body += chunk;
      if (body.length > 100000) {
        req.destroy();
      }
    });

    req.on("end", () => {
      try {
        const data = JSON.parse(body);

        res.writeHead(200);
        res.end(JSON.stringify({
          success: true,
          market: data.market || "Unknown",
          candlesReceived: Array.isArray(data.candles)
            ? data.candles.length
            : 0,
          message: "Data received. AI analysis integration is pending.",
          tradingEnabled: false
        }));
      } catch (error) {
        res.writeHead(400);
        res.end(JSON.stringify({
          success: false,
          error: "Invalid JSON data"
        }));
      }
    });
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "Route not found" }));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("Nahid AI Trading Pro 3.0 server running on port " + PORT);
});
