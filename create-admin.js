const http = require('http');

const adminData = {
    email: 'admin@lewru.com',
    name: 'Administrateur',
    password: 'admin123',
    role: 'ADMIN',
    gender: 'OTHER',
    provider: 'local',
    accessToken: '',
    refreshToken: ''
};

const postData = JSON.stringify(adminData);

const options = {
    hostname: 'localhost',
    port: 3030,
    path: '/users',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
    }
};

const req = http.request(options, (res) => {
    let data = '';

    res.on('data', (chunk) => {
        data += chunk;
    });

    res.on('end', () => {
        if (res.statusCode === 201 || res.statusCode === 200) {
            console.log('✅ Utilisateur admin créé avec succès !');
            console.log('📧 Email: admin@lewru.com');
            console.log('🔑 Mot de passe: admin123');
        } else {
            console.log('❌ Erreur lors de la création:', res.statusCode);
            console.log('📄 Réponse:', data);
        }
    });
});

req.on('error', (e) => {
    console.error('❌ Erreur de connexion:', e.message);
    console.log('💡 Assurez-vous que le backend est démarré sur http://localhost:3030');
});

req.write(postData);
req.end();
