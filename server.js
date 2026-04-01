// Mini-TP 01 — Premier serveur HTTP

// Suis les étapes du sujet.md pour compléter ce fichier.

// Étape 2 : importe le module http
const http = require("http");
// Étape 2 : définis le port
const PORT = 3000;
// Étape 2 : crée le serveur avec createServer
const server = http.createServer(function (req, res) {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Bienvenue sur le serveur de tickets SAV");
  } else if (req.url === "/status") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ status: "ok", service: "tickets-sav" }));
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Page non trouvée");
  }
});
// Étape 2 : lance l'écoute avec .listen()
server.listen(PORT, function () {
  console.log("Serveur démarré sur http://localhost:" + PORT);
});
