Write-Host "🚀 Démarrage de l'interface admin Lewru AI Tailor" -ForegroundColor Green
Write-Host ""

# Démarrer le backend en arrière-plan
Write-Host "📡 Démarrage du backend..." -ForegroundColor Yellow
Start-Process -NoNewWindow -FilePath "npm" -ArgumentList "run", "start"

# Attendre que le backend soit prêt
Write-Host "⏳ Attente du démarrage du backend..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

# Créer l'utilisateur admin
Write-Host "👤 Création de l'utilisateur admin..." -ForegroundColor Yellow
node create-admin.js

# Démarrer l'interface admin
Write-Host "🌐 Démarrage de l'interface admin..." -ForegroundColor Yellow
Start-Process -NoNewWindow -FilePath "node" -ArgumentList "serve-admin.js"

Write-Host ""
Write-Host "✅ Interface admin prête !" -ForegroundColor Green
Write-Host "📱 Ouvrez votre navigateur sur : http://localhost:5500" -ForegroundColor Cyan
Write-Host "🔐 Identifiants : admin@lewru.com / admin123" -ForegroundColor Cyan
Write-Host ""
Write-Host "Appuyez sur une touche pour fermer cette fenêtre..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
