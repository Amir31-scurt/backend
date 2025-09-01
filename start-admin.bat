@echo off
echo 🚀 Démarrage de l'interface admin Lewru AI Tailor
echo.

echo 📡 Démarrage du backend...
start "Backend" cmd /k "npm run start"

echo ⏳ Attente du démarrage du backend...
timeout /t 10 /nobreak > nul

echo 👤 Création de l'utilisateur admin...
node create-admin.js

echo 🌐 Démarrage de l'interface admin...
start "Interface Admin" cmd /k "node serve-admin.js"

echo.
echo ✅ Interface admin prête !
echo 📱 Ouvrez votre navigateur sur : http://localhost:5500
echo 🔐 Identifiants : admin@lewru.com / admin123
echo.
echo Appuyez sur une touche pour fermer cette fenêtre...
pause > nul
