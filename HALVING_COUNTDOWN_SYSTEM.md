# Système de Compteur de Halving

## Fonctionnement du Halving

Le système de halving de BricksFi réduit progressivement les récompenses accordées aux déployeurs de tokens.

### **Paramètres du système**
- 🟡 **Période de halving** : 50 blocs
- ⏱️ **Temps par bloc** : 10 secondes  
- 🔄 **Cycle complet** : 500 secondes (8 minutes 20 secondes)
- 📉 **Réduction** : Récompense divisée par 2 à chaque halving

### **Mécanisme des récompenses**
1. **Récompense initiale** : 0.02% du supply total de la plateforme
2. **1er halving** : 0.01% du supply
3. **2ème halving** : 0.005% du supply
4. **Et ainsi de suite...**

## Composants implémentés

### **1. Hook `useHalvingCountdown`**
```typescript
const { 
  timeRemaining,     // Secondes restantes
  formattedTime,     // Format MM:SS
  isActive,          // Système actif
  progress,          // Pourcentage de progression
  blocksRemaining,   // Blocs restants
  currentReward      // Récompense actuelle
} = useHalvingCountdown();
```

**Fonctionnalités :**
- ✅ Récupère les blocs restants depuis le smart contract
- ✅ Convertit automatiquement en secondes (blocs × 10)
- ✅ Compte à rebours en temps réel
- ✅ Se remet à 500s quand un halving est terminé
- ✅ Refetch automatique des données blockchain

### **2. Composant `HalvingCountdown`**
Interface utilisateur affichant :
- ⏰ **Compte à rebours** en MM:SS
- 📊 **Barre de progression** visuelle
- 🎯 **Blocs restants** 
- 💰 **Récompense actuelle**
- ⚡ **Statut du système**

## Intégration dans l'interface

### **Position**
Le compteur est affiché au-dessus de la liste des tokens, entre le titre et la liste.

### **Design**
- 🎨 **Gradient amber** : Design cohérent avec le thème
- ⚡ **Icônes** : Zap, Clock, TrendingUp pour la lisibilité
- 📱 **Responsive** : S'adapte à tous les écrans
- 🔄 **Animations** : Barre de progression fluide

## Logique de fonctionnement

### **États du système**
1. **Inactif** : Pas de token plateforme déployé
2. **Actif** : Système de halving en cours
3. **Transition** : Passage entre deux halvings

### **Mise à jour automatique**
- 🔄 **Blockchain** : Refetch toutes les 30 secondes
- ⏱️ **UI** : Mise à jour chaque seconde
- 🔁 **Reset** : Automatique quand halving terminé

### **Calculs**
```typescript
// Conversion blocs → secondes
const secondsRemaining = blocksRemaining × 10;

// Progression (pour barre)
const progress = ((500 - timeRemaining) / 500) × 100;

// Format d'affichage
const formattedTime = `${minutes}:${seconds}`;
```

## Avantages utilisateur

### **Pour les développeurs**
- 📈 **Incitation** : Encouragement à déployer pendant les récompenses élevées
- ⏰ **Timing** : Information précise pour optimiser les déploiements
- 💡 **Transparence** : Visibilité complète du système

### **Pour la plateforme**
- 🎯 **Engagement** : Augmente l'activité de déploiement
- ⚖️ **Équité** : Système transparent et prévisible
- 🚀 **Gamification** : Aspect ludique avec le compte à rebours

## Exemple d'utilisation

```jsx
import { HalvingCountdown } from '@/components/halving-countdown';

// Dans votre composant
<HalvingCountdown />

// Affichage automatique :
// ⚡ Next Halving
// 07:42
// 46 blocks remaining
// [████████░░] 80%
// Current Reward: 0.01 Tokens
```

Ce système encourage l'activité sur la plateforme en créant une urgence et une gamification autour des déploiements de tokens ! ⚡🚀