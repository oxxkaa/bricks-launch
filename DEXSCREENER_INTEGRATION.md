# Intégration DexScreener

## Fonctionnalités ajoutées

### 1. **Récupération de l'adresse de paire**
- Utilise la fonction `getTokenPair()` du contrat Token
- Récupère l'adresse de la pool Uniswap V3 pour chaque token

### 2. **Appel API DexScreener** 
- URL utilisée : `https://api.dexscreener.com/latest/dex/pairs/{chainId}/{pairAddress}`
- Essaie d'abord sur **Base** puis sur **Ethereum** comme fallback
- Récupère les données de trading en temps réel

### 3. **Nouvelles informations affichées**

#### **Prix en temps réel**
- Prix USD actuel du token
- Changement de prix sur 24h (avec couleur : vert = hausse, rouge = baisse)

#### **Market Cap améliorée**
- Priorité aux données DexScreener (plus précises)
- Fallback vers les données blockchain

#### **Lien DexScreener**
- Bouton "DEX" qui redirige vers la page DexScreener du token
- Permet de voir les graphiques et analyses détaillées

## Exemple d'utilisation

```typescript
const { dexData, loading, poolAddress } = useDexScreenerData(tokenAddress);

// dexData contient :
// - priceUsd: prix actuel en USD
// - priceChange.h24: changement 24h en %
// - marketCap: capitalisation de marché
// - url: lien vers DexScreener
// - volume.h24: volume 24h
// - liquidity.usd: liquidité en USD
```

## Debug en développement

En mode développement (`NODE_ENV=development`), les informations de debug s'affichent dans la console :
- Adresse du token
- Adresse de la pool récupérée
- URLs testées pour l'API DexScreener
- Données reçues

## Gestion d'erreur

- Si la paire n'existe pas sur DexScreener, pas d'erreur affichée
- Les données blockchain restent le fallback
- Les erreurs API sont loggées en console

## Chaînes supportées

1. **Base** (priorité) - pour les tokens déployés sur Base
2. **Ethereum** (fallback) - au cas où la paire serait indexée là

Cette intégration améliore significativement l'expérience utilisateur en fournissant des données de trading précises et des liens directs vers l'analyse détaillée sur DexScreener.