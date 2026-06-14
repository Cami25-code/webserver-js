const net = require('net');

const PORT = 8080;

// Nos pages
const pages = {
    '/': '<h1>Accueil<h1><p>Bienvenue sur mon serveur !</p>',
    '/about': '<h1>About</h1><p>Serveur construit from scratch par Ibrahima.<p>',
    '/projets': '<h1>Projets</h1><p>Web Server + Database en cours...</p>'
};

const server = net.createServer((socket) => {
    socket.on('data', (data) => {
        const request = data.toString();

        // On extrait la route demandée
        const route = request.split(' ')[1];
        console.log('Route demandée :', route);

        // On cherche la page
        const body = pages[route] || '<h1>404 - Page non trouvée<h1>';
        const status = pages[route] ? '200 OK' : '404 Not Found';

        const response = 
            `HTTP/1.1 ${body.length}`,
            'Content-Type: text/html',
            `Content-Length: ${body.length}`,
            '',
            body
        ].join('\r\n');

        socket.write(response);
        socket.end();
    });
});

server.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});