const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 5500;

const server = http.createServer((req, res) => {
    // Servir le fichier HTML
    if (req.url === '/' || req.url === '/index.html') {
        fs.readFile('admin-interface.html', (err, data) => {
            if (err) {
                res.writeHead(500);
                res.end('Erreur serveur');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(data);
        });
    } else {
        res.writeHead(404);
        res.end('Page non trouvée');
    }
});

server.listen(PORT, () => {
    console.log(`🚀 Interface admin disponible sur: http://localhost:${PORT}`);
    console.log(`📱 Assurez-vous que le backend est démarré sur http://localhost:3030`);
});
