# 🖥️ Interface Admin - Lewru AI Tailor

Interface d'administration simple pour la gestion des commandes de Lewru AI Tailor.

## 🚀 Démarrage rapide

### 1. Démarrer le backend
```bash
npm run start
```
Le backend doit être accessible sur `http://localhost:3030`

### 2. Créer un utilisateur admin (optionnel)
```bash
node create-admin.js
```
Cela créera un utilisateur admin avec :
- **Email**: admin@lewru.com
- **Mot de passe**: admin123

### 3. Démarrer l'interface admin
```bash
node serve-admin.js
```
L'interface sera accessible sur `http://localhost:5500`

## 🔐 Connexion

1. Ouvrez votre navigateur et allez sur `http://localhost:5500`
2. Connectez-vous avec les identifiants admin :
   - **Email**: admin@lewru.com
   - **Mot de passe**: admin123

## 📊 Fonctionnalités

### Dashboard
- **Statistiques en temps réel** : Total des commandes, en attente, validées, terminées
- **Vue d'ensemble** de toutes les commandes

### Gestion des commandes
- **Liste complète** de toutes les commandes
- **Filtrage par statut** avec badges colorés
- **Actions rapides** : Valider, Rejeter, Voir détails

### Validation des commandes
- **Modal de validation** avec commentaires
- **Notifications** de succès/erreur
- **Mise à jour en temps réel** des statistiques

## 🎨 Interface

### Design moderne
- **Gradient coloré** et design responsive
- **Animations fluides** et transitions
- **Badges colorés** pour les statuts
- **Modal interactif** pour les actions

### Statuts des commandes
- 🟡 **VALIDATION_PENDING** : En attente de validation
- 🔵 **VALIDATED** : Validée par l'admin
- 🟢 **MODEL_SELECTED** : Modèle choisi par le client
- ⚪ **AI_GENERATED** : Image IA générée
- ✅ **COMPLETED** : Commande terminée
- ❌ **CANCELLED** : Commande annulée

## 🔧 Configuration

### Variables d'environnement
L'interface se connecte automatiquement au backend sur `http://localhost:3030`

### CORS
Le backend est configuré pour accepter les requêtes depuis :
- `http://localhost:5500`
- `http://127.0.0.1:5500`

## 📱 Responsive

L'interface s'adapte automatiquement aux différentes tailles d'écran :
- **Desktop** : Affichage complet avec toutes les fonctionnalités
- **Tablet** : Adaptation automatique des colonnes
- **Mobile** : Interface optimisée pour les petits écrans

## 🔒 Sécurité

- **Authentification JWT** requise pour toutes les actions
- **Gestion des rôles** (ADMIN, TAILOR, CLIENT)
- **Validation des permissions** côté serveur
- **Stockage sécurisé** du token d'authentification

## 🚨 Dépannage

### Problèmes de connexion
1. Vérifiez que le backend est démarré sur le port 3000
2. Vérifiez les logs du backend pour les erreurs
3. Assurez-vous que CORS est activé

### Problèmes d'affichage
1. Videz le cache du navigateur
2. Vérifiez la console du navigateur pour les erreurs JavaScript
3. Assurez-vous que tous les fichiers sont bien servis

### Problèmes de validation
1. Vérifiez que l'utilisateur a les bonnes permissions
2. Vérifiez que la commande est dans le bon statut
3. Consultez les logs du backend pour les erreurs

## 🔄 Mise à jour

Pour mettre à jour l'interface :
1. Arrêtez le serveur admin (`Ctrl+C`)
2. Modifiez les fichiers HTML/CSS/JS
3. Redémarrez le serveur : `node serve-admin.js`

## 📞 Support

Pour toute question ou problème :
1. Vérifiez les logs du backend
2. Consultez la console du navigateur
3. Vérifiez la documentation de l'API

---

**Lewru AI Tailor** - Interface d'administration v1.0
